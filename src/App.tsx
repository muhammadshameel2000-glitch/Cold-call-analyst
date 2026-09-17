import React, { useState, useRef, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { SentimentGraph } from './components/SentimentGraph';
import { DiarizedTranscript } from './components/DiarizedTranscript';
import { CoachingCard } from './components/CoachingCard';
import { UploadModal } from './components/UploadModal';
import { RecordModal } from './components/RecordModal';
import { sampleCalls } from './data/sampleCalls';
import { CallAnalysisResult } from './types';
import { generateSyntheticCallWav } from './utils/audioSynth';
import { 
  PhoneCall, 
  Calendar, 
  Clock, 
  Sparkles, 
  Share2, 
  Download, 
  AlertCircle,
  FileCheck2,
  Zap,
  TrendingUp,
  Users
} from 'lucide-react';

export default function App() {
  const [allCalls, setAllCalls] = useState<CallAnalysisResult[]>(sampleCalls);
  const [currentCall, setCurrentCall] = useState<CallAnalysisResult>(sampleCalls[0]);
  
  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(currentCall.durationSeconds || 405);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [audioSrc, setAudioSrc] = useState<string>('');

  // Modals & Analysis state
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize or update audio source when currentCall changes
  useEffect(() => {
    if (currentCall.audioUrl) {
      setAudioSrc(currentCall.audioUrl);
      setDuration(currentCall.durationSeconds);
    } else {
      // Generate synthetic audio for sample calls
      try {
        const synthWav = generateSyntheticCallWav(
          currentCall.durationSeconds,
          currentCall.transcript.map(t => ({
            startSeconds: t.startSeconds,
            endSeconds: t.endSeconds,
            speaker: t.speaker
          }))
        );
        setAudioSrc(synthWav);
        setDuration(currentCall.durationSeconds);
      } catch (e) {
        console.error('Synthetic audio generation error:', e);
      }
    }
    setCurrentTime(0);
    setIsPlaying(false);
  }, [currentCall.id]);

  // Sync audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioSrc]);

  // Play/Pause handler
  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Audio play prevented:', err);
      });
    }
  };

  // Seek handler
  const handleSeek = (seconds?: number) => {
    if (seconds === undefined) return;
    const audio = audioRef.current;
    const clamped = Math.max(0, Math.min(duration, seconds));
    setCurrentTime(clamped);
    if (audio) {
      audio.currentTime = clamped;
      if (!isPlaying) {
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  // Playback rate handler
  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  // Volume handler
  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
  };

  // Update speaker names
  const handleUpdateSpeakerNames = (names: { 'Speaker A': string; 'Speaker B': string }) => {
    const updated = {
      ...currentCall,
      speakerNames: names,
    };
    setCurrentCall(updated);
    setAllCalls((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    showToast('Speaker names updated successfully');
  };

  // Toast notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Upload file & analyze via Gemini
  const handleUploadAndAnalyze = async (file: File) => {
    setIsAnalyzing(true);
    setAnalyzeError(null);

    try {
      // 1. Read file as base64
      const base64Audio = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          // Extract pure base64
          const base64 = result.includes(',') ? result.split(',')[1] : result;
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // 2. Create audio playback URL
      const localAudioUrl = URL.createObjectURL(file);

      // Estimate duration via temporary audio element
      const estimatedDuration = await new Promise<number>((resolve) => {
        const tempAudio = new Audio(localAudioUrl);
        tempAudio.addEventListener('loadedmetadata', () => {
          resolve(tempAudio.duration || 180);
        });
        tempAudio.addEventListener('error', () => {
          resolve(180);
        });
        setTimeout(() => resolve(180), 2000);
      });

      // 3. Send to server-side Gemini endpoint
      const response = await fetch('/api/analyze-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: base64Audio,
          mimeType: file.type || 'audio/mp3',
          callTitle: file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' '),
          durationSeconds: Math.round(estimatedDuration),
        }),
      });

      const resJson = await response.json();
      if (!response.ok || !resJson.success) {
        throw new Error(resJson.error || 'Server call analysis failed');
      }

      const analyzedCall: CallAnalysisResult = {
        ...resJson.analysis,
        audioUrl: localAudioUrl,
        fileName: file.name,
      };

      setAllCalls((prev) => [analyzedCall, ...prev]);
      setCurrentCall(analyzedCall);
      setIsUploadOpen(false);
      showToast('Sales call analyzed successfully!');
    } catch (err: any) {
      console.error('Call analysis failed:', err);
      setAnalyzeError(
        err.message || 'Failed to analyze audio. Please check your Gemini API key or try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Record from mic & analyze
  const handleRecordComplete = async (blob: Blob, recordedDuration: number) => {
    setIsAnalyzing(true);
    setAnalyzeError(null);

    try {
      const base64Audio = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          const base64 = result.includes(',') ? result.split(',')[1] : result;
          resolve(base64);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });

      const localAudioUrl = URL.createObjectURL(blob);

      const response = await fetch('/api/analyze-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audioBase64: base64Audio,
          mimeType: blob.type || 'audio/webm',
          callTitle: `Microphone Recording - ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          durationSeconds: recordedDuration,
        }),
      });

      const resJson = await response.json();
      if (!response.ok || !resJson.success) {
        throw new Error(resJson.error || 'Analysis of microphone recording failed');
      }

      const analyzedCall: CallAnalysisResult = {
        ...resJson.analysis,
        audioUrl: localAudioUrl,
        fileName: 'mic_recording.webm',
        durationSeconds: recordedDuration,
      };

      setAllCalls((prev) => [analyzedCall, ...prev]);
      setCurrentCall(analyzedCall);
      setIsRecordOpen(false);
      showToast('Microphone recording analyzed successfully!');
    } catch (err: any) {
      console.error('Record analysis error:', err);
      setAnalyzeError(err.message || 'Failed to analyze recording');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Export Coaching Report as Markdown
  const handleExportReport = () => {
    const { coachingCard, transcript } = currentCall;
    const md = `# Sales Intelligence Coaching Card: ${currentCall.callTitle}
Date: ${currentCall.callDate} | Duration: ${currentCall.durationFormatted}
Overall Performance Score: ${coachingCard.overallScore}/100 (${coachingCard.overallVerdict})

## Executive Summary
${coachingCard.executiveSummary}

## Talk / Listen Balance
- Sales Rep Talk Time: ${coachingCard.talkListenRatio.repPercent}%
- Prospect Talk Time: ${coachingCard.talkListenRatio.prospectPercent}%
- Assessment: ${coachingCard.talkListenRatio.feedback}

---

## 3 Things the Salesperson Did Well (Key Wins)
${coachingCard.threeThingsDoneWell
  .map(
    (w, i) => `### ${i + 1}. ${w.title} [${w.timestamp}]
> "${w.quote}"

**Why it worked:** ${w.analysis}
`
  )
  .join('\n')}

---

## 3 Missed Opportunities (Growth Areas)
${coachingCard.threeMissedOpportunities
  .map(
    (m, i) => `### ${i + 1}. ${m.title} [${m.timestamp}]
> "${m.quote}"

**What was missed:** ${m.analysis}

**Recommended Alternative Script:**
"${m.suggestedScript}"
`
  )
  .join('\n')}

---

## Recommended Practice Drill
**${coachingCard.actionableDrill.title}**
${coachingCard.actionableDrill.description}

*Practice Simulation:* "${coachingCard.actionableDrill.practicePrompt}"
`;

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentCall.callTitle.toLowerCase().replace(/[^a-z0-9]/g, '_')}_coaching_report.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Coaching scorecard exported!');
  };

  // Keyboard shortcut: Spacebar to toggle playback
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayPause();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-24 selection:bg-indigo-500 selection:text-white">
      {/* Hidden Audio Engine */}
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
      />

      {/* Top Navbar */}
      <Navbar
        currentCall={currentCall}
        allCalls={allCalls}
        onSelectCall={(call) => setCurrentCall(call)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenRecord={() => setIsRecordOpen(true)}
        onExportReport={handleExportReport}
        isAnalyzing={isAnalyzing}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col gap-6">
        {/* Call Summary Banner */}
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-slate-950 font-bold shadow-md shadow-indigo-500/20 shrink-0">
              <PhoneCall className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  {currentCall.callTitle}
                </h1>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-700/60">
                  {currentCall.speakerNames['Speaker A']} vs {currentCall.speakerNames['Speaker B']}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-1.5">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {currentCall.callDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Duration: {currentCall.durationFormatted}
                </span>
                <span className="flex items-center gap-1 text-slate-300">
                  <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                  {currentCall.transcript.length} Diarized Turns
                </span>
              </div>
            </div>
          </div>

          {/* Quick Talk-Time Bar */}
          <div className="flex flex-col sm:items-end gap-1.5 min-w-[240px]">
            <div className="flex items-center justify-between w-full text-xs">
              <span className="text-indigo-400 font-semibold">
                Rep: {currentCall.coachingCard.talkListenRatio.repPercent}%
              </span>
              <span className="text-slate-400 text-[11px]">Talk / Listen</span>
              <span className="text-emerald-400 font-semibold">
                Buyer: {currentCall.coachingCard.talkListenRatio.prospectPercent}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden flex">
              <div 
                className="bg-indigo-500 h-full transition-all" 
                style={{ width: `${currentCall.coachingCard.talkListenRatio.repPercent}%` }}
                title={`Sales Rep Talk Time: ${currentCall.coachingCard.talkListenRatio.repPercent}%`}
              />
              <div 
                className="bg-emerald-400 h-full transition-all" 
                style={{ width: `${currentCall.coachingCard.talkListenRatio.prospectPercent}%` }}
                title={`Prospect Talk Time: ${currentCall.coachingCard.talkListenRatio.prospectPercent}%`}
              />
            </div>
            <span className="text-[10px] text-slate-500">
              {currentCall.coachingCard.talkListenRatio.status === 'optimal'
                ? '✓ Optimal conversational balance'
                : '⚠ Pacing adjustment recommended'}
            </span>
          </div>
        </div>

        {/* TOP SECTION: Sentiment & Engagement Graph */}
        <SentimentGraph
          timeline={currentCall.sentimentTimeline}
          durationSeconds={duration}
          currentTime={currentTime}
          coachingCard={currentCall.coachingCard}
          onSeek={handleSeek}
        />

        {/* BOTTOM SECTION: Two-Column Dashboard (Coaching Card + Diarized Transcript) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: AI Coaching Card (7 cols on lg) */}
          <div className="lg:col-span-7">
            <CoachingCard
              coachingCard={currentCall.coachingCard}
              callContext={currentCall}
              onSeek={handleSeek}
            />
          </div>

          {/* Right: Diarized Transcript (5 cols on lg) */}
          <div className="lg:col-span-5">
            <DiarizedTranscript
              transcript={currentCall.transcript}
              speakerNames={currentCall.speakerNames}
              currentTime={currentTime}
              onSeek={handleSeek}
              onUpdateSpeakerNames={handleUpdateSpeakerNames}
            />
          </div>
        </div>
      </main>

      {/* Floating Audio Player Bar */}
      <AudioPlayerBar
        currentTime={currentTime}
        duration={duration}
        isPlaying={isPlaying}
        playbackRate={playbackRate}
        volume={volume}
        speakerNames={currentCall.speakerNames}
        transcript={currentCall.transcript}
        onPlayPause={handlePlayPause}
        onSeek={handleSeek}
        onRateChange={handleRateChange}
        onVolumeChange={handleVolumeChange}
      />

      {/* Upload Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadAndAnalyze={handleUploadAndAnalyze}
        onSelectSample={(sample) => {
          setCurrentCall(sample);
          showToast(`Loaded "${sample.callTitle}"`);
        }}
        sampleCalls={sampleCalls}
        isAnalyzing={isAnalyzing}
        analyzeError={analyzeError}
      />

      {/* Microphone Record Modal */}
      <RecordModal
        isOpen={isRecordOpen}
        onClose={() => setIsRecordOpen(false)}
        onRecordComplete={handleRecordComplete}
        isAnalyzing={isAnalyzing}
      />

      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold shadow-2xl shadow-indigo-500/40 animate-fade-in flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-300" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
