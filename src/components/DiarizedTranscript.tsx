import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  User, 
  Users, 
  Play, 
  Copy, 
  Check, 
  Filter, 
  Edit2, 
  Volume2, 
  AlertTriangle, 
  Lightbulb, 
  HelpCircle, 
  DollarSign, 
  Target,
  Sparkles,
  ArrowDownCircle
} from 'lucide-react';
import { TranscriptSegment, SpeakerId } from '../types';

interface DiarizedTranscriptProps {
  transcript: TranscriptSegment[];
  speakerNames: { 'Speaker A': string; 'Speaker B': string };
  currentTime: number;
  onSeek: (seconds: number) => void;
  onUpdateSpeakerNames: (names: { 'Speaker A': string; 'Speaker B': string }) => void;
}

export const DiarizedTranscript: React.FC<DiarizedTranscriptProps> = ({
  transcript,
  speakerNames,
  currentTime,
  onSeek,
  onUpdateSpeakerNames,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [speakerFilter, setSpeakerFilter] = useState<'ALL' | 'Speaker A' | 'Speaker B'>('ALL');
  const [tagFilter, setTagFilter] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isEditingNames, setIsEditingNames] = useState(false);
  const [nameA, setNameA] = useState(speakerNames['Speaker A']);
  const [nameB, setNameB] = useState(speakerNames['Speaker B']);
  const [autoScroll, setAutoScroll] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeSegmentRef = useRef<HTMLDivElement>(null);

  // Keep local names synced with props
  useEffect(() => {
    setNameA(speakerNames['Speaker A']);
    setNameB(speakerNames['Speaker B']);
  }, [speakerNames]);

  // Active segment
  const activeSegment = transcript.find(
    (s) => currentTime >= s.startSeconds && currentTime <= s.endSeconds
  );

  // Auto-scroll to active segment if enabled
  useEffect(() => {
    if (autoScroll && activeSegmentRef.current && containerRef.current) {
      activeSegmentRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [activeSegment?.id, autoScroll]);

  // Filtered segments
  const filteredTranscript = transcript.filter((seg) => {
    // Speaker filter
    if (speakerFilter !== 'ALL' && seg.speaker !== speakerFilter) {
      return false;
    }
    // Tag filter
    if (tagFilter !== 'ALL' && seg.keyTag !== tagFilter) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const textMatch = seg.text.toLowerCase().includes(q);
      const speakerName = (speakerNames[seg.speaker] || '').toLowerCase();
      return textMatch || speakerName.includes(q);
    }
    return true;
  });

  const handleCopyQuote = (seg: TranscriptSegment) => {
    const speakerLabel = speakerNames[seg.speaker] || seg.speaker;
    const clip = `[${seg.startTime}] ${speakerLabel}: "${seg.text}"`;
    navigator.clipboard.writeText(clip);
    setCopiedId(seg.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveSpeakerNames = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSpeakerNames({
      'Speaker A': nameA.trim() || 'Speaker A',
      'Speaker B': nameB.trim() || 'Speaker B',
    });
    setIsEditingNames(false);
  };

  // Helper for highlighting search matches
  const renderHighlightedText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, idx) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={idx} className="bg-amber-400 text-slate-950 font-semibold px-0.5 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const getTagBadge = (tag?: string) => {
    switch (tag) {
      case 'objection':
        return { label: 'Objection', color: 'bg-rose-950/80 text-rose-300 border-rose-700/60', icon: AlertTriangle };
      case 'value_pitch':
        return { label: 'Value Pitch', color: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60', icon: Lightbulb };
      case 'discovery_question':
        return { label: 'Discovery Question', color: 'bg-indigo-950/80 text-indigo-300 border-indigo-700/60', icon: HelpCircle };
      case 'pricing':
        return { label: 'Pricing Discussion', color: 'bg-amber-950/80 text-amber-300 border-amber-700/60', icon: DollarSign };
      case 'closing':
        return { label: 'Closing & Next Steps', color: 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60', icon: Target };
      case 'rapport':
        return { label: 'Rapport Building', color: 'bg-purple-950/80 text-purple-300 border-purple-700/60', icon: Sparkles };
      default:
        return null;
    }
  };

  return (
    <section className="bg-slate-800/60 rounded-2xl border border-slate-700/80 shadow-xl backdrop-blur-sm flex flex-col h-[740px]">
      {/* Header Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-700/80 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Diarized Call Transcript
              </h2>
              <p className="text-xs text-slate-400">
                Turn-by-turn breakdown with timestamp audio-sync and sentiment analysis
              </p>
            </div>
          </div>

          {/* Edit Speaker Names Button */}
          <button
            onClick={() => setIsEditingNames(!isEditingNames)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-colors"
          >
            <Edit2 className="w-3 h-3 text-cyan-400" />
            <span>Rename Speakers</span>
          </button>
        </div>

        {/* Inline Speaker Rename Form */}
        {isEditingNames && (
          <form onSubmit={handleSaveSpeakerNames} className="p-3 bg-slate-900/90 rounded-xl border border-slate-700 space-y-3">
            <div className="text-xs font-semibold text-slate-300">Edit Diarization Labels:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-indigo-400 font-medium block mb-1">
                  Speaker A (Sales Rep):
                </label>
                <input
                  type="text"
                  value={nameA}
                  onChange={(e) => setNameA(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                  placeholder="e.g. Alex Rivera"
                />
              </div>
              <div>
                <label className="text-[11px] text-emerald-400 font-medium block mb-1">
                  Speaker B (Prospect):
                </label>
                <input
                  type="text"
                  value={nameB}
                  onChange={(e) => setNameB(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                  placeholder="e.g. Jordan Hayes (VP)"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsEditingNames(false)}
                className="px-3 py-1 rounded-lg text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white"
              >
                Save Labels
              </button>
            </div>
          </form>
        )}

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transcript by keywords, objections, pricing..."
              className="w-full bg-slate-900/80 border border-slate-700/80 rounded-xl pl-9 pr-8 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs px-1"
              >
                ×
              </button>
            )}
          </div>

          {/* Speaker Tabs */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700/80 text-xs">
            <button
              onClick={() => setSpeakerFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                speakerFilter === 'ALL'
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({transcript.length})
            </button>
            <button
              onClick={() => setSpeakerFilter('Speaker A')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                speakerFilter === 'Speaker A'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Rep
            </button>
            <button
              onClick={() => setSpeakerFilter('Speaker B')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                speakerFilter === 'Speaker B'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Buyer
            </button>
          </div>
        </div>

        {/* Secondary Category Filters & Auto-scroll Toggle */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1 text-xs">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-slate-500 text-[11px] font-medium flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filter:
            </span>
            {['ALL', 'objection', 'value_pitch', 'discovery_question', 'pricing', 'closing'].map((tag) => (
              <button
                key={tag}
                onClick={() => setTagFilter(tag)}
                className={`px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors ${
                  tagFilter === tag
                    ? 'bg-indigo-950 text-indigo-300 border border-indigo-600'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60'
                }`}
              >
                {tag === 'ALL' ? 'All Tags' : tag.replace('_', ' ')}
              </button>
            ))}
          </div>

          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`shrink-0 flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg border transition-colors ${
              autoScroll
                ? 'bg-cyan-950/60 text-cyan-300 border-cyan-700/50'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
            title="Auto-scroll transcript with audio playback"
          >
            <ArrowDownCircle className="w-3 h-3" />
            <span>Auto-scroll</span>
          </button>
        </div>
      </div>

      {/* Transcript Scrollable Area */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-800/40"
      >
        {filteredTranscript.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="text-sm font-medium">No transcript turns match your search.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSpeakerFilter('ALL');
                setTagFilter('ALL');
              }}
              className="mt-2 text-xs text-indigo-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredTranscript.map((seg) => {
            const isActive = activeSegment?.id === seg.id;
            const isSpeakerA = seg.speaker === 'Speaker A';
            const speakerLabel = speakerNames[seg.speaker] || seg.speaker;
            const tagBadge = getTagBadge(seg.keyTag);

            return (
              <div
                key={seg.id}
                ref={isActive ? activeSegmentRef : null}
                onClick={() => onSeek(seg.startSeconds)}
                className={`pt-3 first:pt-0 p-3.5 rounded-xl transition-all cursor-pointer group ${
                  isActive
                    ? isSpeakerA
                      ? 'bg-indigo-950/50 border border-indigo-500/60 shadow-lg shadow-indigo-900/30 ring-1 ring-indigo-500/50'
                      : 'bg-emerald-950/50 border border-emerald-500/60 shadow-lg shadow-emerald-900/30 ring-1 ring-emerald-500/50'
                    : isSpeakerA
                    ? 'hover:bg-slate-800/80 bg-slate-900/40 border border-slate-800/60'
                    : 'hover:bg-slate-800/80 bg-slate-900/50 border border-slate-800/80'
                }`}
              >
                {/* Segment Meta Row */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {/* Speaker Avatar & Label */}
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      isSpeakerA ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'
                    }`}>
                      {isSpeakerA ? 'A' : 'B'}
                    </div>

                    <span className={`text-xs font-bold ${
                      isSpeakerA ? 'text-indigo-300' : 'text-emerald-300'
                    }`}>
                      {speakerLabel}
                    </span>

                    <span className="text-[11px] text-slate-500">
                      ({seg.speakerRole})
                    </span>

                    {/* Active Wave Indicator */}
                    {isActive && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-800/60 animate-pulse">
                        <Volume2 className="w-3 h-3" />
                        Speaking
                      </span>
                    )}
                  </div>

                  {/* Right Actions: Timestamp pill & Copy */}
                  <div className="flex items-center gap-2">
                    {tagBadge && (
                      <span className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-md border ${tagBadge.color}`}>
                        <tagBadge.icon className="w-3 h-3" />
                        {tagBadge.label}
                      </span>
                    )}

                    <span className="text-[11px] font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded border border-slate-700/80 group-hover:border-slate-600">
                      {seg.startTime} - {seg.endTime}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyQuote(seg);
                      }}
                      className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                      title="Copy Quote"
                    >
                      {copiedId === seg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Spoken Text */}
                <div className="text-sm text-slate-200 leading-relaxed font-normal pl-8">
                  {renderHighlightedText(seg.text, searchQuery)}
                </div>

                {/* Bottom indicators: Sentiment & Engagement score */}
                <div className="flex items-center justify-between gap-3 mt-2.5 pl-8 text-[11px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${
                      seg.sentiment === 'positive' ? 'bg-emerald-400' :
                      seg.sentiment === 'hesitant' ? 'bg-amber-400' :
                      seg.sentiment === 'negative' ? 'bg-rose-400' : 'bg-slate-400'
                    }`} />
                    <span className="capitalize">{seg.sentiment} Tone</span>
                    <span>•</span>
                    <span>Engagement: <strong className="text-slate-300">{seg.engagementScore}%</strong></span>
                  </div>

                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[11px] text-indigo-400 flex items-center gap-1">
                    <Play className="w-3 h-3 fill-indigo-400" /> Play from here
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
