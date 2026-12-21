export const contact = {
  name: "Tushar Goyal",
  tagline: "Software engineer — full stack & machine learning. First Class Honours in Computer Science, Queen Mary University of London.",
  email: "you@example.com",
  phone: "+44 0000 000000",
  github: "https://github.com/Tushar-goyal-25",
  linkedin: "https://linkedin.com/in/tushar-goyal-840a14263",
  instagram: "https://www.instagram.com/tusharcodess/",
  location: "London, UK",
  // Formspree form endpoint (https://formspree.io/f/YOUR_ID) -- replace YOUR_ID below
  formspreeId: "YOUR_FORMSPREE_ID",
  bookingUrl: "https://calendly.com/your-handle/30min",
};

export const experience = [
  {
    title: "AI Native Software Engineer",
    company: "Chumley / Aspect Maintenance",
    period: "Nov 2026 - Present",
    location: "London, UK",
    achievements: [
      "Developing features for Concierge, one of the company's core product pillars, delivering operational efficiencies for Aspect and new revenue opportunities for Chumley",
      "Engineered an AI-powered booking assistant that automates customer bookings, reducing manual handling time and operating costs",
      "Engineered an AI-powered support assistant that handles customer queries automatically, freeing up support capacity and lowering service costs",
      "Designing and delivering end-to-end user flows across the Concierge platform to improve customer experience and support commercial growth",
      "Collectively, these solutions help Aspect save time and reduce costs while generating revenue for Chumley"
    ]
  },
  {
    title: "Vice President, Science & Engineering",
    company: "Queen Mary Students' Union",
    period: "Aug 2025 - Present",
    location: "London, UK",
    achievements: [
      "Directed liberation campaigns and advocacy initiatives representing 30,000+ students, driving policy change across campus",
      "Founded and scaled the QTech programme, forging partnerships between students and local businesses to open new tech career pathways",
      "Ran career-development workshops with 10+ industry leaders, upskilling 500+ students and building lasting employer relationships",
      "Drafted the university's AI policy shaping how 30,000+ students can responsibly use AI tools in their studies",
      "Led multiple focus groups to redefine the university's graduate attributes, synthesising student feedback into a clearer framework"
    ]
  },
  {
    title: "Full Stack Developer Intern",
    company: "Alphamolly",
    period: "Jul - Sep 2024",
    location: "London, UK",
    achievements: [
      "Cut software boot-up time by 50% through targeted JVM performance tuning and profiling",
      "Redesigned the data ingestion pipeline with SQL-based temporal models, lifting throughput efficiency by 30%",
      "Built out comprehensive test coverage, hardening the architecture against security and reliability regressions"
    ]
  },
  {
    title: "Software Developer",
    company: "FDM Consulting (QMUL Project)",
    period: "2023 - 2024",
    location: "London, UK",
    achievements: [
      "Developed a full-stack timesheet management application using Django, Python, and React",
      "Implemented a RESTful API architecture for efficient data flow between frontend and backend",
      "Designed a PostgreSQL database schema for employee time tracking and project allocation",
      "Built a responsive React interface with real-time validation and dynamic form handling"
    ]
  },
  {
    title: "Web Developer Intern",
    company: "Vidhur Soft",
    period: "Jun - Aug 2023",
    location: "Remote",
    achievements: [
      "Owned end-to-end development of the aidatech.io website, from architecture through deployment",
      "Authored the project scope documentation that aligned engineering and client expectations",
      "Shipped a production-ready web presence adopted by the client for live business use",
    ]
  },
  {
    title: "Baillie Gifford Technology Solutions",
    company: "Ballie Gifford",
    period: "One Day",
    location: "Open Day",
    achievements: [
      "Selected for a competitive technology-focused open day at Baillie Gifford",
      "Built relationships with engineers and investment technologists through structured networking sessions",
      "Gained firsthand insight into Baillie Gifford’s long-term investment philosophy and technology strategy",
      "Developed a deeper appreciation for the firm’s collaborative engineering culture"

    ]
  }
];

