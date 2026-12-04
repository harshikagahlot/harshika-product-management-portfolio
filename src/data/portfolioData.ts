export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'curiosity', label: 'Curiosity in Practice' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const EXTERNAL_LINKS = {
  github: 'https://github.com/harshikagahlot',
  productBlog: 'https://productandperspective.blogspot.com/',
  devCommunity: 'https://dev.to/harshika_gahlot_06a853c7e',
};

export const SPOTIFY_PROBLEM_STATEMENT =
  'Spotify users seeking music that matches their current mood may struggle to discover unfamiliar, relevant songs because recommendations can feel repetitive or fail to match their expectations.';

export interface SpotifyCardDetail {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  tone: 'pale' | 'light' | 'softPurple' | 'plum';
  question: string;
  evidence: string;
  learned: string;
  decision: string;
  rationale: string;
  alternativesAndLimits: string;
  journeySteps?: { step: string; detail: string }[];
  honestyNote?: string;
}

export const SPOTIFY_CASE_CARDS: SpotifyCardDetail[] = [
  {
    id: 'user-research',
    number: '01',
    title: 'User Research',
    shortDescription: 'Three exploratory interviews, listening habits, and observed friction.',
    tone: 'pale',
    question:
      'How do listeners look for music when they want unfamiliar tracks that fit a specific current mood?',
    evidence:
      'Conducted three exploratory user interviews focused on real listening habits, playlist/radio browsing, and how participants react when recommendations miss the mark.',
    learned:
      'Participants described turning to music around situational moods or activities, and noted frustration when algorithmic mixes felt repetitive or mismatched their expectations.',
    decision:
      'Treated the three interviews strictly as directional qualitative evidence to frame hypotheses rather than claiming universal user behaviour.',
    rationale:
      'Three conversations can reveal real friction worth probing, but cannot validate market prevalence or statistical patterns.',
    alternativesAndLimits:
      'Granular verbatim interview transcripts and session logs are not included here; specific quotes can be added from raw notes without fabricating them.',
    honestyNote:
      'Exploratory sample: 3 user interviews only—presented honestly as early qualitative inquiry, not proof of a universal Spotify problem.',
  },
  {
    id: 'understanding-problem',
    number: '02',
    title: 'Understanding the Problem',
    shortDescription: 'Patterns, product context, and defining the core discovery gap.',
    tone: 'pale',
    question:
      'Where exactly does mood-led discovery break down in an already vast music catalog?',
    evidence:
      'Examined existing Spotify discovery surfaces (personalised mixes, editorial mood playlists, radio, autoplay) alongside the three interview observations.',
    learned:
      'The breakdown happens at intent translation and unfamiliarity risk: listeners know how they feel, yet preset genre/mood labels leave them guessing whether an unfamiliar queue fits.',
    decision:
      'Scoped the working problem statement narrowly around mood-matched, unfamiliar discovery rather than claiming Spotify recommendations fail broadly.',
    rationale:
      'A focused problem statement keeps solution thinking accountable to a specific moment instead of drifting into vague personalisation goals.',
    alternativesAndLimits:
      'Considered framing the problem around general playlist fatigue, but narrowed it to unfamiliar mood discovery where repetition hurts exploration most.',
  },
  {
    id: 'user-insights',
    number: '03',
    title: 'User Insights',
    shortDescription: 'What emerged from observations and what surprised me.',
    tone: 'light',
    question:
      'Why do listeners abandon unfamiliar recommendations and return to familiar playlists?',
    evidence:
      'Synthesised observations across listening context, exploration effort, and expectation mismatch from the exploratory interviews.',
    learned:
      'What stood out was the fallback loop: when an unfamiliar queue misses early, listeners revert to known comfort playlists rather than spending effort hunting through more playlists.',
    decision:
      'Separated observed behaviour from inferred insights and untested assumptions so downstream ideas stayed transparent.',
    rationale:
      'Conflating an early interpretation with a proven fact leads to over-confident product bets.',
    alternativesAndLimits:
      'Participants differed in how much effort they tolerate when browsing; broader survey or behavioural telemetry would be needed to quantify this split.',
  },
  {
    id: 'opportunity-areas',
    number: '04',
    title: 'Opportunity Areas',
    shortDescription: 'Where the discovery experience could improve across the journey.',
    tone: 'light',
    question:
      'Which parts of the discovery journey offer the highest leverage to reduce mismatch and repetition?',
    evidence:
      'Reviewed Spotify alongside YouTube Music and Apple Music discovery flows to spot what existing tools handle well versus where friction remains.',
    learned:
      'Existing platforms excel at one-tap mixes and curated playlists, yet none make it effortless to express a nuanced mood in plain words and steer unfamiliar suggestions mid-session.',
    decision:
      'Prioritised three connected opportunity levers: low-friction mood expression, transparent track-fit context, and iterative refinement.',
    rationale:
      'Addressing intent capture without explanation or steering would still leave listeners guessing why an unfamiliar track was chosen.',
    alternativesAndLimits:
      'Detailed competitive benchmark screenshots and side-by-side feature tables can be attached as the comparative audit is expanded.',
  },
  {
    id: 'solution-exploration',
    number: '05',
    title: 'Solution Exploration',
    shortDescription: 'Proposed AI music discovery assistant concept and user journey.',
    tone: 'softPurple',
    question:
      'How might an optional conversational layer help listeners discover unfamiliar songs that match their mood?',
    evidence:
      'Mapped the three opportunity levers into a proposed AI music discovery assistant concept—explicitly framed as a product hypothesis.',
    learned:
      'Natural-language mood input only builds trust when paired with concise "why this fits" rationale and immediate play, save, and refinement controls.',
    decision:
      'Designed the proposed experience around a three-step loop: describe mood/energy -> review unfamiliar tracks with brief rationale -> play, save, or steer direction.',
    rationale:
      'Keeping the assistant lightweight and playback-first avoids turning a music app into a distracting chatbot.',
    alternativesAndLimits:
      'Weighed static multi-tag mood filters against free-text prompts; starter prompt chips were included to prevent blank-page typing friction.',
    journeySteps: [
      { step: '01. Describe mood', detail: 'Plain-language prompt or quick starter mood chip' },
      { step: '02. Understand fit', detail: 'Unfamiliar recommendations with brief rationale' },
      { step: '03. Play, save, refine', detail: 'Listen immediately or adjust direction mid-session' },
    ],
    honestyNote:
      'Concept status: Proposed solution hypothesis—not a launched or validated Spotify feature.',
  },
  {
    id: 'mvp-prioritisation',
    number: '06',
    title: 'MVP and Prioritisation',
    shortDescription: 'What belongs in version one, what waits, and the trade-offs.',
    tone: 'softPurple',
    question:
      'What is the smallest first version capable of testing whether listeners actually find the assistant useful?',
    evidence:
      'Evaluated candidate capabilities against user value, implementation complexity, and time-to-signal.',
    learned:
      'Many extra ideas (persistent AI personas, social mood rooms, granular BPM sliders) add complexity without testing the core intent-and-trust hypothesis.',
    decision:
      'Included mood input (with quick starters), unfamiliar-track recommendations with short fit notes, and play/save/refine actions in v1; postponed long-term memory and social sharing.',
    rationale:
      'Shipping a tight single-session loop isolates whether mood prompting + explanations drive real listening before investing in deeper personalisation.',
    alternativesAndLimits:
      'Trade-off: Deferring cross-session memory limits early continuity for returning users, in exchange for faster validation and simpler UI.',
  },
  {
    id: 'success-metrics',
    number: '07',
    title: 'Success Metrics',
    shortDescription: 'Primary metric, supporting signals, and feedback-driven iteration.',
    tone: 'plum',
    question:
      'How would I evaluate whether the proposed AI assistant actually delivers useful music discovery?',
    evidence:
      'Defined an evaluation framework linking session-level listener behaviour to product utility and friction guardrails.',
    learned:
      'Prompting alone can look busy without creating value; meaningful evaluation must track whether users actually play and keep what was suggested.',
    decision:
      'Selected a primary success metric: the percentage of assistant sessions in which at least one recommended song is played—paired with saves, return usage, and skip/time-to-play guardrails.',
    rationale:
      'Playing at least one recommended track directly captures relevance and willingness to give unfamiliar music a real listen.',
    alternativesAndLimits:
      'Proposed evaluation criteria only—no simulated percentages or observed business outcomes are claimed. Qualitative follow-up feedback would pair with metrics to refine prompt helpers.',
    honestyNote:
      'Evaluation note: Metrics reflect proposed experiment criteria, not measured Spotify performance.',
  },
  {
    id: 'tradeoffs-reflection',
    number: '08',
    title: 'Trade-offs and Reflection',
    shortDescription: 'Limitations, AI costs, privacy, and what I would investigate next.',
    tone: 'plum',
    question:
      'Where could an AI discovery assistant fail, become costly, or undermine listener trust?',
    evidence:
      'Reviewed AI inference feasibility, recommendation relevance risks, privacy expectations, and limitations of the three-interview sample.',
    learned:
      'LLMs add latency and per-query compute cost, while inaccurate "why this fits" explanations erode trust faster than a standard silent recommendation.',
    decision:
      'Recommended pairing lightweight intent parsing with existing audio-embedding retrieval, giving clear user control over mood prompt history, and validating demand with a broader listener sample.',
    rationale:
      'A human-centred music experience depends on fast playback, honest relevance, and minimal cognitive effort—not showcasing AI for its own sake.',
    alternativesAndLimits:
      'Next steps if taken forward: test low-fidelity prototype prompts with a larger, diverse listener cohort to challenge initial assumptions before engineering build-out.',
  },
];

