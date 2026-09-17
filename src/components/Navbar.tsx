import React from 'react';
import { 
  AudioWaveform, 
  Upload, 
  Mic, 
  ChevronDown, 
  FileDown, 
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { CallAnalysisResult } from '../types';

interface NavbarProps {
  currentCall: CallAnalysisResult;
  allCalls: CallAnalysisResult[];
  onSelectCall: (call: CallAnalysisResult) => void;
  onOpenUpload: () => void;
  onOpenRecord: () => void;
  onExportReport: () => void;
  isAnalyzing: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCall,
  allCalls,
  onSelectCall,
  onOpenUpload,
  onOpenRecord,
  onExportReport,
  isAnalyzing,
}) => {
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <AudioWaveform className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                VocalIQ
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-700/50">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                Sales Intelligence
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">AI Speech Diarization & Coaching Platform</p>
          </div>
        </div>

        {/* Center: Call Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-sm font-medium text-slate-200 transition-all max-w-[280px] md:max-w-md truncate"
            title="Switch call"
          >
            <PhoneCall className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="truncate">{currentCall.callTitle}</span>
            <span className="text-xs text-slate-400 px-1.5 py-0.5 rounded bg-slate-700/60 shrink-0">
              {currentCall.durationFormatted}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
          </button>

          {dropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setDropdownOpen(false)}
              />
              <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-80 sm:w-96 rounded-xl bg-slate-800/95 border border-slate-700 shadow-2xl p-2 z-50 backdrop-blur-lg">
                <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Available Sales Calls ({allCalls.length})
                </div>
                <div className="max-h-72 overflow-y-auto space-y-1">
                  {allCalls.map((call) => (
                    <button
                      key={call.id}
                      onClick={() => {
                        onSelectCall(call);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-lg transition-colors flex items-start gap-3 ${
                        call.id === currentCall.id
                          ? 'bg-indigo-950/60 border border-indigo-500/40 text-white'
                          : 'hover:bg-slate-700/60 text-slate-300'
                      }`}
                    >
                      <div className={`mt-0.5 p-1.5 rounded-md shrink-0 ${
                        call.id === currentCall.id ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300'
                      }`}>
                        <PhoneCall className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold truncate text-slate-100">{call.callTitle}</div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>{call.callDate}</span>
                          <span>•</span>
                          <span>{call.durationFormatted}</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-medium">Score: {call.coachingCard.overallScore}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Actions: Record, Upload, Export */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenRecord}
            disabled={isAnalyzing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
            title="Record with microphone"
          >
            <Mic className="w-3.5 h-3.5 text-rose-400" />
            <span className="hidden md:inline">Record Call</span>
          </button>

          <button
            onClick={onOpenUpload}
            disabled={isAnalyzing}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 transition-all cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Audio</span>
          </button>

          <button
            onClick={onExportReport}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Export Coaching Report"
          >
            <FileDown className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