export const projects = [
  {
    name: "agentgrid",
    tech: "Node.js, Electron, node-pty, xterm.js",
    description: "Desktop app and terminal UI that tiles every running coding agent (Claude Code, Codex, Gemini CLI, Aider) into one live grid, so you can watch and drive all of them from a single window",
    highlights: [
      "Auto-discovers every Claude Code and Codex session open in other terminal windows and mirrors each one live in its own tile by following its session transcript",
      "Gives every tile a real pseudo-terminal through node-pty and xterm.js, so you type into an agent exactly as in its own window, with keyboard-driven grid, main plus side and full-window layouts",
      "Sends a Mac notification, and a phone push through ntfy, when an agent needs input, finishes or fails, with colour-coded tile outlines showing each agent's state at a glance"
    ],
    url: "https://github.com/Tushar-goyal-25/agentgrid"
  },
  {
    name: "Stock Market & Bitcoin Predictor",
    tech: "Python, LSTM, Spring Boot, SQL",
    description: "Built predictive model using LSTM neural networks, processing 100,000+ financial data points with 70% trend forecasting accuracy",
    highlights: [
      "Engineered a real-time data pipeline ingesting live news and market feeds for continuous model retraining",
      "Served 500+ daily predictions through a scalable, production-ready architecture",
      "Wrote advanced SQL time-series queries to power historical trend analysis"
    ],
    url: "https://github.com/Tushar-goyal-25/BitcoinPredictor" // Add your project URL here
  },
  {
    name: "WhatsApp Notification Router",
    tech: "Python, Claude API, LLM, faster-whisper",
    description: "Hybrid message-routing pipeline that decides how to handle incoming WhatsApp-style notifications, combining deterministic safety rules with Claude-powered reasoning grounded in structured sender and recipient context",
    highlights: [
      "Built reusable sender personas from historical engagement data (open/reply/dismiss/report rates, repetition and scam signals), cached for O(1) per-message lookup",
      "Used Claude vision for one-pass image OCR, description and risk-signal extraction, plus local Whisper for voice-note transcription, both cached by media id",
      "Modeled per-recipient context: quiet hours, group role and priority tier, business relationships, and shared-group relationship inference to catch real ties even in 1:1 chats",
      "Ran deterministic hard-override rules for unambiguous cases (impersonation, opted-out promotions, repeat-reported senders) before falling back to a forced-tool-use Claude call for structured, schema-validated decisions",
      "Hardened the pipeline against prompt injection via tagged untrusted content, a regex pre-filter, and strict schema/enum validation on every LLM response"
    ],
    url: "" // Code not yet published to a public repo
  },
  {
    name: "Personalized News Alert System",
    tech: "JavaScript, AWS, API Integration",
    description: "Intelligent news aggregation system with personalized recommendations",
    highlights: [
      "Aggregated and ranked articles from 15+ news sources into a single personalized feed",
      "Built a recommendation engine that scored and re-ranked 1,000+ articles daily by relevance",
      "Deployed on AWS with an event-driven architecture cutting infrastructure costs by 40%",
      "Reduced end-to-end alert latency to under 2 minutes from publish to notification"
    ],
    url: "" // Site decommissioned
  },
  {
    name: "Shokutomo",
    tech: "React, TypeScript, Node.js, Supabase, Stripe",
    description: "AI-powered nutrition and meal planning SaaS with personalized macro tracking",
    highlights: [
      "Powered AI-driven meal planning through direct Claude API integration",
      "Launched a Stripe-backed Pro/free subscription tier to monetize the product",
      "Instrumented production monitoring with Sentry and PostHog for real-time reliability and usage insight"
    ],
    url: "https://www.shokutomo.com" // Private repo
  },
  {
    name: "Crypto-to-Fiat Payment Gateway",
    tech: "Next.js 15, Solidity, Web3, Convex, TypeScript",
    description: "Full-stack decentralized payment platform enabling USDC deposits with real-time USD balance tracking",
    highlights: [
      "Processed live blockchain transactions with sub-5-second USD credit confirmation",
      "Supported 4+ wallet providers across 4 blockchain networks for broad multi-chain compatibility",
      "Engineered a smart contract to automate USDC transfers with event-driven emissions",
      "Built a real-time dashboard tracking 6+ transaction metrics with 3-second auto-refresh"
    ],
    url: "https://payments-app-ochre.vercel.app" // Add your project URL here
  },
  {
    name: "PayBridge - International Tuition Payment Platform",
    tech: "React, Django, REST API, Blockchain (XRP)",
    description: "Fintech platform simplifying international tuition payments for students using blockchain technology and microfinance integration",
    highlights: [
      "Integrated XRP cryptocurrency for low-fee cross-border payments",
      "Built a Django REST API backend handling payment processing and student loans",
      "Integrated microfinance services for students in developing countries",
      "Delivered a real-time payment tracking dashboard with transaction monitoring",
      "Cut foreign transaction fees and processing time via blockchain settlement"
    ],
    url: "https://github.com/keerthanajn/RippleHackathon"
  },
  {
    name: "SustainChain - Blockchain Sustainability Platform",
    tech: "Django, Python, VeChain, REST API, JavaScript, SQLite",
    description: "Blockchain-based platform promoting UN Sustainable Development Goals through tokenized event participation and rewards",
    highlights: [
      "Integrated VeChainThor blockchain for a token rewards system",
      "Built an event management platform for sustainable, SDG-aligned initiatives",
      "Designed a token-to-cryptocurrency conversion mechanism for participant incentives",
      "Built a Django backend with SQLite for event and user management",
      "Created a whitelisting system rewarding sustainable project creators"
    ],
    url: "https://github.com/keerthanajn/SustainChain"
  },
  {
    name: "AI-Powered Resume Analyzer",
    tech: "AWS, Machine Learning, NLP",
    description: "Resume screening tool using AWS AI services for recruitment optimization",
    highlights: [
      "Automated end-to-end candidate screening, cutting manual review time",
      "Built ML-based skill matching to surface top-fit candidates automatically",
      "Deployed on a cloud-native, horizontally scalable architecture using AWS AI services"
    ],
    url: ""
  },
  {
    name: "Weather & Surf Tracking App",
    tech: "React, JavaScript, Leaflet, REST APIs",
    description: "Interactive weather application developed for QMUL coursework with real-time surf conditions and geographic visualization",
    highlights: [
      "Integrated the Stormglass API for real-time weather and surf data",
      "Built interactive map visualization using React-Leaflet for location-based forecasts",
      "Implemented dynamic routing with React Router for seamless navigation",
      "Collaborated within a 6-person team using agile development practices"
    ],
    url: "https://github.com/Yuvistar13/GUI-57-Assignment-2"
  },
  {
    name: "Medieval Castle Platformer",
    tech: "Unity, C#, Game Development",
    description: "Multi-level 3D platformer game featuring medieval castle exploration, combat mechanics, and progressive puzzle challenges",
    highlights: [
      "Designed 5 progressively challenging levels with dynamic platforming mechanics",
      "Built a combat system with intelligent NPC AI and health management",
      "Engineered advanced puzzle mechanics with hidden doors and room progression",
      "Implemented a collectibles and inventory system with health boosters and treasure",
      "Crafted an immersive medieval aesthetic with particle effects, lighting, and animations"
    ],
    url: "https://github.qmul.ac.uk/ec22754/GameDEV"
  },
  {
    name: "AgenticTrade - AI-Powered Trading System",
    tech: "Python, LLM, Algorithmic Trading, Market Analysis",
    description: "Currently developing an intelligent trading platform that leverages LLMs to dynamically select and execute pre-coded trading strategies used by professional traders",
    highlights: [
      "LLM-driven strategy selection based on market conditions and analysis",
      "Implementation of proven trading strategies: breakout and momentum patterns",
      "Real-time market data ingestion and processing pipeline",
      "Database-backed account management and trade history tracking",
      "Integration of algorithmic trading techniques with AI decision-making"
    ],
    url: "https://github.com/Tushar-goyal-25/agentictrade",
    inProgress: true
  },
  {
    name: "Financial Data Processing Engine",
    tech: "Java, PostgreSQL, Docker, Maven",
    description: "High-performance ETL pipeline processing 100,000+ financial transactions in 2-3 seconds, achieving 33,000+ records/second throughput with optimized algorithms and multi-threaded architecture",
    highlights: [
      "Multi-threaded processing with parallel streams for 4x performance boost",
      "Complete ETL pipeline: validation, transformation, aggregation, and reporting",
      "Production-ready with comprehensive logging, error handling, and monitoring",
      "Docker-based deployment with automated test data generation",
      "Optimized data structures and batch processing for sub-100ms latency"
    ],
    url: "https://github.com/Tushar-goyal-25/financial-data-engine"
  },
  {
    name: "Discord Bot with Spotify Integration",
    tech: "Python, APIs, Audio Processing",
    description: "Developed multi-functional Discord bot with music playback and custom commands",
    highlights: [
      "Integrated the Spotify API to deliver seamless in-server music streaming",
      "Designed a custom command framework enabling rich user interactions",
      "Built audio processing and queue management for uninterrupted playback"
    ],
    url: "" // Add your project URL here
  },
  {
    name: "Reel Rhythm",
    tech: "Next.js, React, TypeScript, Upstash Redis, Instagram Graph API, Google Calendar API",
    description: "Private publishing tracker for an Instagram creator — syncs reels, builds a day-by-day analytics history, and lays the whole publishing cadence out on a calendar",
    highlights: [
      "Built a publishing calendar as the primary surface, supporting multiple uploads per day with per-reel analytics history from dated snapshots rather than a single latest figure",
      "Synced upload deadlines to Google Calendar with 24-hour and 1-hour reminders, reconciling edits made directly in Google back into the tracker",
      "Anchored deadline times to the browser's IANA time zone instead of the server's, avoiding UTC/daylight-saving drift on scheduled reminders",
      "Folded paginated Instagram sync results into stored reels by media id, so older posts and their metric history are never silently dropped",
      "Shipped as a single Next.js App Router app with no separate backend, password-gated and fail-closed in production if unconfigured"
    ],
    url: "https://github.com/Tushar-goyal-25/reel-rhythm"
  },
];

