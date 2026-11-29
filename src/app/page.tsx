import { Hero } from '@/features/home/components/hero';
import { ProjectsSection } from '@/features/home/components/projects';
import { SkillsSection } from '@/features/home/components/skills';
import { Footer } from '@/shared/components/layout/footer';
import { Navbar } from '@/shared/components/layout/navbar';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <SkillsSection />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
