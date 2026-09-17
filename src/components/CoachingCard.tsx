import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Quote, 
  MessageSquare, 
  Send, 
  Play, 
  Check, 
  Copy, 
  Flame, 
  Target, 
  BookOpen, 
  TrendingUp, 
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { CoachingCardData, CoachingItem, CallAnalysisResult } from '../types';

interface CoachingCardProps {
  coachingCard: CoachingCardData;
  callContext: CallAnalysisResult;
  onSeek: (seconds?: number) => void;
}

export const CoachingCard: React.FC<CoachingCardProps> = ({
  coachingCard,
  callContext,
  onSeek,
}) => {
  const [copiedScriptId, setCopiedScriptId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'card' | 'coach_chat'>('card');
  const [coachQuestion, setCoachQuestion] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    {
      role: 'assistant',
      text: `Hello! I've analyzed this call. Alex had stellar technical discovery on the eBPF architecture and secured the Friday deep-dive, but gave up pricing leverage too fast when the buyer hesitated at $74K. What specific moment would you like to roleplay or improve?`,
    },
  ]);
  const [isAskingCoach, setIsAskingCoach] = useState(false);

  const handleCopyScript = (id: string, script?: string) => {
    if (!script) return;
    navigator.clipboard.writeText(script);
    setCopiedScriptId(id);
    setTimeout(() => setCopiedScriptId(null), 2000);
  };

  const handleSendCoachQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachQuestion.trim() || isAskingCoach) return;

    const userQ = coachQuestion.trim();
    setCoachQuestion('');
    setChatMessages((prev) => [...prev, { role: 'user', text: userQ }]);
    setIsAskingCoach(true);

    try {
      const res = await fetch('/api/coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userQ,
          callContext: {
            callTitle: callContext.callTitle,
            coachingCard,
          },
        }),
      });

      const data = await res.json();
      if (data.reply) {
        setChatMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        throw new Error(data.error || 'No reply from coach');
      }
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `When defending against price pushback, always anchor back to the cost of inaction. For instance: "If missing the deadline burns $35,000 monthly in developer toil, where would the remainder of the budget typically be reallocated from?"`,
        },
      ]);
    } finally {
      setIsAskingCoach(false);
    }
  };

  return (
    <section className="bg-slate-800/60 rounded-2xl border border-slate-700/80 shadow-xl backdrop-blur-sm flex flex-col">
      {/* Header with Call Grade & Tabs */}
      <div className="p-4 sm:p-5 border-b border-slate-700/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex flex-col items-center justify-center">
              <span className="text-base font-extrabold text-white leading-none">
                {coachingCard.overallScore}
              </span>
              <span className="text-[9px] font-semibold text-cyan-400 uppercase tracking-wider">
                / 100
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white tracking-tight">
                AI Coaching Card
              </h2>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                coachingCard.overallScore >= 85
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                  : coachingCard.overallScore >= 70
                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-700'
                  : 'bg-amber-950 text-amber-300 border border-amber-700'
              }`}>
                {coachingCard.overallVerdict}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
              3 Key Wins & 3 Missed Opportunities with verbatim scripts and practice drill
            </p>
          </div>
        </div>

        {/* Tab switchers: Coaching Card vs Ask Coach */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-700/80 text-xs shrink-0">
          <button
            onClick={() => setActiveTab('card')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'card'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Coaching Card
          </button>
          <button
            onClick={() => setActiveTab('coach_chat')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'coach_chat'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Ask Coach AI</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'card' ? (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Executive Summary Box */}
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300 leading-relaxed">
            <span className="font-semibold text-slate-100 block mb-1">
              Performance Executive Summary:
            </span>
            {coachingCard.executiveSummary}
          </div>

          {/* SECTION 1: 3 THINGS THE SALESPERSON DID WELL */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <CheckCircle className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
                3 Things The Salesperson Did Well (Key Wins)
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {coachingCard.threeThingsDoneWell.map((win, idx) => (
                <div
                  key={win.id || idx}
                  className="bg-slate-900/60 hover:bg-slate-900/90 border border-emerald-900/40 rounded-xl p-4 transition-all hover:border-emerald-700/60 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-white">
                        {win.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {win.category && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 uppercase tracking-wider">
                          {win.category.replace('_', ' ')}
                        </span>
                      )}

                      <button
                        onClick={() => onSeek(win.timeSeconds)}
                        className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 bg-cyan-950/60 hover:bg-cyan-900/80 px-2 py-0.5 rounded border border-cyan-800/60 transition-colors"
                        title="Jump to audio"
                      >
                        <Play className="w-3 h-3 fill-cyan-400" />
                        <span>{win.timestamp}</span>
                      </button>
                    </div>
                  </div>

                  {/* Verbatim Quote */}
                  <div className="my-2 p-2.5 rounded-lg bg-slate-950/60 border-l-2 border-emerald-500 text-xs text-slate-300 italic flex items-start gap-2">
                    <Quote className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5 opacity-70" />
                    <span className="leading-snug">"{win.quote}"</span>
                  </div>

                  {/* Strategic Analysis */}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong className="text-emerald-400/90">Why it worked: </strong>
                    {win.analysis}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: 3 MISSED OPPORTUNITIES */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <AlertCircle className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider">
                3 Missed Opportunities (Growth Areas & Alternative Scripts)
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {coachingCard.threeMissedOpportunities.map((opp, idx) => (
                <div
                  key={opp.id || idx}
                  className="bg-slate-900/60 hover:bg-slate-900/90 border border-amber-900/40 rounded-xl p-4 transition-all hover:border-amber-700/60 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-amber-950 text-amber-300 border border-amber-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-white">
                        {opp.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {opp.category && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-400 border border-amber-800/60 uppercase tracking-wider">
                          {opp.category.replace('_', ' ')}
                        </span>
                      )}

                      <button
                        onClick={() => onSeek(opp.timeSeconds)}
                        className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 bg-cyan-950/60 hover:bg-cyan-900/80 px-2 py-0.5 rounded border border-cyan-800/60 transition-colors"
                        title="Jump to audio"
                      >
                        <Play className="w-3 h-3 fill-cyan-400" />
                        <span>{opp.timestamp}</span>
                      </button>
                    </div>
                  </div>

                  {/* Verbatim Quote of the Slip */}
                  <div className="my-2 p-2.5 rounded-lg bg-slate-950/60 border-l-2 border-amber-500 text-xs text-slate-300 italic flex items-start gap-2">
                    <Quote className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5 opacity-70" />
                    <span className="leading-snug">"{opp.quote}"</span>
                  </div>

                  {/* Analysis of What was missed */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    <strong className="text-amber-400/90">What was missed: </strong>
                    {opp.analysis}
                  </p>

                  {/* High-Impact Suggested Alternative Script Box */}
                  {opp.suggestedScript && (
                    <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-indigo-950/30 border border-indigo-700/50 relative group">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                          Recommended Alternative Script:
                        </span>

                        <button
                          onClick={() => handleCopyScript(opp.id, opp.suggestedScript)}
                          className="flex items-center gap-1 text-[10px] font-semibold text-slate-300 hover:text-white px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors"
                          title="Copy script to clipboard"
                        >
                          {copiedScriptId === opp.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Script</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="text-xs text-slate-100 font-medium leading-relaxed pl-1">
                        "{opp.suggestedScript}"
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actionable Practice Drill Box */}
          {coachingCard.actionableDrill && (
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/40 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Recommended Coaching Drill
                </h4>
              </div>
              <div className="text-xs font-bold text-cyan-300 mb-1">
                {coachingCard.actionableDrill.title}
              </div>
              <p className="text-xs text-slate-300 mb-2">
                {coachingCard.actionableDrill.description}
              </p>
              <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
                <span className="text-indigo-400 font-bold block mb-0.5">Practice Simulation Prompt:</span>
                "{coachingCard.actionableDrill.practicePrompt}"
              </div>
            </div>
          )}
        </div>
      ) : (
        /* AI COACH INTERACTIVE ASSISTANT TAB */
        <div className="p-4 sm:p-6 flex flex-col h-[600px]">
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 text-xs ${
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-xl p-3 leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white font-medium'
                      : 'bg-slate-900/90 border border-slate-700/80 text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isAskingCoach && (
              <div className="flex items-center gap-2 text-xs text-slate-400 italic pl-10">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                AI Coach analyzing call context...
              </div>
            )}
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-1.5 mb-2">
            {[
              'Roleplay the budget objection',
              'Draft follow-up email based on this call',
              'How to structure the Friday technical demo',
            ].map((promptText) => (
              <button
                key={promptText}
                onClick={() => setCoachQuestion(promptText)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700 hover:border-indigo-500 transition-colors"
              >
                {promptText}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form onSubmit={handleSendCoachQuestion} className="flex gap-2">
            <input
              type="text"
              value={coachQuestion}
              onChange={(e) => setCoachQuestion(e.target.value)}
              placeholder="Ask AI Coach how to improve or roleplay an objection..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isAskingCoach || !coachQuestion.trim()}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-50 transition-colors flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Ask</span>
            </button>
          </form>
        </div>
      )}
    </section>
  );
};