export const products = [
  {
    name: "Reel Rhythm",
    tagline: "Private publishing tracker for an Instagram creator — syncs reels, builds a day-by-day analytics history, and lays the whole publishing cadence out on a calendar",
    tech: "Next.js, React, TypeScript, Upstash Redis, Instagram Graph API, Google Calendar API",
    url: "https://github.com/Tushar-goyal-25/reel-rhythm"
  },
  {
    name: "CreatorStore",
    tagline: "Storefront platform letting creators sell digital products and merch directly to their audience, no marketplace cut",
    tech: "Next.js, TypeScript, Stripe, Supabase",
    url: "",
    inProgress: true
  },
  {
    name: "Prompter",
    tagline: "On device teleprompter for recording Reels. Scrolls or chunks a script under the front camera while recording, then saves the take straight to the phone",
    tech: "HTML, CSS, JavaScript, MediaRecorder API, getUserMedia, Vercel",
    url: "https://reel-teleprompter.vercel.app"
  }
];

export const achievements = [
  {
    title: "EasyA Hackathon Winner",
    date: "Mar 2024",
    description: "Crypto-integrated social media web app",
    prize: "1000 USDC",
    emoji: "🏆",
    url: "https://github.com/Tushar-goyal-25/easya_blackjack" // Add your achievement URL here
  },
  {
    title: "EncodeClub 2nd Place",
    date: "Oct 2023",
    description: "Crypto-integrated Blackjack application",
    prize: "£3500",
    emoji: "🥈",
    url: "https://github.com/Tushar-goyal-25/DoMore" // Add your achievement URL here
  }
];

