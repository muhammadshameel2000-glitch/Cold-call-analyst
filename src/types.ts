export type SpeakerId = 'Speaker A' | 'Speaker B';
export type SpeakerRole = 'Sales Rep' | 'Prospect';

export interface TranscriptSegment {
  id: string;
  speaker: SpeakerId;
  speakerRole: SpeakerRole;
  speakerCustomName?: string;
  startTime: string; // e.g. "00:15"
  endTime: string;   // e.g. "00:34"
  startSeconds: number;
  endSeconds: number;
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative' | 'hesitant';
  engagementScore: number; // 0 to 100
  keyTag?: 'objection' | 'value_pitch' | 'discovery_question' | 'pricing' | 'closing' | 'rapport' | 'objection_handling';
}

export interface SentimentDataPoint {
  timestamp: string; // "01:20"
  timeSeconds: number;
  overallEngagement: number; // 0 to 100
  prospectEngagement: number; // 0 to 100
  repEngagement: number; // 0 to 100
  prospectSentiment: number; // -100 to 100
  keyMoment?: {
    type: 'peak_interest' | 'objection_raised' | 'price_concern' | 'breakthrough' | 'cooling_off';
    label: string;
    description: string;
    quote?: string;
  };
}

export interface CoachingItem {
  id: string;
  title: string;
  timestamp: string;
  timeSeconds?: number;
  quote: string;
  analysis: string;
  coachingTip?: string;
  suggestedScript?: string;
  category?: 'discovery' | 'objection_handling' | 'rapport' | 'closing' | 'value_proposition' | 'pacing' | 'pricing';
}

export interface CoachingCardData {
  overallScore: number; // 0-100
  overallVerdict: string;
  executiveSummary: string;
  talkListenRatio: {
    repPercent: number;
    prospectPercent: number;
    status: 'optimal' | 'rep_talking_too_much' | 'prospect_passive';
    feedback: string;
  };
  keyMetrics: {
    questionsAsked: number;
    objectionsHandled: number;
    longestMonologueSeconds: number;
    paceWordsPerMinute: number;
  };
  threeThingsDoneWell: CoachingItem[];
  threeMissedOpportunities: CoachingItem[];
  actionableDrill: {
    title: string;
    description: string;
    practicePrompt: string;
  };
}

export interface CallAnalysisResult {
  id: string;
  callTitle: string;
  callDate: string;
  durationFormatted: string;
  durationSeconds: number;
  audioUrl?: string;
  fileName?: string;
  speakerNames: {
    'Speaker A': string;
    'Speaker B': string;
  };
  transcript: TranscriptSegment[];
  sentimentTimeline: SentimentDataPoint[];
  coachingCard: CoachingCardData;
}
