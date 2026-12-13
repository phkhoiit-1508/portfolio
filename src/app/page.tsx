import { Achievements } from "@/components/portfolio/achievements";
import { About } from "@/components/portfolio/about";
import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Footer } from "@/components/portfolio/footer";
import { GitHubActivity } from "@/components/portfolio/github";
import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { MotionProvider } from "@/components/portfolio/motion";
import { Projects } from "@/components/portfolio/projects";
import { Skills } from "@/components/portfolio/skills";

export default function Home() {
  return (
    <>
      <MotionProvider />
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
