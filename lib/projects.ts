export type Visual = 'pjm' | 'photo' | 'regulation' | 'firewall' | 'mvp'

export interface Section {
  heading: string
  body: string[]
}

export interface Fact {
  value: string
  label: string
}

export interface Project {
  slug: string
  title: string
  /** One sentence for cards and search results. */
  summary: string
  context: string
  visual: Visual
  facts: Fact[]
  /** Where the facts come from, shown beside them. */
  source: string
  sections: Section[]
  limits: string[]
  tech: string[]
  repo?: string
  report?: string
}

export const projects: Project[] = [
  {
    slug: 'pjm-peak-predictor',
    title: 'Predicting the grid’s five peak hours',
    summary:
      'A daily forecast that warns when PJM, the largest US grid operator, is about to hit one of the five summer peaks that set next year’s capacity charges.',
    context: 'Energy forecasting, 2026',
    visual: 'pjm',
    facts: [
      { value: '70 of 70', label: 'peak days caught in backtests' },
      { value: '13.2', label: 'alerts per summer on average' },
      { value: '14', label: 'summers tested, 2012 to 2025' },
    ],
    source: 'Backtest over 1,184 summer business days, refitting on past data only.',
    sections: [
      {
        heading: 'The problem',
        body: [
          'Large electricity users in PJM pay capacity charges based on what they draw during the grid’s five highest-load hours of the summer. Cut usage in those hours and next year’s bill falls.',
          'The catch is that nobody knows which days count until the summer is over. Missing a peak costs far more than a false alarm, so the system has to catch every one without alerting so often that people stop listening.',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'Each morning a scheduled pipeline pulls PJM’s load forecast and simulates 1,000 ways the day could unfold, using the pattern of past forecast errors. The method follows published work by Carmona, Yang and Zeng.',
          'It then measures how often today lands in the season’s top five. That probability becomes a color-coded alert with a likely peak hour, delivered through a private dashboard.',
        ],
      },
      {
        heading: 'Choosing when to alert',
        body: [
          'I tested 60 alert rules. The deciding setting is a floor: how high today’s load must rank against past summers before an alert is allowed. The 85th percentile was the strictest floor that still caught every peak. At the 90th, two slipped through.',
        ],
      },
    ],
    limits: [
      'The alert rule was picked using the same 14 summers shown here, so future summers may be less kind than the backtest.',
      'The data covers business days only, which is how PJM’s peaks are defined.',
      'The code and live dashboard are private.',
    ],
    tech: ['Python', 'Pandas', 'Monte Carlo simulation', 'Streamlit', 'GitHub Actions'],
  },
  {
    slug: 'autograph-authentication',
    title: 'Checking whether an autograph is real',
    summary:
      'A computer vision pipeline for Metabilia that finds signatures on sports memorabilia and compares them with verified examples.',
    context: 'ML engineer, Metabilia, summer 2025',
    visual: 'photo',
    facts: [
      { value: '12s to under 3s', label: 'time to process a signature' },
      { value: '10,000+', label: 'items processed each month' },
      { value: '50,000+', label: 'API requests supported each month' },
    ],
    source: 'Figures from my work with Metabilia through the BrownSPARK program.',
    sections: [
      {
        heading: 'The problem',
        body: [
          'A signed jersey is only worth something if the signature is genuine. Checking each one takes time, and Metabilia handles thousands of items a month.',
        ],
      },
      {
        heading: 'What I built',
        body: [
          'YOLOv8 and OpenCV locate the signature on a photo of the item. An embedding model then turns it into a numeric fingerprint that can be compared with verified reference signatures.',
          'I also built the services around the model: secure REST APIs for internal teams and partners, backed by PostgreSQL, MongoDB and Redis.',
        ],
      },
      {
        heading: 'What changed',
        body: [
          'Processing a signature dropped from 12 seconds to under 3, and new clients could be brought on about 20% faster through the API.',
        ],
      },
    ],
    limits: ['The code belongs to the company, so there is no public repository.'],
    tech: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    slug: 'regulation-prices',
    title: 'What moves the price of keeping the grid stable',
    summary:
      'A study of 13 years of PJM prices showing that a 2025 market redesign weakened the link between regulation and energy prices.',
    context: 'Market research, 2026',
    visual: 'regulation',
    facts: [
      { value: '0.89 to 0.32', label: 'drop in R² after the redesign' },
      { value: '115,000+', label: 'hourly observations' },
      { value: '3', label: 'market regimes compared' },
    ],
    source: 'June 2013 to July 2026, PJM-RTO aggregate node.',
    sections: [
      {
        heading: 'The question',
        body: [
          'Batteries can earn money two ways: by helping balance the grid second to second, or by buying energy low and selling it high. How different those revenue streams really are depends on how closely their prices move together.',
        ],
      },
      {
        heading: 'What I found',
        body: [
          'Regulation prices follow real-time energy prices, not day-ahead ones, and they move in the same hour. That makes the link useful for explanation but not for forecasting.',
          'After PJM redesigned the market in October 2025, energy prices explained far less of the movement: R² fell from 0.89 to 0.32.',
        ],
      },
      {
        heading: 'Avoiding a misleading answer',
        body: [
          'A few extreme hours push the raw correlation as high as 0.94. I removed daily and weekly patterns, used rank correlation and computed confidence intervals with a block bootstrap. The typical relationship is closer to 0.5 to 0.7.',
        ],
      },
    ],
    limits: [
      'This is an observational study. The timing fits the redesign, but it does not prove the redesign caused the change.',
      'The newest regime has under a year of data.',
    ],
    tech: ['Python', 'Pandas', 'Statsmodels', 'Bootstrap inference', 'PJM Data Miner API'],
    repo: 'https://github.com/ndabo/RMCCP-correlation-with-prediction-Market',
    report:
      'https://github.com/ndabo/RMCCP-correlation-with-prediction-Market/blob/main/docs/RMCCP_Correlation_Study.pdf',
  },
  {
    slug: 'inference-firewall',
    title: 'A firewall for language models',
    summary:
      'A proxy that checks prompts for personal data and unsafe content before they reach an AI model.',
    context: 'Security project, 2025',
    visual: 'firewall',
    facts: [
      { value: '2', label: 'filter layers, one local and one semantic' },
      { value: '22', label: 'automated tests' },
      { value: '10 per minute', label: 'default request limit per IP' },
    ],
    source: 'Read from the public repository.',
    sections: [
      {
        heading: 'The problem',
        body: [
          'Applications often pass whatever a user types straight to a model. That can leak personal data to a third party or let an unsafe request through.',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'The cheap check runs first. spaCy and pattern matching look for names, emails, card numbers and Social Security numbers without leaving the server.',
          'Prompts that pass go to LlamaGuard, which judges meaning instead of keywords. Anything flagged gets a 403 with a reason, and every decision is logged.',
        ],
      },
      {
        heading: 'The trade-off I chose',
        body: [
          'If LlamaGuard is down, requests go through. That keeps the application available, but it is the wrong default for a high-risk system, where I would block instead.',
        ],
      },
    ],
    limits: [
      'Any person’s name is blocked, so harmless questions about public figures are caught too.',
      'Rate limits live in memory. Running several servers would need a shared store such as Redis.',
    ],
    tech: ['Python', 'FastAPI', 'spaCy', 'LlamaGuard', 'HTTPX', 'pytest'],
    repo: 'https://github.com/ndabo/min-firewall',
  },
  {
    slug: 'nba-mvp-voting',
    title: 'What NBA MVP voters actually reward',
    summary:
      'Models of MVP vote share from 1980 to 2022, showing that scoring counts for more when it comes with winning.',
    context: 'Sports analytics',
    visual: 'mvp',
    facts: [
      { value: '0.79', label: 'R² for the best model' },
      { value: '1980 to 2022', label: 'seasons covered' },
      { value: '3', label: 'models compared' },
    ],
    source: 'Scored on a held-out 20% of player seasons.',
    sections: [
      {
        heading: 'The question',
        body: [
          'MVP voting mixes statistics with story. I wanted to know how much of it the numbers explain, and whether voters’ priorities have changed.',
        ],
      },
      {
        heading: 'The approach',
        body: [
          'Scoring 25 points a game meant something different in 1988 than in 2022, so I measured each player against the rest of the league that season. I then compared ridge regression, random forest and XGBoost on predicted vote share.',
        ],
      },
      {
        heading: 'What I found',
        body: [
          'The linear model explained 31% of the variation and XGBoost explained 79%. That gap suggests voters reward combinations, such as high scoring on a winning team.',
          'Scoring mattered most in every era, while shooting efficiency gained weight in recent seasons.',
        ],
      },
    ],
    limits: [
      'The model predicts vote share. It does not name a winner.',
      'The held-out set was drawn at random across seasons, which is easier than predicting a future season.',
    ],
    tech: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'Seaborn'],
    repo: 'https://github.com/ndabo/nba-mvp-prediction',
  },
]

