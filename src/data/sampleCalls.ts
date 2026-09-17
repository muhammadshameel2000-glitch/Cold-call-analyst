import { CallAnalysisResult } from '../types';

export const sampleCalls: CallAnalysisResult[] = [
  {
    id: 'sample-call-1',
    callTitle: 'Enterprise Discovery: Acme Corp Cloud Migration',
    callDate: 'September 16, 2026',
    durationFormatted: '06:45',
    durationSeconds: 405,
    fileName: 'acme_enterprise_discovery_q3.mp3',
    speakerNames: {
      'Speaker A': 'Alex Rivera (Account Executive)',
      'Speaker B': 'Jordan Hayes (VP of Engineering)'
    },
    transcript: [
      {
        id: 't-1',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:04',
        endTime: '00:18',
        startSeconds: 4,
        endSeconds: 18,
        text: "Morning Jordan! Really appreciate you making time today. Before we dive into the platform demo, I want to make sure we focus on what matters most to Acme. How are your Q4 migration deadlines looking right now?",
        sentiment: 'positive',
        engagementScore: 78,
        keyTag: 'rapport'
      },
      {
        id: 't-2',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '00:19',
        endTime: '00:41',
        startSeconds: 19,
        endSeconds: 41,
        text: "Hey Alex. Honestly, we're feeling the heat. Our board mandated full multi-region failover by November 15th, and our legacy orchestration layer is bottlenecking the rollout. We're losing about 4 developer hours a week per engineer just debugging deployment timeouts.",
        sentiment: 'neutral',
        engagementScore: 84,
        keyTag: 'discovery_question'
      },
      {
        id: 't-3',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:42',
        endTime: '00:58',
        startSeconds: 42,
        endSeconds: 58,
        text: "Four hours a week across your 60-person engineering org is almost 240 hours weekly burned on toil. What is the business impact if that November 15th milestone slips into Q1?",
        sentiment: 'positive',
        engagementScore: 92,
        keyTag: 'discovery_question'
      },
      {
        id: 't-4',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '00:59',
        endTime: '01:25',
        startSeconds: 59,
        endSeconds: 85,
        text: "It would delay our EMEA expansion and trigger SLA penalties with two tier-one banking partners. That's why I'm here. But frankly, every vendor promises seamless migration, and then two weeks in we find out we need custom sidecars or kernel patches.",
        sentiment: 'hesitant',
        engagementScore: 88,
        keyTag: 'objection'
      },
      {
        id: 't-5',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '01:26',
        endTime: '01:52',
        startSeconds: 86,
        endSeconds: 112,
        text: "That skepticism is 100% warranted, Jordan. Many legacy vendors use proprietary agents that require kernel recompilation. In our architecture, we use standard eBPF zero-instrumentation proxies—meaning zero code modifications or sidecars required.",
        sentiment: 'positive',
        engagementScore: 90,
        keyTag: 'value_pitch'
      },
      {
        id: 't-6',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '01:53',
        endTime: '02:18',
        startSeconds: 113,
        endSeconds: 138,
        text: "Wait, zero code modifications even with our custom C++ protocol buffers? Because if you can ingest Protobuf telemetry without an SDK wrapper, that would cut our integration timeline by at least three weeks.",
        sentiment: 'positive',
        engagementScore: 96,
        keyTag: 'value_pitch'
      },
      {
        id: 't-7',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '02:19',
        endTime: '02:50',
        startSeconds: 139,
        endSeconds: 170,
        text: "Yes, exactly. We parse raw packet headers at the socket layer directly. Let me pull up our enterprise tier: it starts at $74,000 annually with 24/7 dedicated solutions engineering. We can start your sandbox environment this Thursday.",
        sentiment: 'neutral',
        engagementScore: 72,
        keyTag: 'pricing'
      },
      {
        id: 't-8',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '02:51',
        endTime: '03:19',
        startSeconds: 171,
        endSeconds: 199,
        text: "Whoa, seventy-four thousand is quite a steep jump from the initial figure I saw on your pricing page. We only budgeted fifty thousand for this tooling quadrant this fiscal year, so that might stall approval with our procurement team.",
        sentiment: 'negative',
        engagementScore: 68,
        keyTag: 'objection'
      },
      {
        id: 't-9',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '03:20',
        endTime: '03:45',
        startSeconds: 200,
        endSeconds: 225,
        text: "Well, we do have volume discounting if you commit to a two-year contract, or we can strip out the automated compliance audits to hit closer to $62,000.",
        sentiment: 'hesitant',
        engagementScore: 60,
        keyTag: 'pricing'
      },
      {
        id: 't-10',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '03:46',
        endTime: '04:14',
        startSeconds: 226,
        endSeconds: 254,
        text: "We can't strip compliance audits because the EMEA banking partners demand SOC2 Type II automated reports. I'm also worried about how long security review takes—usually 6 weeks with our InfoSec team.",
        sentiment: 'hesitant',
        engagementScore: 65,
        keyTag: 'objection'
      },
      {
        id: 't-11',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '04:15',
        endTime: '04:44',
        startSeconds: 255,
        endSeconds: 284,
        text: "Understood. For InfoSec, we maintain a pre-certified security packet and Trust Center that typically fast-tracks review to 7 business days. What if we schedule a joint 20-minute technical deep-dive with your Lead Architect and our Solutions Engineer this Friday?",
        sentiment: 'positive',
        engagementScore: 86,
        keyTag: 'closing'
      },
      {
        id: 't-12',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '04:45',
        endTime: '05:10',
        startSeconds: 285,
        endSeconds: 310,
        text: "That sounds reasonable. If your engineer can prove the Protobuf throughput without latency degradation, I can make the case to our VP of Finance for the budget delta. Send me the invite for Friday 2 PM.",
        sentiment: 'positive',
        engagementScore: 91,
        keyTag: 'closing'
      },
      {
        id: 't-13',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '05:11',
        endTime: '05:32',
        startSeconds: 311,
        endSeconds: 332,
        text: "Done. I'll send over the calendar invite along with the InfoSec documentation and a summary of the 240 engineering hours saved. Jordan, thank you for your candor today. Talk Friday!",
        sentiment: 'positive',
        engagementScore: 90,
        keyTag: 'closing'
      }
    ],
    sentimentTimeline: [
      {
        timestamp: '00:15',
        timeSeconds: 15,
        overallEngagement: 76,
        prospectEngagement: 72,
        repEngagement: 80,
        prospectSentiment: 20,
        keyMoment: {
          type: 'peak_interest',
          label: 'Rapport & Agenda Setting',
          description: 'Rep opened with a direct focus on prospect deadlines rather than feature pitching.',
          quote: "How are your Q4 migration deadlines looking right now?"
        }
      },
      {
        timestamp: '00:50',
        timeSeconds: 50,
        overallEngagement: 88,
        prospectEngagement: 86,
        repEngagement: 90,
        prospectSentiment: 55,
        keyMoment: {
          type: 'breakthrough',
          label: 'Pain Quantification (240 Hours/Wk)',
          description: 'Rep immediately multiplied 4 hours x 60 engineers to calculate financial impact.',
          quote: "Four hours a week across your 60-person org is almost 240 hours weekly burned on toil."
        }
      },
      {
        timestamp: '01:30',
        timeSeconds: 90,
        overallEngagement: 82,
        prospectEngagement: 74,
        repEngagement: 89,
        prospectSentiment: -15,
        keyMoment: {
          type: 'objection_raised',
          label: 'Sidecar & Agent Skepticism',
          description: 'Prospect vented frustration about past vendor integration failures.',
          quote: "Every vendor promises seamless migration, and then two weeks in we find out we need custom sidecars."
        }
      },
      {
        timestamp: '02:10',
        timeSeconds: 130,
        overallEngagement: 95,
        prospectEngagement: 96,
        repEngagement: 94,
        prospectSentiment: 88,
        keyMoment: {
          type: 'peak_interest',
          label: 'Technical Aha-Moment (eBPF & Protobuf)',
          description: 'Highlighting zero-instrumentation Protobuf ingest sparked immediate excitement.',
          quote: "Wait, zero code modifications even with our custom C++ protocol buffers? That would cut our timeline by 3 weeks."
        }
      },
      {
        timestamp: '03:05',
        timeSeconds: 185,
        overallEngagement: 64,
        prospectEngagement: 52,
        repEngagement: 76,
        prospectSentiment: -45,
        keyMoment: {
          type: 'price_concern',
          label: 'Price Shock ($74K vs $50K Budget)',
          description: 'Prospect pushed back abruptly on the unanchored $74,000 price tag.',
          quote: "Whoa, seventy-four thousand is quite a steep jump from the initial figure I saw on your pricing page."
        }
      },
      {
        timestamp: '03:35',
        timeSeconds: 215,
        overallEngagement: 58,
        prospectEngagement: 50,
        repEngagement: 66,
        prospectSentiment: -35,
        keyMoment: {
          type: 'cooling_off',
          label: 'Premature Discounting Reflex',
          description: 'Rep immediately offered discounts before exploring or defending value.',
          quote: "Well, we do have volume discounting if you commit to a two-year contract..."
        }
      },
      {
        timestamp: '04:30',
        timeSeconds: 270,
        overallEngagement: 84,
        prospectEngagement: 82,
        repEngagement: 87,
        prospectSentiment: 45,
        keyMoment: {
          type: 'breakthrough',
          label: 'Security Fast-Track & Re-engagement',
          description: 'Rep resolved the InfoSec anxiety with pre-certified Trust Center data.',
          quote: "For InfoSec, we maintain a pre-certified security packet that fast-tracks review to 7 business days."
        }
      },
      {
        timestamp: '05:20',
        timeSeconds: 320,
        overallEngagement: 91,
        prospectEngagement: 90,
        repEngagement: 92,
        prospectSentiment: 75,
        keyMoment: {
          type: 'peak_interest',
          label: 'Confirmed Technical Deep-Dive Meeting',
          description: 'Secured concrete next step with Lead Architect for Friday 2 PM.',
          quote: "Send me the invite for Friday 2 PM."
        }
      }
    ],
    coachingCard: {
      overallScore: 84,
      overallVerdict: 'High-Impact Discovery with Defensive Pricing Vulnerability',
      executiveSummary: 'Alex executed masterclass discovery in the opening 3 minutes, calculating the business cost of downtime (240 engineering hours) and matching the eBPF architecture to the prospect’s Protobuf bottleneck. However, Alex prematurely dropped price upon hearing initial budget pushback instead of tying the $74k investment back to the quantified cost of missing the November 15th bank deadline.',
      talkListenRatio: {
        repPercent: 44,
        prospectPercent: 56,
        status: 'optimal',
        feedback: 'Excellent conversational balance (44% Rep / 56% Prospect). Allowed the buyer ample space to express technical constraints and timeline urgency without unnecessary interruptions.'
      },
      keyMetrics: {
        questionsAsked: 6,
        objectionsHandled: 2,
        longestMonologueSeconds: 31,
        paceWordsPerMinute: 138
      },
      threeThingsDoneWell: [
        {
          id: 'win-1',
          title: 'Immediate Quantification of Technical Pain',
          timestamp: '00:42',
          timeSeconds: 42,
          quote: "Four hours a week across your 60-person engineering org is almost 240 hours weekly burned on toil. What is the business impact if that slips?",
          analysis: "Rather than passively nodding at the engineer's complaint, Alex instantly computed the cumulative org-wide cost (240 hrs/week) and linked it to the critical executive risk (slipping into Q1). This anchored the deal in strategic business value.",
          category: 'discovery'
        },
        {
          id: 'win-2',
          title: 'Validated Buyer Cynicism Before Pitching Architecture',
          timestamp: '01:26',
          timeSeconds: 86,
          quote: "That skepticism is 100% warranted, Jordan. Many legacy vendors use proprietary agents... In our architecture, we use standard eBPF zero-instrumentation proxies.",
          analysis: "Alex leaned directly into the prospect's past vendor trauma instead of being defensive. By validating the skepticism first, Jordan lowered his defensive guard, leading directly to the highest engagement spike of the entire call (+96% engagement on Protobuf support).",
          category: 'objection_handling'
        },
        {
          id: 'win-3',
          title: 'Concrete Technical Close With Multi-Stakeholder Buy-in',
          timestamp: '04:15',
          timeSeconds: 255,
          quote: "What if we schedule a joint 20-minute technical deep-dive with your Lead Architect and our Solutions Engineer this Friday?",
          analysis: "Alex navigated past the vague 'send me info' brush-off by proposing a specific 20-minute working session with the exact technical decision-maker required to validate the proof-of-concept, establishing clear mutual action plan momentum.",
          category: 'closing'
        }
      ],
      threeMissedOpportunities: [
        {
          id: 'opp-1',
          title: 'Premature Price Surrender Without Value Re-anchoring',
          timestamp: '03:20',
          timeSeconds: 200,
          quote: "Well, we do have volume discounting if you commit to a two-year contract, or we can strip out the automated compliance audits...",
          analysis: "When Jordan voiced surprise at $74K, Alex immediately offered discounts and feature stripping in the very next breath. This weakened pricing power and unintentionally suggested that compliance audits were optional—which Jordan immediately rejected.",
          suggestedScript: "I hear you, Jordan. $74k is a real investment. But keeping in mind that 240 engineering hours a week equates to roughly $35,000 in burned payroll every single month—not to mention the tier-1 bank SLA penalties—if this eliminates that risk before November 15th, where would the rest of the funding typically come from?",
          category: 'pricing'
        },
        {
          id: 'opp-2',
          title: 'Unqualified Pricing Delivery Before Securing Technical Consensus',
          timestamp: '02:19',
          timeSeconds: 139,
          quote: "Let me pull up our enterprise tier: it starts at $74,000 annually with 24/7 dedicated solutions engineering.",
          analysis: "Alex dropped a firm price point right after the first positive reaction without asking: 'Before we talk numbers, how is Acme structuring budget approval for the migration project?' Dropping price cold triggered an unnecessary defense reflex before technical evaluation.",
          suggestedScript: "I'm thrilled Protobuf matches what your team needs. Typically, investments for orgs your size range depending on data throughput and SLA requirements. Before we dive into exact line items, what does the internal approval path look like between you, the Lead Architect, and Finance?",
          category: 'discovery'
        },
        {
          id: 'opp-3',
          title: 'Missed Opportunity to Inquire About Competitor Evaluations',
          timestamp: '01:05',
          timeSeconds: 65,
          quote: "Every vendor promises seamless migration, and then two weeks in we find out we need custom sidecars...",
          analysis: "Jordan explicitly hinted at having evaluated other vendors ('every vendor promises...'). Alex skipped asking which specific vendors or tools Acme had already piloted, missing critical competitive intelligence regarding incumbents or alternatives in flight.",
          suggestedScript: "Jordan, that sounds like a very specific frustration from recent experience. Are you currently trialing or replacing another vendor who promised zero sidecars and failed to deliver?",
          category: 'objection_handling'
        }
      ],
      actionableDrill: {
        title: 'The 4-Step Objection Anchor Drill (Acknowledge -> Re-anchor -> Isolate -> Inquire)',
        description: 'Practice resisting the automatic impulse to offer a discount when a buyer flinches at price. Anchor back to the cost of inaction before touching commercial terms.',
        practicePrompt: 'Prospect: "Our budget ceiling is $50,000, and your quote is $74,000. You will need to come down significantly for this to move forward."'
      }
    }
  },
  {
    id: 'sample-call-2',
    callTitle: 'FinTech Demo: Data Loss Prevention & SOC2 Compliance',
    callDate: 'September 15, 2026',
    durationFormatted: '05:12',
    durationSeconds: 312,
    fileName: 'fintech_dlp_security_review.mp3',
    speakerNames: {
      'Speaker A': 'Marcus Vance (Senior Solutions Rep)',
      'Speaker B': 'Dr. Priya Patel (Chief Information Security Officer)'
    },
    transcript: [
      {
        id: 'c2-1',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:03',
        endTime: '00:22',
        startSeconds: 3,
        endSeconds: 22,
        text: "Hi Dr. Patel, thank you for joining. Today I want to walk you through our AI-native DLP scanner, how we mask PCI and PII data across your Kafka streams in real-time under 5 milliseconds latency.",
        sentiment: 'neutral',
        engagementScore: 70,
        keyTag: 'value_pitch'
      },
      {
        id: 'c2-2',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '00:23',
        endTime: '00:48',
        startSeconds: 23,
        endSeconds: 48,
        text: "Marcus, before you show any slides, let me be very direct. We process 140 million credit card transactions per day. If your scanner introduces even 12 milliseconds of p99 jitter, our fraud engine will drop packets. Can you run on-prem in an air-gapped VPC?",
        sentiment: 'hesitant',
        engagementScore: 88,
        keyTag: 'objection'
      },
      {
        id: 'c2-3',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:49',
        endTime: '01:15',
        startSeconds: 49,
        endSeconds: 75,
        text: "Yes, absolutely. We deploy as a compiled Rust binary inside your own AWS VPC or bare-metal Kubernetes cluster. Zero telemetry or unencrypted payload data ever leaves your security perimeter.",
        sentiment: 'positive',
        engagementScore: 92,
        keyTag: 'value_pitch'
      },
      {
        id: 'c2-4',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '01:16',
        endTime: '01:38',
        startSeconds: 76,
        endSeconds: 98,
        text: "That satisfies my first hurdle. What about zero-day tokenization? If an engineer accidentally dumps an authorization bearer token into Elasticsearch logs, does your pattern engine catch that deterministically?",
        sentiment: 'positive',
        engagementScore: 94,
        keyTag: 'discovery_question'
      },
      {
        id: 'c2-5',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '01:39',
        endTime: '02:30',
        startSeconds: 99,
        endSeconds: 150,
        text: "Yes, we have 450 predefined regular expressions, and we also use a local language model trained specifically on entropy analysis. It scans entropy variations in logs to detect hex strings, JWT signatures, and base64 hashes, and then replaces them with cryptographic HMAC hashes instantly. It also supports custom regex, YAML rules, and automated Git pull request scanning.",
        sentiment: 'positive',
        engagementScore: 81,
        keyTag: 'value_pitch'
      },
      {
        id: 'c2-6',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '02:31',
        endTime: '02:55',
        startSeconds: 151,
        endSeconds: 175,
        text: "Okay, that's thorough. Now, how does pricing work for high throughput? We got burned by a logging vendor last year whose bill 5x'd when our Black Friday volume surged.",
        sentiment: 'hesitant',
        engagementScore: 78,
        keyTag: 'pricing'
      },
      {
        id: 'c2-7',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '02:56',
        endTime: '03:25',
        startSeconds: 176,
        endSeconds: 205,
        text: "We hate throughput penalties too. We charge strictly per cluster node instance, not per gigabyte or event volume. So during Black Friday surges, your bill stays 100% predictable.",
        sentiment: 'positive',
        engagementScore: 95,
        keyTag: 'pricing'
      },
      {
        id: 'c2-8',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '03:26',
        endTime: '03:48',
        startSeconds: 206,
        endSeconds: 228,
        text: "That is music to my ears. Node-based predictability is what my CFO requires. Can we do a proof-of-value benchmark in our staging cluster next Wednesday?",
        sentiment: 'positive',
        engagementScore: 97,
        keyTag: 'closing'
      },
      {
        id: 'c2-9',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '03:49',
        endTime: '04:10',
        startSeconds: 229,
        endSeconds: 250,
        text: "Wednesday is locked. I will dispatch our Helm chart configurations and coordinate with your DevSecOps lead by Monday morning.",
        sentiment: 'positive',
        engagementScore: 94,
        keyTag: 'closing'
      }
    ],
    sentimentTimeline: [
      {
        timestamp: '00:20',
        timeSeconds: 20,
        overallEngagement: 72,
        prospectEngagement: 65,
        repEngagement: 80,
        prospectSentiment: 10,
        keyMoment: {
          type: 'peak_interest',
          label: 'Call Kickoff',
          description: 'Rep opened with technical DLP scanner intro.',
          quote: "Today I want to walk you through our AI-native DLP scanner..."
        }
      },
      {
        timestamp: '00:45',
        timeSeconds: 45,
        overallEngagement: 86,
        prospectEngagement: 88,
        repEngagement: 84,
        prospectSentiment: -20,
        keyMoment: {
          type: 'objection_raised',
          label: 'Hard Air-Gap Requirement',
          description: 'CISO demanded air-gapped VPC and low latency guarantees.',
          quote: "Can you run on-prem in an air-gapped VPC?"
        }
      },
      {
        timestamp: '01:30',
        timeSeconds: 90,
        overallEngagement: 92,
        prospectEngagement: 94,
        repEngagement: 90,
        prospectSentiment: 70,
        keyMoment: {
          type: 'breakthrough',
          label: 'Rust Binary In-VPC Architecture',
          description: 'Rep hit the technical nail on the head with compiled Rust zero-telemetry assurance.',
          quote: "We deploy as a compiled Rust binary inside your own AWS VPC."
        }
      },
      {
        timestamp: '02:20',
        timeSeconds: 140,
        overallEngagement: 78,
        prospectEngagement: 72,
        repEngagement: 84,
        prospectSentiment: 40,
        keyMoment: {
          type: 'cooling_off',
          label: '51-Second Monologue Feature Dump',
          description: 'Rep talked uninterrupted for over 50 seconds listing regex features.',
          quote: "We have 450 predefined regexes, and we also use a local language model..."
        }
      },
      {
        timestamp: '03:15',
        timeSeconds: 195,
        overallEngagement: 96,
        prospectEngagement: 98,
        repEngagement: 94,
        prospectSentiment: 90,
        keyMoment: {
          type: 'peak_interest',
          label: 'Node-Based Predictable Pricing Home Run',
          description: 'Relieved prospect trauma over Black Friday surge billing.',
          quote: "We charge strictly per cluster node instance, not per gigabyte."
        }
      },
      {
        timestamp: '04:00',
        timeSeconds: 240,
        overallEngagement: 95,
        prospectEngagement: 96,
        repEngagement: 94,
        prospectSentiment: 92,
        keyMoment: {
          type: 'breakthrough',
          label: 'Staging POV Scheduled',
          description: 'Confirmed staging benchmark for Wednesday.',
          quote: "Can we do a proof-of-value benchmark in our staging cluster next Wednesday?"
        }
      }
    ],
    coachingCard: {
      overallScore: 89,
      overallVerdict: 'High-Conviction Technical Alignment With Monologue Flaws',
      executiveSummary: 'Marcus performed remarkably well against a highly guarded CISO, nailing the critical security architecture questions regarding air-gapped VPC deployment and predictable node-based pricing. The only notable friction was a 51-second technical monologue where Marcus risked losing conversational engagement.',
      talkListenRatio: {
        repPercent: 58,
        prospectPercent: 42,
        status: 'rep_talking_too_much',
        feedback: 'Rep talk time edged toward 58%. While appropriate during technical architecture defense, the middle monologue was longer than recommended (51s vs ideal 25s ceiling).'
      },
      keyMetrics: {
        questionsAsked: 4,
        objectionsHandled: 2,
        longestMonologueSeconds: 51,
        paceWordsPerMinute: 146
      },
      threeThingsDoneWell: [
        {
          id: 'w2-1',
          title: 'Direct, Confident Architecture Validation',
          timestamp: '00:49',
          timeSeconds: 49,
          quote: "Yes, absolutely. We deploy as a compiled Rust binary inside your own AWS VPC or bare-metal Kubernetes cluster.",
          analysis: "Instead of hedging or speaking in vague marketing abstractions, Marcus immediately delivered the exact technical specifications (compiled Rust, VPC deployment, zero external telemetry) that an enterprise CISO needs to hear.",
          category: 'objection_handling'
        },
        {
          id: 'w2-2',
          title: 'Value-Centered Commercial Model Articulation',
          timestamp: '02:56',
          timeSeconds: 176,
          quote: "We charge strictly per cluster node instance, not per gigabyte or event volume. So during Black Friday surges, your bill stays 100% predictable.",
          analysis: "Marcus identified the buyer's past financial scar tissue regarding unpredictable cloud volume bills and directly highlighted his pricing model as the exact antidote.",
          category: 'pricing'
        },
        {
          id: 'w2-3',
          title: 'Frictionless Milestone Close Into Staging Proof-of-Value',
          timestamp: '03:49',
          timeSeconds: 229,
          quote: "Wednesday is locked. I will dispatch our Helm chart configurations and coordinate with your DevSecOps lead by Monday morning.",
          analysis: "Once the prospect showed readiness to test, Marcus locked in the specific date, committed to concrete deliverables (Helm charts), and set an upfront communication timeline.",
          category: 'closing'
        }
      ],
      threeMissedOpportunities: [
        {
          id: 'o2-1',
          title: '51-Second Feature-Dumping Monologue',
          timestamp: '01:39',
          timeSeconds: 99,
          quote: "Yes, we have 450 predefined regular expressions, and we also use a local language model trained specifically on entropy analysis...",
          analysis: "When asked about tokenization, Marcus spoke for 51 uninterrupted seconds detailing regexes, language models, hashes, and YAML rules. This overwhelmed the buyer with cognitive load rather than checking for understanding.",
          suggestedScript: "Yes, we catch bearer tokens and API keys via deterministic entropy analysis. Are you primarily seeing these leaks in your application logs, or during CI/CD code reviews?",
          category: 'pacing'
        },
        {
          id: 'o2-2',
          title: 'Omission of Compliance Impact on Business Growth',
          timestamp: '00:35',
          timeSeconds: 35,
          quote: "We process 140 million credit card transactions per day...",
          analysis: "Marcus failed to ask what audit or regulatory body is driving this urgency (e.g., PCI-DSS 4.0 enforcement deadline or an upcoming European fintech expansion). Linking to regulatory audits protects deal velocity.",
          suggestedScript: "With 140M transactions daily, that's massive scale. Are you upgrading DLP to satisfy PCI-DSS 4.0 audit requirements, or was there an internal incident that escalated this to your priority list?",
          category: 'discovery'
        },
        {
          id: 'o2-3',
          title: 'Failure to Inquire About Success Criteria for the POV',
          timestamp: '03:49',
          timeSeconds: 229,
          quote: "Wednesday is locked. I will dispatch our Helm chart configurations...",
          analysis: "Marcus agreed to the staging benchmark without mutually establishing what metrics define success (e.g. latency under 5ms, 99.9% detection accuracy). Unscoped POVs frequently stall after testing.",
          suggestedScript: "Fantastic. Let's make sure we have clear success gates: if the Wednesday benchmark achieves sub-5ms latency and catches 100% of test tokens, what is the next contractual step on your end?",
          category: 'closing'
        }
      ],
      actionableDrill: {
        title: 'The "Answer in 15 Seconds & Ping-Pong" Drill',
        description: 'When answering technical questions, deliver the direct answer within 15 seconds, followed immediately by an open-ended discovery check question to maintain two-way dialogue.',
        practicePrompt: 'Prospect: "Does your software integrate with Okta SCIM for automated identity offboarding?"'
      }
    }
  },
  {
    id: 'sample-call-3',
    callTitle: 'Outbound Cold Call: AI Sales Enablement for Mid-Market',
    callDate: 'September 14, 2026',
    durationFormatted: '03:50',
    durationSeconds: 230,
    fileName: 'cold_call_vp_sales_enablement.mp3',
    speakerNames: {
      'Speaker A': 'David Miller (Business Development Rep)',
      'Speaker B': 'Elena Rostova (Head of Commercial Sales)'
    },
    transcript: [
      {
        id: 'c3-1',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:02',
        endTime: '00:15',
        startSeconds: 2,
        endSeconds: 15,
        text: "Hi Elena, David here with VocalIQ. I know I'm interrupting your Monday morning pipeline review, do you have 30 seconds to tell me if this is relevant or hang up?",
        sentiment: 'neutral',
        engagementScore: 75,
        keyTag: 'rapport'
      },
      {
        id: 'c3-2',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '00:16',
        endTime: '00:26',
        startSeconds: 16,
        endSeconds: 26,
        text: "Haha, well points for honesty David. You have 30 seconds, what's on your mind?",
        sentiment: 'positive',
        engagementScore: 82,
        keyTag: 'rapport'
      },
      {
        id: 'c3-3',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '00:27',
        endTime: '00:52',
        startSeconds: 27,
        endSeconds: 52,
        text: "Most Sales VPs tell us their reps spend 6 hours a week entering CRM notes and another 4 hours prepping for 1-on-1 coaching that ends up being subjective gut-feel. We automatically ingest call audio, diarize speakers, and deliver instant 3-point coaching cards so your managers save 8 hours a week.",
        sentiment: 'positive',
        engagementScore: 86,
        keyTag: 'value_pitch'
      },
      {
        id: 'c3-4',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '00:53',
        endTime: '01:14',
        startSeconds: 53,
        endSeconds: 74,
        text: "Look, we already have Gong deployed across our 40 reps. Why would I rip and replace Gong when everyone is already used to it?",
        sentiment: 'hesitant',
        engagementScore: 80,
        keyTag: 'objection'
      },
      {
        id: 'c3-5',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '01:15',
        endTime: '01:38',
        startSeconds: 75,
        endSeconds: 98,
        text: "You shouldn't rip and replace Gong at all, Elena. Gong is great for call recording and revenue intelligence. Where our customers plug us in is lightweight AI coaching cards that automatically give reps specific practice drills rather than just raw transcripts. Are your managers actually reviewing all 40 reps' calls weekly?",
        sentiment: 'positive',
        engagementScore: 92,
        keyTag: 'objection_handling'
      },
      {
        id: 'c3-6',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '01:39',
        endTime: '02:04',
        startSeconds: 99,
        endSeconds: 124,
        text: "Honestly, no. Our frontline managers inspect maybe two calls a month per rep because they're buried in deal desk approvals. The reps get virtually zero ongoing objection practice.",
        sentiment: 'neutral',
        engagementScore: 90,
        keyTag: 'discovery_question'
      },
      {
        id: 'c3-7',
        speaker: 'Speaker A',
        speakerRole: 'Sales Rep',
        startTime: '02:05',
        endTime: '02:28',
        startSeconds: 125,
        endSeconds: 148,
        text: "That is the exact gap we fill. What if I send you a 90-second Loom recording showing how one of your managers can review an entire team's objection drills in 10 minutes? If you like it, we can chat for 10 minutes next week.",
        sentiment: 'positive',
        engagementScore: 94,
        keyTag: 'closing'
      },
      {
        id: 'c3-8',
        speaker: 'Speaker B',
        speakerRole: 'Prospect',
        startTime: '02:29',
        endTime: '02:44',
        startSeconds: 149,
        endSeconds: 164,
        text: "Fair enough David. Send the Loom to elena.rostova@cloudscale.io. If it genuinely saves manager time, I'll book a slot with you.",
        sentiment: 'positive',
        engagementScore: 95,
        keyTag: 'closing'
      }
    ],
    sentimentTimeline: [
      {
        timestamp: '00:10',
        timeSeconds: 10,
        overallEngagement: 78,
        prospectEngagement: 75,
        repEngagement: 80,
        prospectSentiment: 25,
        keyMoment: {
          type: 'peak_interest',
          label: 'Pattern-Interrupt Cold Open',
          description: 'Rep used permission-based upfront contract.',
          quote: "I know I'm interrupting your Monday morning review..."
        }
      },
      {
        timestamp: '00:45',
        timeSeconds: 45,
        overallEngagement: 85,
        prospectEngagement: 82,
        repEngagement: 88,
        prospectSentiment: 40,
        keyMoment: {
          type: 'peak_interest',
          label: 'Quantified Manager Burden',
          description: 'Highlighted 4 hours lost weekly to subjective coaching.',
          quote: "Most Sales VPs tell us their reps spend 6 hours on CRM notes..."
        }
      },
      {
        timestamp: '01:05',
        timeSeconds: 65,
        overallEngagement: 80,
        prospectEngagement: 72,
        repEngagement: 88,
        prospectSentiment: -30,
        keyMoment: {
          type: 'objection_raised',
          label: 'Gong Incumbent Defense',
          description: 'Prospect pushed back with established competitor deployment.',
          quote: "Look, we already have Gong deployed across our 40 reps."
        }
      },
      {
        timestamp: '01:30',
        timeSeconds: 90,
        overallEngagement: 92,
        prospectEngagement: 90,
        repEngagement: 94,
        prospectSentiment: 65,
        keyMoment: {
          type: 'breakthrough',
          label: 'Co-existence Positioning & Counter-Question',
          description: 'Reframed as companion tool rather than rip-and-replace.',
          quote: "You shouldn't rip and replace Gong at all... Are your managers actually reviewing all 40 reps' calls weekly?"
        }
      },
      {
        timestamp: '02:20',
        timeSeconds: 140,
        overallEngagement: 95,
        prospectEngagement: 96,
        repEngagement: 94,
        prospectSentiment: 85,
        keyMoment: {
          type: 'breakthrough',
          label: 'Low-Friction Loom Call-to-Action',
          description: 'Offered zero-commitment 90s video instead of demanding a 30m demo.',
          quote: "What if I send you a 90-second Loom recording showing how a manager reviews team drills in 10 minutes?"
        }
      }
    ],
    coachingCard: {
      overallScore: 92,
      overallVerdict: 'High-Impact Cold Call Execution with Ideal Low-Friction CTA',
      executiveSummary: 'David executed a textbook pattern-interrupt cold call. When met with the dreaded "We already have Gong" objection, David avoided an aggressive competitor teardown and instead positioned his solution as a high-velocity coaching layer on top of Gong, uncovering that managers only review two calls a month.',
      talkListenRatio: {
        repPercent: 52,
        prospectPercent: 48,
        status: 'optimal',
        feedback: 'Nearly balanced 52/48 ratio on an outbound cold call—a rare achievement indicating exceptional question prompting and conversational flow.'
      },
      keyMetrics: {
        questionsAsked: 3,
        objectionsHandled: 1,
        longestMonologueSeconds: 25,
        paceWordsPerMinute: 152
      },
      threeThingsDoneWell: [
        {
          id: 'w3-1',
          title: 'Permission-Based Pattern Interrupt Opener',
          timestamp: '00:02',
          timeSeconds: 2,
          quote: "I know I'm interrupting your Monday morning pipeline review, do you have 30 seconds to tell me if this is relevant or hang up?",
          analysis: "Disarming the prospect immediately by acknowledging the interruption and giving them permission to say no earned David an attentive 30-second window without initial hostility.",
          category: 'rapport'
        },
        {
          id: 'w3-2',
          title: 'Complementary "And" Positioning Against Incumbent',
          timestamp: '01:15',
          timeSeconds: 75,
          quote: "You shouldn't rip and replace Gong at all, Elena... Where our customers plug us in is lightweight AI coaching cards with specific practice drills.",
          analysis: "David smartly sidestepped a brutal replacement fight by validating the incumbent tool and narrowing the scope to the exact gap Gong leaves open (coaching practice vs passive recording).",
          category: 'objection_handling'
        },
        {
          id: 'w3-3',
          title: 'Low-Friction Asynchronous Call to Action',
          timestamp: '02:05',
          timeSeconds: 125,
          quote: "What if I send you a 90-second Loom recording showing how one of your managers can review an entire team's objection drills in 10 minutes?",
          analysis: "Rather than pushing aggressively for a 30-minute calendar block on a cold call, David proposed a micro-commitment (a 90-second video) that the VP was happy to accept.",
          category: 'closing'
        }
      ],
      threeMissedOpportunities: [
        {
          id: 'o3-1',
          title: 'Missed Quantification of Ineffective Coaching Cost',
          timestamp: '01:45',
          timeSeconds: 105,
          quote: "Our frontline managers inspect maybe two calls a month per rep...",
          analysis: "When Elena admitted managers only review two calls a month, David missed asking how that lack of coaching impacts ramp time for new hires or rep quota attainment.",
          suggestedScript: "Two calls a month is so common. With 40 reps getting minimal feedback, how is that impacting your ramp time for the new reps you're onboarding this quarter?",
          category: 'discovery'
        },
        {
          id: 'o3-2',
          title: 'Slightly Rapid Speech Cadence (152 WPM)',
          timestamp: '00:27',
          timeSeconds: 27,
          quote: "Most Sales VPs tell us their reps spend 6 hours a week entering CRM notes...",
          analysis: "David delivered his 25-second value pitch at 152 words per minute without pausing. Slowing down by 10-15% with a strategic pause after 'subjective gut-feel' would increase message retention.",
          suggestedScript: "Most Sales VPs tell us their reps spend 6 hours on CRM notes... [pause] ...and their managers only coach on subjective gut feel.",
          category: 'pacing'
        },
        {
          id: 'o3-3',
          title: 'No Direct Calendar Hold Offered as Alternative',
          timestamp: '02:29',
          timeSeconds: 149,
          quote: "Send the Loom to elena.rostova@cloudscale.io...",
          analysis: "While the Loom CTA was smart, David could have also offered a tentative pencil-in: 'I will send the video right now—would it hurt if I put a placeholder for Thursday at 10 AM in case you love it?'",
          suggestedScript: "I'll shoot the Loom over right now Elena. Mind if I place a tentative 10-minute placeholder for Thursday just so we don't play email tag if you want to dive deeper?",
          category: 'closing'
        }
      ],
      actionableDrill: {
        title: 'The Incumbent Jiu-Jitsu Reframe Drill',
        description: 'Practice validating the competitor within 3 seconds, then redirecting the conversation toward a complementary, high-leverage wedge feature.',
        practicePrompt: 'Prospect: "We already have Salesforce Einstein / Chorus / Outreach and we are locked into a multi-year deal."'
      }
    }
  }
];
