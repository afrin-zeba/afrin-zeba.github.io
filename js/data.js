// ─────────────────────────────────────────────────────────────
//  Edit this file to update the site. Every card is rendered from here.
//  Placeholder text is marked TODO — replace before sharing.
// ─────────────────────────────────────────────────────────────

const SITE = {
  name: "Afrin Zeba",
  role: "AI Engineer",
  resume: "assets/resume.pdf", // drop your PDF at this path
  links: {
    linkedin: "https://www.linkedin.com/in/afrin-zeba/",
    github: "https://github.com/afrin-zeba",
    substack: "https://substack.com/@afrinz",
  },
};

// Projects: title, group (dropdown it sits under), category ("Coming Soon" sorts after the rest), desc (2–3 lines), stack, link (GitHub), live (site URL: opens on click, else the GitHub link does), img (screenshot), featured (true: shows it in Featured and last in its dropdown, needs img and link)
// TODO: swap each link for the project's own repo once it's public.
const PROJECTS = [
  {
    title: "RAG-based Adaptive Interview Agent",
    group: "Core AI",
    category: "Coming Soon",
    desc: "An interview coach that pulls role-specific questions from a knowledge base and adapts the difficulty to how well you answer.",
    stack: ["Python", "RAG", "Vector DB", "LLM APIs"],
  },
  {
    title: "Ghar Ki Kahani",
    group: "Core AI",
    category: "Voice AI · Sarvam Hackathon",
    desc: "A voice-first family archive powered by Sarvam AI. Keep in touch with family and share memories to read and play for generations to come.",
    stack: ["Sarvam AI", "Next.js", "Three.js", "TypeScript", "React", "Supabase"],
    link: "https://github.com/afrin-zeba/ghar-ki-kahani",
    live: "https://ghar-ki-kahani.netlify.app/",
    img: "assets/projects/ghar-ki-kahani.jpg",
    featured: true,
  },
  {
    title: "AI Running Coach",
    group: "Core AI",
    category: "Web App · Prototype",
    desc: "Milemark - An LLM-powered running coach that analyses your running data to deliver personalised insights.",
    stack: ["React 19", "TypeScript", "Vite", "Recharts", "Astryx", "Vitest"],
    link: "https://github.com/afrin-zeba/strava-running-coach",
    img: "assets/projects/milemark.jpg",
  },
  {
    title: "HaqSaathi",
    group: "Core AI",
    category: "Voice AI · Hackathon Finalist",
    desc: "A voice-first helper for government services in India. Speak or tap to explore schemes and get guided help.",
    stack: ["React", "TypeScript", "RAG", "Fastify", "Claude API"],
    link: "https://github.com/saarim21/HaqSaathi",
    live: "https://haqsaathi.netlify.app/",
    img: "assets/projects/haqsaathi.jpg",
    featured: true,
  },
  {
    title: "Swiggy MCP Meal Picker",
    group: "Core AI",
    category: "MCP · Web App",
    desc: "Bhookh - For when you can't decide what to eat: an LLM-powered food recommender built with Swiggy MCP.",
    stack: ["Swiggy MCP", "Claude API", "JavaScript", "Netlify Functions"],
    link: "https://github.com/afrin-zeba/swiggy-mcp-meal-picker",
    img: "assets/projects/bhookh.jpg",
  },
  {
    title: "Watchbud",
    group: "Skills & Web Apps",
    category: "LLM · RecSys",
    desc: "Tell it your streaming platforms and your mood, and an LLM picks what to watch next.",
    stack: ["React", "Claude API", "TMDB API", "WebGL", "Netlify Functions"],
    link: "https://github.com/afrin-zeba/watchbud",
    live: "https://watchbud.netlify.app/",
    img: "assets/projects/watchbud.jpg",
    featured: true,
  },
  {
    title: "Note to Self",
    group: "Skills & Web Apps",
    category: "Journaling · Web App",
    desc: "Can your core personality change? Answer one question a week, the same 52 every year until 2030, then compare the four versions of you.",
    stack: ["React", "TypeScript", "WebGL", "Web Crypto", "Netlify Functions", "Postgres"],
    link: "https://github.com/afrin-zeba/note-to-self",
    live: "https://notes-for-an-era.netlify.app/",
  },
  {
    title: "31 Days of AI",
    group: "Skills & Web Apps",
    category: "Learning · Web App",
    desc: "A festive advent calendar for learning AI through December 2026. Flip a date to find a topic with a short intro, a video, an article and a knowledge check.",
    stack: ["JavaScript", "HTML", "CSS"],
    link: "https://github.com/afrin-zeba/31_Days_Of_AI",
    live: "https://31daysofai.netlify.app/",
    img: "assets/projects/31-days-of-ai.jpg",
  },
  {
    title: "AI Skills & Experiments",
    group: "Skills & Web Apps",
    category: "Claude · Tooling",
    desc: "Custom Claude Code skills for interview prep, prompt improvement, multi-agent stock analysis and making repos ready for AI coding agents.",
    stack: ["Claude Code", "Agent Skills", "Multi-Agent", "Python"],
    link: "https://github.com/afrin-zeba/claude-skills",
  },
];

