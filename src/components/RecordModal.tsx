import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, 
  Square, 
  Play, 
  Pause, 
  X, 
  Sparkles, 
  AlertCircle, 
  RefreshCw,
  AudioWaveform
} from 'lucide-react';

interface RecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecordComplete: (audioBlob: Blob, durationSeconds: number) => Promise<void>;
  isAnalyzing: boolean;
}

export const RecordModal: React.FC<RecordModalProps> = ({
  isOpen,
  onClose,
  onRecordComplete,
  isAnalyzing,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);

  if (!isOpen) return null;

  const startRecording = async () => {
    try {
      setMicError(null);
      setRecordedBlob(null);
      setRecordedUrl(null);
      setDuration(0);
      chunksRef.current = [];

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Audio level analyser for waveform visualization
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateMeter = () => {
        if (analyserRef.current && isRecording) {
          analyserRef.current.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          setAudioLevel(avg / 128); // 0 to 1
          requestAnimationFrame(updateMeter);
        }
      };

      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';
      const recorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedBlob(blob);
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
      };

      recorder.start(250);
      setIsRecording(true);
      requestAnimationFrame(updateMeter);

      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } catch (err: any) {
      console.error('Microphone error:', err);
      setMicError(err.message || 'Microphone access denied. Please grant permissions.');
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    }
  };

  const handleAnalyzeRecorded = async () => {
    if (!recordedBlob) return;
    await onRecordComplete(recordedBlob, duration);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 relative">
        <button
          onClick={() => {
            stopRecording();
            onClose();
          }}
          disabled={isAnalyzing}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-rose-600/10 text-rose-400 border border-rose-500/20">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Record Sales Pitch / Roleplay
            </h3>
            <p className="text-xs text-slate-400">
              Record your sales pitch with your microphone to test AI coaching
            </p>
          </div>
        </div>

        {micError && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{micError}</span>
          </div>
        )}

        {/* Live Audio Visualizer & Timer */}
        <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-8 flex flex-col items-center justify-center my-4">
          <div className="font-mono text-3xl font-extrabold text-white tracking-wider mb-4">
            {formatTimer(duration)}
          </div>

          {/* Pulsing Visual Wave Bars */}
          <div className="flex items-center justify-center gap-1.5 h-14 w-full px-4">
            {[40, 65, 85, 50, 95, 75, 45, 80, 60, 90, 70, 55, 85, 40].map((h, i) => {
              const activeHeight = isRecording ? Math.max(8, h * (0.3 + audioLevel * 0.9)) : 8;
              return (
                <div
                  key={i}
                  className={`w-2 rounded-full transition-all duration-75 ${
                    isRecording
                      ? 'bg-gradient-to-t from-rose-500 via-indigo-500 to-cyan-400'
                      : recordedBlob
                      ? 'bg-emerald-500/50'
                      : 'bg-slate-800'
                  }`}
                  style={{ height: `${activeHeight}px` }}
                />
              );
            })}
          </div>

          <div className="mt-4 text-xs font-medium text-slate-400">
            {isRecording ? (
              <span className="flex items-center gap-2 text-rose-400 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                Live Recording in progress...
              </span>
            ) : recordedBlob ? (
              <span className="text-emerald-400 font-semibold">
                ✓ Recording complete ({formatTimer(duration)})
              </span>
            ) : (
              <span>Ready to capture voice</span>
            )}
          </div>

          {/* Audio preview playback if recorded */}
          {recordedUrl && !isRecording && (
            <div className="mt-4 w-full">
              <audio src={recordedUrl} controls className="w-full h-8" />
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-center gap-4 mt-6">
          {!isRecording ? (
            <button
              onClick={startRecording}
              disabled={isAnalyzing}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
            >
              <Mic className="w-4 h-4" />
              <span>{recordedBlob ? 'Re-record' : 'Start Recording'}</span>
            </button>
          ) : (
            <button
              onClick={stopRecording}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 shadow-md transition-all cursor-pointer"
            >
              <Square className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>Stop Recording</span>
            </button>
          )}

          {recordedBlob && !isRecording && (
            <button
              onClick={handleAnalyzeRecorded}
              disabled={isAnalyzing}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isAnalyzing ? 'Analyzing Call...' : 'Analyze Audio'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
