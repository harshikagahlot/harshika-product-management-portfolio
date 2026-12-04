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
  email: 'harshikagahlot01@gmail.com',
  github: 'https://github.com/harshikagahlot',
  productBlog: 'https://productandperspective.blogspot.com/',
  devCommunity: 'https://dev.to/harshika_gahlot_06a853c7e',
  // Paste your Google Drive resume link here once ready (e.g. 'https://drive.google.com/...')
  resumeUrl: '',
};

export const SPOTIFY_PROBLEM_STATEMENT =
  "Finding music that matches a specific mood isn't always easy when users don't know what to search for.";

export const SPOTIFY_SUPPORTING_TEXT =
  "This is an independent product study based on three exploratory interviews and my own exploration of Spotify, YouTube Music and Apple Music. I wanted to understand why finding music for a particular mood can sometimes feel difficult, especially when you don't have a specific song or artist in mind.";

export const SPOTIFY_HYPOTHESIS =
  'An optional AI music discovery assistant where listeners can describe what they want to hear in their own words, get song suggestions, and refine them through follow-up prompts.';

export const SPOTIFY_PRIMARY_METRIC =
  'Percentage of assistant sessions in which at least one recommended song is played.';

export interface SpotifyCardSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface SpotifyCardDetail {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  tone: 'pale' | 'light' | 'softPurple' | 'plum';
  sections: SpotifyCardSection[];
  notionNote: string;
  notionUrl?: string;
}