// Articles: title, category, desc, tags, link (Substack post)
// TODO: swap each link for the post's own URL once published.
const ARTICLES = [
  {
    title: "A Beginner's Guide to LLM Fine-Tuning",
    category: "Coming Soon",
    desc: "A beginner's guide to fine-tuning is in the works. Check back soon.",
    tags: ["Fine-Tuning", "Coming Soon"],
  },
  {
    title: "A Case for Rebuilding Your Projects",
    category: "Engineering",
    desc: "Why rebuilding something you've already made is one of the fastest ways to learn.",
    tags: ["Learning", "Engineering"],
    link: "https://afrinzeba.substack.com/p/the-case-for-rebuilding-your-projects",
  },
  {
    title: "ELI5, Everything AI",
    category: "AI Basics",
    desc: "AI concepts broken down so simply that anyone can follow along.",
    tags: ["ELI5", "AI"],
    link: "https://github.com/afrin-zeba/AI-decoded",
    linkLabel: "Read on GitHub",
  },
  {
    title: "Exploring Voice AI",
    category: "Coming Soon",
    desc: "A deep dive into voice AI is in the works. Check back soon.",
    tags: ["Voice AI", "Coming Soon"],
  },
];

// Side quests: title, category, desc, tags, link (optional)
const SIDE_QUESTS = [
  {
    title: "GripTape",
    category: "Volunteering\n2025-present",
    quote: "Building agency, one choice at a time.",
    blurb: "Volunteering with GripTape India, supporting youngsters as they learn by chasing what they're curious about.",
    role: "Champion · 2025-present",
    // desc can be a string, or [heading, text] pairs shown as columns on the back
    desc: [
      ["The program", "GripTape India helps children take charge of their learning by giving them 10 weeks to explore an interest and build a project of their choice. Each child is supported by a Champion - an adult who listens, asks questions, and helps them think through decisions without taking over."],
      ["My role", "In a world where children are often told what to do, this approach starts by trusting their ideas and ability to choose. As a Champion, I help them navigate challenges while ensuring the agency of decision making stays with them."],
    ],
    tags: [],
    link: "https://griptapeindia.org/",
  },
  {
    title: "Women in Tech",
    category: "Community\n2023-2026",
    quote: "From shaping communications to co-leading the community.",
    blurb: "Led communications, then co-led, Ellucian's Women in Tech employee resource group.",
    role: "Communications Lead → Co-Lead · 2023-2026",
    desc: [
      ["The group", "Women in Tech at Ellucian is an employee resource group that gives women and allies a space to learn, connect, and grow into leadership, open to over 1,000 employees."],
      ["My role", "As Communications Lead, I kept coming back to one question: how could we make this a community people felt part of? I brought a design-driven approach to the group’s engagement strategy, listening to different member interests and creating ways for people to find their place within the community."],
      ["The impact", "Through this approach, I helped organize events, from Hour of Code and AI Learning Bytes to Women in Leadership cohorts. Between 2023 and 2026, this boosted our membership by 100 members. In 2026, I became Co-Lead, taking on a broader responsibility in shaping the ERG's strategy."],
    ],
    tags: [],
    link: "",
  },
  {
    title: "Make a Difference",
    category: "Volunteering\n2022-2025",
    quote: "Mentoring beyond the classroom.",
    blurb: "Volunteering with Make A Difference, helping students prepare for life beyond school.",
    role: "Transition Readiness Volunteer · 2022-2025",
    desc: [
      ["The program", "Make A Difference (MAD) supports children in need of care and protection with education, mentoring, and consistent support to build an independent future."],
      ["My role", "As a Transition Readiness Volunteer, I helped students explore career paths and prepare for life beyond school. Over the course of a year, we worked together to understand each student's personality, interests and strengths. It wasn't easy: behind it were concrete career-planning methods and confidence-building work, through structured activities and exercises. Together we evaluated the paths open to them, and taught them how to pursue those choices independently."],
    ],
    tags: [],
    link: "https://www.makeadiff.in/",
  },
  {
    title: "TEDx",
    category: "Events\n2019-2020",
    quote: "Curating ideas, gathering people.",
    blurb: "Curating speakers and leading marketing for a TEDx event in college.",
    role: "Curator & Marketing Lead · 2019-2020",
    desc: [
      ["The event", "TEDx brings people together through independently organised local events. In college, I helped bring one to life as a Curator and Marketing Lead."],
      ["My role", "I helped shape the speaker lineup through research and curation, then worked with speakers to sharpen their ideas into compelling scripts. I also led engagement across Facebook and Instagram, promoted ticket sales, and organised salon events across Bangalore to start conversations before the main event. On the day, I helped run the event and saw months of work come together. It gave me an appreciation for the work behind a shared experience and creating the space for people to connect."],
    ],
    tags: [],
    link: "",
  },
];
