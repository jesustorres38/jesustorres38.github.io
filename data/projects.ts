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
  // {
  //   name: "My app",
  //   description: "One or two sentences about what it does.",
  //   tags: ["React", "TypeScript"],
  //   image: "/projects/my-app.webp",
  //   github: "https://github.com/jesustorres38/my-app",
  //   link: "https://my-app.com",
  // },
]
