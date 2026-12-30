export interface Project {
  name: string
  description: string
  tags: string[]
  /** Path inside public/, e.g. "/projects/my-app.webp" (16:9, 1200x675) */
  image?: string
  /** Source code URL */
  github?: string
  /** Live site URL */
  link?: string
}

// The section and its menu link stay hidden while this list is empty.
export const projects: Project[] = [
  {
    name: "Explorador DNI 3D",
    description:
      "Interactive 3D explorer of the Spanish ID card. Rotate it and select any part to learn what it is and what it is used for.",
    tags: ["Three.js", "JavaScript", "Tailwind CSS", "Vite"],
    image: "/projects/explorador-dni-3d.webp",
    github: "https://github.com/jesustorres38/explorador-dni-3d",
    link: "https://partesdeldni.com",
  },
  {
    name: "Mix Players",
    description:
      "Team generator, match history and stats for a weekly basketball group in Barcelona. Paste the WhatsApp sign-up list and get two balanced teams.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Claude API"],
    image: "/projects/mix-players.webp",
    github: "https://github.com/jesustorres38/mix-players",
    link: "https://mix-players.netlify.app",
  },
  // {
  //   name: "My app",
  //   description: "One or two sentences about what it does.",
  //   tags: ["React", "TypeScript"],
  //   image: "/projects/my-app.webp",
  //   github: "https://github.com/jesustorres38/my-app",
  //   link: "https://my-app.com",
  // },
]