export const skillLevels = {
  "Python": 95,
  "Java": 90,
  "JavaScript/React/React Native": 90,
  "SQL": 85,
  "Machine Learning": 82,
  "AWS": 50,
  "Spring Boot": 85,
  "Data Engineering": 83,
  "TypeScript": 90,
};

export const skillCategories = {
  "Languages": ["Python", "Java", "JavaScript", "SQL", "TypeScript", "Solidity", "C#"],
  "Frameworks": ["Spring Boot", "React", "Node.js", "Django", "TensorFlow", "Streamlit", "Next.js", "Unity"],
  "Databases": ["PostgreSQL", "MySQL", "DynamoDB", "SQLite"],
  "AI & LLMs": ["Claude API", "OpenAI API", "AI Agents", "RAG", "Prompt Engineering", "Tool Calling", "MCP", "Vector Databases", "Embeddings", "LangChain", "Hugging Face", "Evals"],
  "Cloud & Tools": ["AWS", "Git", "Docker", "REST APIs", "Maven", "Vercel"],
  "Specializations": ["Machine Learning", "NLP", "Data Engineering", "Full Stack Development", "Web3", "Blockchain", "LLMs & AI Agents", "Game Development", "Web Development"],
  "Soft Skills": ["Leadership", "Public Speaking", "Stakeholder Management", "Policy Development", "Team Collaboration", "Mentoring", "Strategic Planning", "Community Engagement"]
};

export const certifications = [
  {
    title: "Software Engineering Virtual Experience",
    icon: "JPMC",
    url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/J.P.%20Morgan/R5iK7HMxJGBgaSbvk_J.P.%20Morgan_JQGFqE59DPwNyJK9b_1689411499690_completion_certificate.pdf" // Add your certificate URL here
  },
  {
    title: "Technology Virtual Experience Program",
    icon: "DELOITTE",
    url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Deloitte%20Australia/YPWCiGNTkr6QxcpEu_Deloitte%20Australia_JQGFqE59DPwNyJK9b_1687544207002_completion_certificate.pdf" // Add your certificate URL here
  },
  {
    title: "Entrepreneurship & Innovation: Web Development Virtual Experience Program",
    icon: "CITY OF MORETON BAY",
    url: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Moreton%20Bay%20Regional%20Council/7q8DN5enMzSHqLwev_Moreton%20Bay%20Regional%20Council_JQGFqE59DPwNyJK9b_1681407953701_completion_certificate.pdf" // Add your certificate URL here
  },
  {
    title: "International Astronomical Search Collaboration",
    icon: "HARDIN-SIMMONS UNIVERSITY",
    url: "https://drive.google.com/file/d/1S7Ln9lRzSGmIqbozcW6PXJB5Fyctinyf/view"
  },

];