export interface CuriosityItem {
  id: string;
  category: 'Exploration' | 'Build' | 'Writing';
  title: string;
  subtitle: string;
  summary: string;
  details?: {
    whatItDoes: string;
    whatILearned: string;
    considerations: string[];
  };
  links: { label: string; url: string }[];
}

export const CURIOSITY_ITEMS: CuriosityItem[] = [
  {
    id: 'lead-gen',
    category: 'Build',
    title: 'AI Lead Generation & Outreach Automation Platform',
    subtitle: 'Google Apps Script · Google Sheets · Places API · Gmail API',
    summary:
      'Discovers local prospects by industry and location, extracts public website contact info, qualifies leads with AI, and creates Gmail drafts for human review.',
    details: {
      whatItDoes:
        'Automates lead discovery via the Google Places API, parses target websites for publicly available contact information inside Google Sheets, and uses AI for qualification and outreach draft generation.',
      whatILearned:
        'Learned where human judgement must stay in the loop: enforcing manual draft review before sending, duplicate-draft checks, email validation, and resumable batch execution within Apps Script limits.',
      considerations: [
        'Human review gate in Gmail rather than blind auto-sending.',
        'Resumable batch processing to stay reliable across API and runtime quotas.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/ai-lead-generation-outreach-platform' },
      { label: 'Demo', url: 'https://youtu.be/Qqnz0f8JtKs' },
    ],
  },
  {
    id: 'habitmetric',
    category: 'Build',
    title: 'HabitMetric',
    subtitle: 'Web Application · GitHub Pages',
    summary:
      'A clean habit-tracking project focused on straightforward daily check-ins and legible routine consistency without clutter.',
    details: {
      whatItDoes:
        'Provides a lightweight browser-based habit tracker focused on low-friction daily logging and clear visibility over routine consistency.',
      whatILearned:
        'Practised scoping down to the essential daily check-in flow—keeping progress immediately readable without heavy onboarding or distracting gamification.',
      considerations: [
        'Zero-friction static deployment with direct browser access.',
        'Focused interface prioritising daily clarity over feature bloat.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/HabitMetric' },
      { label: 'Live Site', url: 'https://harshikagahlot.github.io/HabitMetric/' },
    ],
  },
  {
    id: 'susword',
    category: 'Build',
    title: 'SusWord',
    subtitle: 'React · TypeScript · Socket.IO · Node.js (3–8 Players)',
    summary:
      'A real-time multiplayer word game supporting 3 to 8 players across synchronised game rooms.',
    details: {
      whatItDoes:
        'Lets 3–8 participants join shared multiplayer word-game rooms in real time with synchronised rounds and turn state.',
      whatILearned:
        'Explored server-authoritative WebSocket room state across 3–8 concurrent players, edge-case handling on disconnects, and fast room-entry UX.',
      considerations: [
        'Socket.IO room synchronisation keeping all 3–8 clients consistent.',
        'Low-friction room join flow designed for quick group sessions.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/SusWord' },
      { label: 'Live Game', url: 'https://sus-word.vercel.app/' },
    ],
  },
  {
    id: 'product-perspective',
    category: 'Exploration',
    title: 'Product & Perspective — Teardowns & Analyses',
    subtitle: 'Spotify · Airbnb · boAt / Boult / Noise',
    summary:
      'Independent product teardowns examining marketplace trust, freemium unit economics, consumer audio positioning, and strategic trade-offs.',
    details: {
      whatItDoes:
        'My product blog exploring how companies balance customer value, competitive positioning, monetisation, and operational trade-offs—covering products including Spotify, Airbnb, boAt, Boult, and Noise.',
      whatILearned:
        'Writing structured teardowns trains me to look past surface UI and trace how business models and distribution channels constrain product choices.',
      considerations: [
        'Published on Product & Perspective (individual post links can be added as indexed).',
      ],
    },
    links: [
      { label: 'Product Blog', url: 'https://productandperspective.blogspot.com/' },
    ],
  },
  {
    id: 'dev-community',
    category: 'Writing',
    title: 'DEV Community — Technical & Build Writing',
    subtitle: 'Learning and writing in public',
    summary:
      'Technical notes and build reflections documenting API workflows, architecture decisions, and implementation lessons.',
    details: {
      whatItDoes:
        'Shares practical engineering and build notes from developing automation pipelines and full-stack web projects.',
      whatILearned:
        'Documenting technical trade-offs publicly sharpens how I communicate constraints and decisions with both engineers and non-technical stakeholders.',
      considerations: [
        'Profile live on DEV Community (direct article links can be added as indexed).',
      ],
    },
    links: [
      { label: 'DEV Profile', url: 'https://dev.to/harshika_gahlot_06a853c7e' },
    ],
  },
];
