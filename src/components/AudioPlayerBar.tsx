import React, { useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  Volume2, 
  VolumeX, 
  User, 
  Users
} from 'lucide-react';
import { TranscriptSegment } from '../types';

interface AudioPlayerBarProps {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  playbackRate: number;
  volume: number;
  speakerNames: { 'Speaker A': string; 'Speaker B': string };
  transcript: TranscriptSegment[];
  onPlayPause: () => void;
  onSeek: (seconds: number) => void;
  onRateChange: (rate: number) => void;
  onVolumeChange: (vol: number) => void;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({
  currentTime,
  duration,
  isPlaying,
  playbackRate,
  volume,
  speakerNames,
  transcript,
  onPlayPause,
  onSeek,
  onRateChange,
  onVolumeChange,
}) => {
  const [isMuted, setIsMuted] = React.useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Active speaker at current playback timestamp
  const activeSegment = transcript.find(
    (s) => currentTime >= s.startSeconds && currentTime <= s.endSeconds
  );

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const fraction = Math.max(0, Math.min(1, clickX / rect.width));
    onSeek(fraction * duration);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 px-4 py-2.5 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col gap-2">
        {/* Scrubber Timeline with Speaker Distribution Track */}
        <div className="relative group cursor-pointer py-1" onClick={handleProgressClick}>
          <div 
            ref={progressBarRef}
            className="h-2 w-full bg-slate-800 rounded-full overflow-hidden relative"
          >
            {/* Background speaker distribution ticks */}
            {transcript.map((seg) => {
              if (duration <= 0) return null;
              const left = (seg.startSeconds / duration) * 100;
              const width = Math.max(0.5, ((seg.endSeconds - seg.startSeconds) / duration) * 100);
              const isSpeakerA = seg.speaker === 'Speaker A';
              return (
                <div
                  key={seg.id}
                  className={`absolute top-0 bottom-0 opacity-40 hover:opacity-80 transition-opacity ${
                    isSpeakerA ? 'bg-indigo-500' : 'bg-emerald-400'
                  }`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  title={`${seg.speaker} (${seg.startTime} - ${seg.endTime})`}
                />
              );
            })}

            {/* Filled Progress Bar */}
            <div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-400 rounded-full z-10 transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Scrubber Handle */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg shadow-cyan-500/50 -ml-1.5 pointer-events-none transition-transform group-hover:scale-125 z-20"
            style={{ left: `${progressPercent}%` }}
          />
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between gap-4">
          {/* Left: Active Speaker Indicator & Time */}
          <div className="flex items-center gap-3 min-w-[200px] sm:min-w-[280px]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-slate-200">
                {formatTime(currentTime)}
              </span>
              <span className="text-xs text-slate-500">/</span>
              <span className="text-xs font-mono text-slate-400">
                {formatTime(duration)}
              </span>
            </div>

            {/* Speaker Pill */}
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors truncate max-w-[220px] bg-slate-800/80 border-slate-700">
              {activeSegment ? (
                <>
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    isPlaying ? 'animate-pulse' : ''
                  } ${activeSegment.speaker === 'Speaker A' ? 'bg-indigo-400 shadow-sm shadow-indigo-400' : 'bg-emerald-400 shadow-sm shadow-emerald-400'}`} />
                  <span className="truncate text-slate-200">
                    {speakerNames[activeSegment.speaker] || activeSegment.speaker}
                  </span>
                </>
              ) : (
                <>
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-slate-400">Listening / Silence</span>
                </>
              )}
            </div>
          </div>

          {/* Center: Playback Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => onSeek(Math.max(0, currentTime - 5))}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Skip back 5 seconds"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onPlayPause}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-slate-950 font-bold flex items-center justify-center shadow-lg shadow-indigo-500/25 transition-all active:scale-95 cursor-pointer"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-slate-950" />
              ) : (
                <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
              )}
            </button>

            <button
              onClick={() => onSeek(Math.min(duration, currentTime + 5))}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="Skip forward 5 seconds"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Speed & Volume */}
          <div className="flex items-center gap-3">
            {/* Speed Selector */}
            <div className="flex items-center gap-1 bg-slate-800/80 p-0.5 rounded-lg border border-slate-700/80 text-[11px] font-semibold text-slate-300">
              {[1, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => onRateChange(rate)}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    playbackRate === rate
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Volume */}
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => {
                  if (isMuted) {
                    setIsMuted(false);
                    onVolumeChange(1);
                  } else {
                    setIsMuted(true);
                    onVolumeChange(0);
                  }
                }}
                className="text-slate-400 hover:text-white transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setIsMuted(val === 0);
                  onVolumeChange(val);
                }}
                className="w-16 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
