import type { Metadata } from 'next';

import { ProjectCard } from '@/features/projects/components/project-card';
import { Footer } from '@/shared/components/layout/footer';
import { Navbar } from '@/shared/components/layout/navbar';
import { projects } from '@/shared/data/projects';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

export const metadata: Metadata = {
  title: 'Projects — Charles',
  description: 'Explore the products Charles has solved, designed, and built.',
};

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="mx-auto w-full max-w-content px-6 pt-32 md:px-6 md:pt-40 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Projects</p>
              <h1 className="mt-4 text-heading-sm font-bold leading-tight tracking-[-0.04em] md:text-4xl lg:text-5xl">
                Selected <span className="font-accent font-normal tracking-normal">Works</span>
              </h1>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
              A collection of products shaped through critical problem solving, thoughtful design, and careful
              engineering.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal
                key={project.slug}
                className={`h-full ${index === 0 ? 'lg:col-span-2' : ''}`}
                delay={(index % 4) * motionStagger}
              >
                <ProjectCard project={project} variant={index === 0 ? 'featured' : 'default'} preload={index === 0} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
