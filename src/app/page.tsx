import { Hero } from '@/features/home/components/hero';
import { ProjectsSection } from '@/features/home/components/projects';
import { Footer } from '@/shared/components/layout/footer';
import { Navbar } from '@/shared/components/layout/navbar';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
