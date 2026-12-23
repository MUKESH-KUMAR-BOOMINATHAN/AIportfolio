export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  tech: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineering Intern",
    company: "Prodapt Solutions Pvt. Ltd.",
    location: "Chennai, India",
    period: "Feb 2026 – June 2026",
    type: "Internship",
    description: [
      "My training at Prodapt covered Python, SQL and object-oriented programming. For my capstone, I built ClaimGuard, an assistant for insurance investigators.",
      "If a claim gets a high fraud score, what should the investigator check first? I used SHAP to show which details influenced the score and built a search tool to find similar claims.",
      "I wrote the FastAPI endpoints for submitting claims and generating reports. I used LangGraph to bring the score, past cases and a suggested next step into one report for the investigator."
    ],
    tech: ["Python", "FastAPI", "LangGraph", "ChromaDB", "SQLite", "Scikit-Learn"]
  },
  {
    role: "Web Development Intern",
    company: "CurrentEdge Systems Pvt. Ltd.",
    location: "Bangalore, India",
    period: "May 2025 – June 2025",
    type: "Internship",
    description: [
      "I worked on both sides of a web app. I built product pages in Next.js and Material UI and wrote REST APIs with Node.js and Express.",
      "I tested the APIs in Postman so I could see exactly what data each request returned. On the frontend, I worked on how the product pages looked on different screen sizes.",
      "I helped deploy the pages and API changes to the live site."
    ],
    tech: ["Node.js", "Express.js", "Next.js", "Material UI", "REST APIs", "Postman", "Git"]
  }
];
