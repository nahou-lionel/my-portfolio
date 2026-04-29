export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "Bataille Navale",
    description:
      "Java, Swing — Battleship game against an AI using Hunt/Target strategy",
    tags: ["Java", "Swing", "AI"],
    githubUrl: "#",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Blackjack",
    description:
      "Java, Swing — Blackjack game against a bot using mathematical Basic Strategy",
    tags: ["Java", "Swing", "Algorithms"],
    githubUrl: "#",
    image:
      "https://images.unsplash.com/photo-1541278107931-e006523892df?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Lindenmayer",
    description:
      "Java, Swing, JOGAMP — Interactive fractal visualizer using L-systems in 2D and 3D",
    tags: ["Java", "JOGAMP", "Graphics"],
    githubUrl: "#",
    image:
      "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Meme Maker",
    description: "Nuxt 3, Supabase — Web app for creating and sharing memes",
    tags: ["Nuxt 3", "Supabase", "Tailwind"],
    githubUrl: "#",
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Jobiz Admin",
    description:
      "Nuxt 3, JWT, Highcharts — HR dashboard: job offers, employees, messaging, stats",
    tags: ["Nuxt 3", "JWT", "Highcharts"],
    githubUrl: "#",
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Todolist",
    description:
      "React Native, Expo — Mobile task management app with multi-list support",
    tags: ["React Native", "Expo"],
    githubUrl: "#",
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Plagiat",
    description:
      "Python, scikit-learn, spaCy — Plagiarism detection using ML/NLP (Random Forest, 7 features)",
    tags: ["Python", "ML", "NLP"],
    githubUrl: "#",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
  },
];