export const SPOTIFY_CASE_CARDS: SpotifyCardDetail[] = [
  {
    id: 'user-research',
    number: '01',
    title: 'What does music discovery look like for different listeners?',
    shortDescription:
      'I spoke to three people to understand their listening habits, how they discover music, and what they expect from the platforms they use.',
    tone: 'pale',
    sections: [
      {
        heading: 'What I wanted to understand',
        paragraphs: [
          "How do people find music when they have a particular mood in mind but don't know exactly what to search for?",
        ],
      },
      {
        heading: 'What I heard and noticed',
        bullets: [
          "One participant liked YouTube Music's visible mood categories, playlists and similar-vibe suggestions.",
          "Another participant was more concerned about Spotify's subscription cost and advertisements than music discovery.",
          "One participant noticed that Spotify's homepage often showed familiar playlists and usually went back to playlists they already knew.",
        ],
      },
      {
        heading: 'What I took away',
        paragraphs: [
          "I realised that music discovery doesn't mean the same thing to everyone. Mood-based discovery seemed interesting to some listeners, but it wasn't everyone's main concern.",
        ],
      },
      {
        heading: 'A limitation I want to be clear about',
        paragraphs: [
          'Three interviews are not enough to say that this is a problem for all Spotify users. These conversations helped me explore the idea, not prove it.',
        ],
      },
    ],
    notionNote: 'Detailed interview notes live on the dedicated Notion page (Notion URL pending upload).',
  },
  {
    id: 'understanding-problem',
    number: '02',
    title: 'From observations to a problem worth exploring',
    shortDescription:
      'It started with something I experienced myself: knowing what kind of music I wanted, but not knowing how to search for it.',
    tone: 'pale',
    sections: [
      {
        heading: 'Where the idea came from',
        bullets: [
          'Sometimes I know the mood or feeling I want from music, but I struggle to turn that feeling into a search query.',
          'When I spoke to my sister about it, I found that she could relate to the experience too.',
          "I also came across YouTube Music's AI discovery feature, which made me curious about whether this kind of interaction could help.",
        ],
      },
      {
        heading: 'The problem I wanted to explore',
        paragraphs: [
          '"Finding music that matches a specific mood isn\'t always easy when users don\'t know what to search for."',
        ],
      },
      {
        heading: 'Questions that came to my mind',
        bullets: [
          'What if people could simply describe the kind of music they have in mind?',
          'Could they explain a combination of moods instead of selecting one fixed category?',
          'Could AI make this part of music discovery easier?',
        ],
      },
      {
        heading: "What I haven't established yet",
        paragraphs: [
          'My own experience and informal conversations gave me a starting point. I still need more research to understand how common this problem is and how much it affects listeners.',
        ],
      },
    ],
    notionNote: 'Dedicated Notion page for full problem exploration notes (Notion URL pending upload).',
  },
  {
    id: 'competitive-investigation',
    number: '03',
    title: 'What do other music platforms do differently?',
    shortDescription:
      'I looked at Spotify, YouTube Music and Apple Music to see how they approach music discovery. I also tried some of their features myself.',
    tone: 'light',
    sections: [
      {
        heading: 'Spotify',
        bullets: [
          'I noticed that similar playlists often appeared on my homepage.',
          'Personally, I found myself using Search and Library more often.',
        ],
      },
      {
        heading: 'YouTube Music',
        bullets: [
          'I explored its mood categories, playlists and similar-vibe suggestions.',
          'I tried its AI music prompt feature more than once.',
          'I found that it could understand the mood I described and suggest songs that matched it.',
          "But there was something I didn't expect: many of the suggested songs were already familiar to me or songs I had heard before.",
          'Its follow-up suggestions also gave me ways to explore related moods, genres and artists.',
        ],
      },
      {
        heading: 'Apple Music',
        bullets: [
          'I tried searching for relaxing music and explored peaceful music, beats and spa stations.',
          "The initial results weren't quite what I had in mind.",
        ],
      },
      {
        heading: 'What I started thinking about',
        paragraphs: [
          'I realised that matching the mood is only one part of music discovery. The recommendations also need to give listeners something they actually want to discover.',
          'The YouTube Music experiment made me think about the difference between getting the mood right and helping someone find something new.',
        ],
      },
    ],
    notionNote: 'Detailed prompts, screenshots and experiment notes live in the existing Notion page (Notion URL pending upload).',
  },
  {
    id: 'opportunity-definition',
    number: '04',
    title: 'Helping listeners find the words for the music they want',
    shortDescription:
      'I wanted to explore whether people could describe the music they imagined instead of having to know what to type into a traditional search bar.',
    tone: 'softPurple',
    sections: [
      {
        heading: 'The main opportunity I saw',
        bullets: [
          'Let listeners describe the mood, energy and feeling they want in everyday language.',
          'Make it easier to search without knowing a song name, artist or genre.',
          'Give people a useful starting point even when their musical intention is difficult to put into words.',
        ],
      },
      {
        heading: 'Something else I noticed',
        paragraphs: [
          'There could also be an opportunity to help listeners explore beyond songs and playlists they already know.',
        ],
      },
      {
        heading: 'What I decided to focus on',
        paragraphs: [
          'I wanted to focus on helping people describe what they want to hear and get relevant recommendations. Discovering unfamiliar songs would be an additional benefit, rather than the main problem I was trying to solve.',
        ],
      },
      {
        heading: 'Questions I still have',
        bullets: [
          'Would people actually find this easier than regular search?',
          'Would the suggestions feel personal and relevant?',
          "Would this add enough value beyond Spotify's existing discovery features?",
        ],
      },
    ],
    notionNote: 'Dedicated Notion page for opportunity exploration notes (Notion URL pending upload).',
  },
  {
    id: 'solution-thinking',
    number: '05',
    title: 'Why I chose a conversational AI experience',
    shortDescription:
      'I wanted people to describe the music they had in mind in their own words, rather than selecting from fixed mood categories.',
    tone: 'softPurple',
    sections: [
      {
        heading: 'Why I leaned towards a conversational experience',
        paragraphs: [
          'I think music preferences can be a combination of different things. Someone might want something calm, a little romantic, but still with a beat. Choosing just one mood might not capture what they mean.',
        ],
      },
      {
        heading: 'What I imagined',
        bullets: [
          'A place to describe the music in natural language.',
          'Song recommendations based on that description.',
          'Short explanations of why a song might fit.',
          'Follow-up suggestions to change or refine the results.',
        ],
      },
      {
        heading: 'The direction I chose',
        paragraphs: [
          'I chose conversational AI because it seemed like a flexible way for people to express combinations of musical preferences and refine them through follow-up prompts.',
        ],
      },
      {
        heading: 'Something I would like to explore further',
        paragraphs: [
          "I went directly towards the AI idea because of the flexibility I wanted. I haven't properly compared it with simpler alternatives such as combined mood tags or filters. I would like to investigate that before assuming AI is the best approach.",
        ],
      },
    ],
    notionNote: 'Dedicated Notion page for solution thinking notes (Notion URL pending upload).',
  },
  {
    id: 'prototype-evaluation',
    number: '06',
    title: 'From concept to an experience worth testing',
    shortDescription:
      'The next step is to turn the idea into a small interactive experience and see how people respond to it.',
    tone: 'plum',
    sections: [
      {
        heading: 'What I want to build',
        bullets: [
          'A conversational music discovery feature within a Spotify-inspired experience.',
          'A prompt where listeners can describe the music they want.',
          'Song suggestions with short explanations.',
          'Follow-up prompts to refine the recommendations.',
        ],
      },
      {
        heading: 'What I want to find out',
        bullets: [
          'Does the experience understand what someone is trying to describe?',
          'Does the listener find at least one song they actually want to play?',
          'Can they easily refine the recommendations?',
          'Does this feel easier than searching in the usual way?',
        ],
      },
      {
        heading: 'How I would measure it',
        paragraphs: [
          'My proposed primary metric is the percentage of assistant sessions in which at least one recommended song is played.',
          'I would also look at saves, refinements and user feedback. Over time, I would want to understand whether people return to use the feature.',
        ],
      },
      {
        heading: "Things I don't want to overlook",
        bullets: [
          'The AI might understand the words but miss the feeling.',
          'Recommendations might match the mood but still be too familiar.',
          'Response time, AI costs and inconsistent results could affect the experience.',
        ],
      },
    ],
    notionNote: 'Planned work — prototype not yet built or tested. Dedicated Notion page (Notion URL pending upload).',
  },
];

export type CuriosityCategory = 'Exploration' | 'Build' | 'Writing';

export interface CuriosityItem {
  id: string;
  category: CuriosityCategory;
  filterCategories: CuriosityCategory[];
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
    filterCategories: ['Build'],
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
    id: 'product-perspective',
    category: 'Exploration',
    filterCategories: ['Exploration', 'Writing'],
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
    filterCategories: ['Writing'],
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
  {
    id: 'susword',
    category: 'Build',
    filterCategories: ['Build'],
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
    id: 'habitmetric',
    category: 'Build',
    filterCategories: ['Build'],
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
];
