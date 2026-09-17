import React, { useState, useRef } from 'react';
import { 
  Upload, 
  X, 
  FileAudio, 
  Sparkles, 
  AlertCircle, 
  CheckCircle, 
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { CallAnalysisResult } from '../types';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadAndAnalyze: (file: File) => Promise<void>;
  onSelectSample: (sampleCall: CallAnalysisResult) => void;
  sampleCalls: CallAnalysisResult[];
  isAnalyzing: boolean;
  analyzeError: string | null;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onUploadAndAnalyze,
  onSelectSample,
  sampleCalls,
  isAnalyzing,
  analyzeError,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('audio/') || file.name.match(/\.(mp3|wav|m4a|webm|ogg|aac)$/i)) {
        setSelectedFile(file);
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!selectedFile) return;
    await onUploadAndAnalyze(selectedFile);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          disabled={isAnalyzing}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Upload Sales Call Audio
            </h3>
            <p className="text-xs text-slate-400">
              Upload an MP3, WAV, M4A, or WebM audio file for Gemini speech diarization & coaching analysis
            </p>
          </div>
        </div>

        {/* Drag and Drop Zone */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            dragActive
              ? 'border-indigo-500 bg-indigo-950/30'
              : selectedFile
              ? 'border-emerald-500/50 bg-emerald-950/10'
              : 'border-slate-700 hover:border-slate-600 bg-slate-800/40'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg,.aac"
            onChange={handleFileInputChange}
            className="hidden"
          />

          {selectedFile ? (
            <div className="flex flex-col items-center gap-2">
              <div className="p-3 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-700">
                <FileAudio className="w-6 h-6" />
              </div>
              <div className="text-sm font-bold text-white">{selectedFile.name}</div>
              <div className="text-xs text-slate-400">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • Ready to analyze
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                }}
                className="text-xs text-rose-400 hover:underline mt-1"
              >
                Choose a different file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="p-3 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                <Upload className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white">
                  Click to browse
                </span>{' '}
                <span className="text-sm text-slate-400">or drag and drop audio file here</span>
              </div>
              <p className="text-xs text-slate-500">
                Supports MP3, WAV, M4A, WebM, OGG (Up to 40MB)
              </p>
            </div>
          )}
        </div>

        {/* Error message if any */}
        {analyzeError && (
          <div className="mt-3 p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{analyzeError}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            {isAnalyzing && (
              <span className="flex items-center gap-1.5 text-cyan-400">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                Gemini is transcribing & diarizing speakers...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              disabled={isAnalyzing}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAnalyzeClick}
              disabled={!selectedFile || isAnalyzing}
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isAnalyzing ? 'Analyzing Call...' : 'Analyze with AI'}</span>
            </button>
          </div>
        </div>

        {/* Divider / Quick Samples */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
            Or Test Instantly with a Pre-Recorded Demo Call:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {sampleCalls.map((sample) => (
              <button
                key={sample.id}
                onClick={() => {
                  onSelectSample(sample);
                  onClose();
                }}
                className="text-left p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 hover:border-indigo-500/60 transition-all group"
              >
                <div className="text-xs font-bold text-white group-hover:text-indigo-300 truncate">
                  {sample.callTitle.split(':')[0]}
                </div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-1">
                  <span>{sample.durationFormatted}</span>
                  <span>•</span>
                  <span className="text-emerald-400">{sample.coachingCard.overallScore} Pts</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