export interface SmallProject {
  title: string
  summary: string
  href: string
  linkLabel: 'Live site' | 'Code'
}

export const smallProjects: SmallProject[] = [
  {
    title: 'Gym song queue',
    summary: 'Members scan a QR code to request songs and staff manage the queue.',
    href: 'https://nelson-music-rec.vercel.app',
    linkLabel: 'Live site',
  },
  {
    title: 'Fan Pulse',
    summary: 'Paste a YouTube video to see engagement, comment sentiment and when fans are active.',
    href: 'https://fan-pulse-dashboard.vercel.app',
    linkLabel: 'Live site',
  },
  {
    title: 'Grid imbalance monitor',
    summary: 'A near-live view of PJM’s area control error, the gap between power supply and demand.',
    href: 'https://github.com/ndabo/ACE',
    linkLabel: 'Code',
  },
  {
    title: 'Day-ahead price dashboard',
    summary: 'Compares tomorrow’s hourly power prices with contract terms to estimate cost and profit.',
    href: 'https://github.com/ndabo/DA-dashboard',
    linkLabel: 'Code',
  },
  {
    title: 'SERAPH',
    summary:
      'In progress: a reinforcement learning agent that learns which molecular properties are worth measuring.',
    href: 'https://github.com/ndabo/SERAPH',
    linkLabel: 'Code',
  },
  {
    title: 'Network designs',
    summary: 'Eight Packet Tracer networks, including a hospital, a bank and a campus.',
    href: 'https://github.com/ndabo/Network-Projects',
    linkLabel: 'Code',
  },
  {
    title: 'FIFA top 50',
    summary: 'A logistic regression on how a team’s confederation relates to its world ranking.',
    href: 'https://github.com/ndabo/football-ranking-analysis',
    linkLabel: 'Code',
  },
]

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug)
