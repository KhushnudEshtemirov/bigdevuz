import { ContactSection } from './components/ContactSection';
import { Cursor } from './components/Cursor';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  return (
    <div className="min-h-screen bg-ink font-sans text-paper">
      <Cursor />
      <Header />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <Marquee />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
