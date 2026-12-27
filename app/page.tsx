import AboutSection from "@/components/AboutSection"
import HeroSection from "@/components/HeroSection"
import ProjectsSection from "@/components/ProjectsSection"
import type { Metadata } from "next"

const title = "Jesus Torres"
const description =
  "Personal portfolio of Jesus Torres, Software Engineer based in Barcelona, Spain."

export const metadata: Metadata = {
  metadataBase: new URL("https://jesustorres38.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: title,
    locale: "en_US",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
}

export default function Home() {
  return (
    <main className='mx-auto max-w-3xl px-4 sm:px-6 md:max-w-5xl '>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
    </main>
  )
}
