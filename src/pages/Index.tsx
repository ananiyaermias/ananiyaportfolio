import { ParticleBackground } from "@/components/ParticleBackground";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { FloatingCTA } from "@/components/FloatingCTA";

const Index = () => {
  return (
    <div className="relative">
      <ParticleBackground />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <FloatingCTA />
    </div>
  );
};

export default Index;
