export interface ProjectItem {
  title: string;
  category: "ai" | "fullstack";
  shortDesc: string;
  longDesc: string;
  stack: string[];
  github?: string;
  /** Optional live URL. A "Live Demo" button is shown only when this is set. */
  demo?: string;
  demoNote?: string;
  /**
   * Optional walkthrough video. Either a path under /public (e.g. "/demos/claims.mp4")
   * or a YouTube/Loom embed URL. A "Watch Demo" player is shown only when set.
   */
  video?: string;
  challengeAndSolution: {
    challenge: string;
    solution: string;
  };
  image: string;
  year: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    title: "Cashthenics",
    category: "fullstack",
    year: "2026",
    image: "/cashthenics.svg",
    shortDesc: "A daily spending limit and habit tracker I built for my roommate and me.",
    longDesc: "In our PG, we pay rent and mess fees up front. What’s left has to last until the next payday. My roommate wanted to know how much he could spend today. I’d also noticed I spent more on days I skipped the gym. So I put a daily spending limit, small pockets like ₹40 for snacks, and a log for water, sleep and workouts on the same screen.",
    stack: ["React", "FastAPI", "PostgreSQL", "PWA", "TypeScript", "Docker", "Neon", "Render"],
    github: "https://github.com/MUKESH-KUMAR-BOOMINATHAN/CASHTHENICS",
    demo: "https://cashthenics.onrender.com/",
    demoNote: "The first visit can take up to a minute while the server wakes up.",
    challengeAndSolution: {
      challenge: "It installed on my phone. On his, a hidden setting blocked home-screen shortcuts. Then he got a connection error. My app gave up after 10 seconds, but the free Render server could take a minute to wake up.",
      solution: "I adjusted the timeout to allow for cold starts. When he asked to check his numbers offline, I tested how long the saved data lasted. It vanished immediately. The expiry timer exceeded the browser’s maximum delay, so I changed how the app handles expiry.",
    },
  },
  {
    title: "ClaimGuard",
    category: "ai",
    year: "2026",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    shortDesc: "When a claim looks risky, what happened in similar cases? ClaimGuard shows the five closest matches.",
    longDesc: "During my internship at Prodapt, I built ClaimGuard to help investigate insurance claims. The first thing I’d want to know about a high fraud score is what happened in similar cases. So I put five past claims next to the new one and left the final decision to the investigator.",
    stack: ["React", "FastAPI", "LangGraph", "PostgreSQL", "Python", "scikit-learn", "Groq"],
    github: "https://github.com/MUKESH-KUMAR-BOOMINATHAN/multi-agent-insurance-claims-investigation-assistant",
    demo: "https://multi-agent-insurance-claims-invest.vercel.app/#analytics",
    challengeAndSolution: {
      challenge: "How do you decide which claims are similar? I tried matching the wording of claim descriptions, then compared that with matching the individual fields in each claim.",
      solution: "Matching the fields worked better in my tests. I used that approach to find the five examples. A Random Forest scores the new claim, and a language model uses the evidence to suggest what to check next."
    }
  },
  {
    title: "Telecom Support Assistant",
    category: "ai",
    year: "2024",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    shortDesc: "A support assistant that checks bills and outage records before drafting a reply.",
    longDesc: "One of my test cases was a customer who’d been charged twice for the same phone plan. Another was someone asking for credit after a six-hour outage. Both questions are about money, but only the first one starts with a look at the bill.",
    stack: ["Python", "LangGraph", "CrewAI", "LlamaIndex", "Google ADK", "SQLite", "Streamlit"],
    github: "https://github.com/MUKESH-KUMAR-BOOMINATHAN/Multi-Agent-Customer-Support-Platform",
    challengeAndSolution: {
      challenge: "For the outage question, I needed two pieces of information. How long was service down in that area? And what did the service agreement promise?",
      solution: "I used LangGraph to run those checks in order. The assistant looks up the outage in SQLite, searches the policy documents for the credit rules, then passes both findings to CrewAI to draft a reply."
    }
  },
  {
    title: "Netflix Clone",
    category: "fullstack",
    year: "2023",
    image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    shortDesc: "My take on the Netflix browsing screen, from signing in to picking a film.",
    longDesc: "I used a familiar part of Netflix to practise building a full-stack app. You sign in, browse a catalogue and pick a movie. I built the screens in React and wrote an Express API to handle sign-in and load the movie details from MongoDB.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    challengeAndSolution: {
      challenge: "A row of movie posters looks good on a laptop. Squeeze the same row onto a phone and it gets hard to tell the films apart.",
      solution: "I made the grid show fewer posters per row on smaller screens. The phone and desktop layouts use the same movie data, so I could change the layout without touching the API."
    }
  }
];
