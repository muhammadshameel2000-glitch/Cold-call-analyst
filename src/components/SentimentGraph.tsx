import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Activity, 
  Sparkles, 
  AlertCircle, 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  MessageSquare,
  BarChart3,
  Flame
} from 'lucide-react';
import { SentimentDataPoint, CoachingCardData } from '../types';

interface SentimentGraphProps {
  timeline: SentimentDataPoint[];
  durationSeconds: number;
  currentTime: number;
  coachingCard: CoachingCardData;
  onSeek: (seconds: number) => void;
}

export const SentimentGraph: React.FC<SentimentGraphProps> = ({
  timeline,
  durationSeconds,
  currentTime,
  coachingCard,
  onSeek,
}) => {
  const [activeMetric, setActiveMetric] = useState<'all' | 'overall' | 'prospect'>('all');
  const [hoveredPoint, setHoveredPoint] = useState<SentimentDataPoint | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  const maxDuration = durationSeconds > 0 ? durationSeconds : (timeline[timeline.length - 1]?.timeSeconds || 300);

  // SVG dimensions
  const svgWidth = 1000;
  const svgHeight = 260;
  const padding = { top: 25, right: 30, bottom: 45, left: 45 };
  const graphWidth = svgWidth - padding.left - padding.right;
  const graphHeight = svgHeight - padding.top - padding.bottom;

  // Coordinate mappers
  const getX = (seconds: number) => {
    return padding.left + (seconds / maxDuration) * graphWidth;
  };

  const getY = (val: number, min = 0, max = 100) => {
    const clamped = Math.max(min, Math.min(max, val));
    const ratio = (clamped - min) / (max - min);
    return padding.top + graphHeight - ratio * graphHeight;
  };

  // Build SVG Path strings
  const paths = useMemo(() => {
    if (!timeline || timeline.length === 0) return { overall: '', prospect: '', rep: '', area: '' };

    const sorted = [...timeline].sort((a, b) => a.timeSeconds - b.timeSeconds);

    const overallPts = sorted.map(p => ({ x: getX(p.timeSeconds), y: getY(p.overallEngagement, 0, 100) }));
    const prospectPts = sorted.map(p => ({ x: getX(p.timeSeconds), y: getY(p.prospectEngagement, 0, 100) }));
    const repPts = sorted.map(p => ({ x: getX(p.timeSeconds), y: getY(p.repEngagement, 0, 100) }));

    const makeSpline = (pts: { x: number; y: number }[]) => {
      if (pts.length < 2) return '';
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i === 0 ? 0 : i - 1];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = pts[i + 2] || p2;

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
      }
      return d;
    };

    const overallLine = makeSpline(overallPts);
    const prospectLine = makeSpline(prospectPts);
    const repLine = makeSpline(repPts);

    // Closed area for overall engagement
    const firstX = overallPts[0]?.x || padding.left;
    const lastX = overallPts[overallPts.length - 1]?.x || padding.left + graphWidth;
    const bottomY = padding.top + graphHeight;
    const area = `${overallLine} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;

    return {
      overall: overallLine,
      prospect: prospectLine,
      rep: repLine,
      area
    };
  }, [timeline, maxDuration]);

  // Current playhead X
  const playheadX = getX(currentTime);

  // Helper to seek on graph click
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const graphClickX = clickX - (padding.left / svgWidth) * rect.width;
    const availableWidth = (graphWidth / svgWidth) * rect.width;
    const fraction = Math.max(0, Math.min(1, graphClickX / availableWidth));
    onSeek(fraction * maxDuration);
  };

  // Find peak engagement
  const peakPoint = useMemo(() => {
    if (!timeline.length) return null;
    return [...timeline].sort((a, b) => b.overallEngagement - a.overallEngagement)[0];
  }, [timeline]);

  const avgProspectSentiment = useMemo(() => {
    if (!timeline.length) return 0;
    const sum = timeline.reduce((acc, p) => acc + p.prospectSentiment, 0);
    return Math.round(sum / timeline.length);
  }, [timeline]);

  return (
    <section className="bg-slate-800/60 rounded-2xl border border-slate-700/80 p-5 shadow-xl backdrop-blur-sm">
      {/* Top Header & KPIs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Call Engagement & Sentiment Timeline
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time multi-speaker engagement curves, sentiment fluctuations, and critical inflection points
          </p>
        </div>

        {/* View mode toggle pills */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/80 rounded-xl border border-slate-700/80 text-xs">
          <button
            onClick={() => setActiveMetric('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'all'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Curves
          </button>
          <button
            onClick={() => setActiveMetric('overall')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'overall'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Overall Engagement
          </button>
          <button
            onClick={() => setActiveMetric('prospect')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeMetric === 'prospect'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Buyer Engagement
          </button>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-400">Talk / Listen Ratio</div>
            <div className="text-sm font-bold text-white flex items-center gap-1.5">
              <span>{coachingCard.talkListenRatio.repPercent}% Rep</span>
              <span className="text-slate-500">/</span>
              <span className="text-emerald-400">{coachingCard.talkListenRatio.prospectPercent}% Buyer</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-400">Buyer Sentiment</div>
            <div className="text-sm font-bold text-emerald-400 flex items-center gap-1">
              {avgProspectSentiment >= 0 ? `+${avgProspectSentiment}% Positive` : `${avgProspectSentiment}% Caution`}
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-400">Peak Engagement</div>
            <div className="text-sm font-bold text-cyan-300">
              {peakPoint ? `${peakPoint.overallEngagement}% at ${peakPoint.timestamp}` : '95%'}
            </div>
          </div>
        </div>

        <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-400">Speaking Pace</div>
            <div className="text-sm font-bold text-white">
              {coachingCard.keyMetrics.paceWordsPerMinute} <span className="text-xs text-slate-400 font-normal">WPM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive SVG Chart */}
      <div className="relative select-none bg-slate-900/90 rounded-xl border border-slate-800 p-2 overflow-hidden">
        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-2 text-xs">
          <div className="flex items-center gap-4">
            {(activeMetric === 'all' || activeMetric === 'overall') && (
              <div className="flex items-center gap-1.5 text-cyan-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span>Overall Engagement</span>
              </div>
            )}
            {(activeMetric === 'all' || activeMetric === 'prospect') && (
              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span>Buyer Engagement</span>
              </div>
            )}
            {activeMetric === 'all' && (
              <div className="flex items-center gap-1.5 text-indigo-400 font-medium">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                <span>Sales Rep Engagement</span>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <span>Tip: Click anywhere on curve to jump audio</span>
          </div>
        </div>

        {/* SVG Container */}
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-56 sm:h-64 cursor-pointer"
            onClick={handleSvgClick}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              setMousePos({ x, y });

              // Find closest timeline point
              const svgX = (x / rect.width) * svgWidth;
              const targetSeconds = ((svgX - padding.left) / graphWidth) * maxDuration;
              const closest = timeline.reduce((prev, curr) => {
                return Math.abs(curr.timeSeconds - targetSeconds) < Math.abs(prev.timeSeconds - targetSeconds)
                  ? curr
                  : prev;
              }, timeline[0]);
              setHoveredPoint(closest || null);
            }}
            onMouseLeave={() => {
              setHoveredPoint(null);
              setMousePos(null);
            }}
          >
            <defs>
              {/* Gradient for area fill */}
              <linearGradient id="engagementAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.28" />
                <stop offset="70%" stopColor="#06b6d4" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
              </linearGradient>

              {/* Gradient for playhead */}
              <linearGradient id="playheadGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.2" />
              </linearGradient>
            </defs>

            {/* Grid horizontal guide lines */}
            {[25, 50, 75, 100].map((level) => {
              const y = getY(level, 0, 100);
              return (
                <g key={level}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={padding.left + graphWidth}
                    y2={y}
                    stroke="#334155"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    opacity="0.45"
                  />
                  <text
                    x={padding.left - 8}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                    fontFamily="monospace"
                  >
                    {level}%
                  </text>
                </g>
              );
            })}

            {/* Time ticks along bottom */}
            {timeline.map((point) => {
              const x = getX(point.timeSeconds);
              return (
                <g key={point.timestamp}>
                  <line
                    x1={x}
                    y1={padding.top + graphHeight}
                    x2={x}
                    y2={padding.top + graphHeight + 6}
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={padding.top + graphHeight + 20}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#94a3b8"
                    fontFamily="monospace"
                  >
                    {point.timestamp}
                  </text>
                </g>
              );
            })}

            {/* Area Fill for Overall Engagement */}
            {(activeMetric === 'all' || activeMetric === 'overall') && (
              <path d={paths.area} fill="url(#engagementAreaGradient)" />
            )}

            {/* Rep Engagement Line */}
            {(activeMetric === 'all') && (
              <path
                d={paths.rep}
                fill="none"
                stroke="#818cf8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="4 4"
                opacity="0.75"
              />
            )}

            {/* Prospect Engagement Line */}
            {(activeMetric === 'all' || activeMetric === 'prospect') && (
              <path
                d={paths.prospect}
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.9"
              />
            )}

            {/* Overall Engagement Line */}
            {(activeMetric === 'all' || activeMetric === 'overall') && (
              <path
                d={paths.overall}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinecap="round"
                className="filter drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]"
              />
            )}

            {/* Key Milestone Pins along the timeline */}
            {timeline.map((point) => {
              if (!point.keyMoment) return null;
              const x = getX(point.timeSeconds);
              const y = getY(point.overallEngagement, 0, 100);

              let pinColor = '#22d3ee'; // default cyan
              if (point.keyMoment.type === 'objection_raised') pinColor = '#f43f5e'; // rose
              if (point.keyMoment.type === 'price_concern') pinColor = '#f59e0b'; // amber
              if (point.keyMoment.type === 'breakthrough') pinColor = '#10b981'; // emerald
              if (point.keyMoment.type === 'cooling_off') pinColor = '#94a3b8'; // slate

              return (
                <g 
                  key={point.timestamp}
                  className="cursor-pointer transition-transform hover:scale-125"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSeek(point.timeSeconds);
                  }}
                >
                  <circle cx={x} cy={y} r="6" fill={pinColor} stroke="#0f172a" strokeWidth="2" />
                  <circle cx={x} cy={y} r="10" fill={pinColor} fillOpacity="0.25" />
                  <line
                    x1={x}
                    y1={y + 8}
                    x2={x}
                    y2={padding.top + graphHeight}
                    stroke={pinColor}
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.5"
                  />
                </g>
              );
            })}

            {/* Playhead line showing current playback position */}
            {playheadX >= padding.left && playheadX <= padding.left + graphWidth && (
              <g pointerEvents="none">
                <line
                  x1={playheadX}
                  y1={padding.top}
                  x2={playheadX}
                  y2={padding.top + graphHeight}
                  stroke="url(#playheadGlow)"
                  strokeWidth="2.5"
                />
                <circle
                  cx={playheadX}
                  cy={padding.top}
                  r="4"
                  fill="#f43f5e"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </g>
            )}
          </svg>
        </div>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div className="mt-3 p-3 bg-slate-800/90 rounded-xl border border-slate-700/90 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <span className="font-mono font-bold text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/50">
                {hoveredPoint.timestamp}
              </span>
              <span className="font-semibold text-white">
                {hoveredPoint.keyMoment?.label || 'Call Checkpoint'}
              </span>
              {hoveredPoint.keyMoment && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                  hoveredPoint.keyMoment.type === 'breakthrough' ? 'bg-emerald-950 text-emerald-300 border border-emerald-700' :
                  hoveredPoint.keyMoment.type === 'objection_raised' ? 'bg-rose-950 text-rose-300 border border-rose-700' :
                  hoveredPoint.keyMoment.type === 'price_concern' ? 'bg-amber-950 text-amber-300 border border-amber-700' :
                  'bg-cyan-950 text-cyan-300 border border-cyan-700'
                }`}>
                  {hoveredPoint.keyMoment.type.replace('_', ' ')}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div>
                Overall: <span className="font-bold text-cyan-400">{hoveredPoint.overallEngagement}%</span>
              </div>
              <div>
                Buyer: <span className="font-bold text-emerald-400">{hoveredPoint.prospectEngagement}%</span>
              </div>
              <div>
                Sentiment: <span className={`font-bold ${hoveredPoint.prospectSentiment >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {hoveredPoint.prospectSentiment >= 0 ? `+${hoveredPoint.prospectSentiment}` : hoveredPoint.prospectSentiment}
                </span>
              </div>
            </div>

            {hoveredPoint.keyMoment?.description && (
              <div className="text-slate-300 sm:max-w-xs truncate italic">
                "{hoveredPoint.keyMoment.description}"
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
