export interface Project {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  /** URL d'une vidéo en boucle — si renseignée, remplace l'image dans la carte */
  previewVideo?: string;
}

export const projects: Project[] = [
  {
    title: "Battleship Game",
    description: "Battleship game against an AI using Hunt/Target strategy.",
    tags: ["Java", "Swing", "AI"],
    githubUrl: "https://github.com/nahou-lionel/bataille-navale",
    previewVideo: "/videos/battleship.mp4",
  },
  {
    title: "Blackjack Game",
    description:
      "Blackjack game against a bot using mathematical Basic Strategy.",
    tags: ["Java", "Swing", "Algorithms"],
    githubUrl: "https://github.com/nahou-lionel/blackjack",
    previewVideo: "/videos/blackjack.mp4",
  },
  {
    title: "L-system Visualizer",
    description: "Interactive fractal visualiser using L-systems in 2D and 3D.",
    tags: ["Java", "JOGAMP", "Graphics"],
    githubUrl: "https://github.com/nahou-lionel/meme-maker",
    previewVideo: "/videos/lindenmeyer.mp4",
  },
  {
    title: "Meme Maker",
    description: "Web app for creating and sharing memes.",
    tags: ["Nuxt 3", "Supabase", "Tailwind"],
    githubUrl: "https://github.com/nahou-lionel/meme-maker",
    liveUrl: "meme-maker-topaz.vercel.app",
    image: "img/meme-maker-preview.png",
  },
  {
    title: "Jobiz Admin",
    description: "HR dashboard: job offers, employees, messaging, stats.",
    tags: ["Nuxt 3", "JWT", "Highcharts"],
    githubUrl: "https://github.com/nahou-lionel/jobiz-admin",
    liveUrl: "https://jobiz-admin.vercel.app",
    image: "img/jobiz-admin-preview.png",
  },
  {
    title: "Task Manager",
    description: "Mobile task management app with multi-list support.",
    tags: ["React Native", "Expo"],
    githubUrl: "https://github.com/nahou-lionel/todolist",
    liveUrl: "https://todolist-roan-kappa-35.vercel.app",
    image: "img/todolist-preview.png",
  },
  {
    title: "Plagiarism Detection",
    description: "Plagiarism detection using ML/NLP.",
    tags: ["Python", "scikit-learn", "spaCy"],
    githubUrl: "https://github.com/nahou-lionel/detection-plagiat",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
  },
];
