import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';

import { ProjectCard } from '@/features/projects/components/project-card';
import { homeProjects } from '@/shared/data/projects';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

export function ProjectsSection() {
  const visibleProjects = homeProjects.slice(0, 2);
  const previewProjects = homeProjects.slice(2, 4);

  return (
    <section id="projects" className="mx-auto max-w-content px-6 pt-12 md:px-6 md:pt-16 lg:px-8 lg:pt-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Projects</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] md:text-heading-sm lg:text-4xl">
          Things I’ve Built
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
          A collection of works that turn ideas into real and useful products.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.slug} className="h-full" delay={index * motionStagger}>
            <ProjectCard project={project} headingLevel="h3" />
          </Reveal>
        ))}
      </div>

      {previewProjects.length > 0 ? (
        <div className="relative mt-4">
          <div
            aria-hidden="true"
            inert
            className="pointer-events-none relative max-h-56 select-none overflow-hidden md:max-h-64"
          >
            <div className="grid gap-4 opacity-75 blur-[3px] md:grid-cols-2">
              {previewProjects.map((project, index) => (
                <div key={project.slug} className={index > 0 ? 'hidden md:block' : ''}>
                  <ProjectCard project={project} headingLevel="h3" />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/75 to-background" />
          </div>

          <div className="relative z-10 -mt-16 flex flex-col items-center justify-center pt-4 pb-2 text-center md:-mt-20">
            <p className="text-sm text-muted-foreground">Check out more projects at</p>
            <Link
              href="/projects"
              className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-200 ease-out hover:border-foreground/30 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:active:scale-[0.98]"
            >
              <span>Projects</span>
              <FaArrowRight
                aria-hidden="true"
                className="text-xs transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center justify-center text-center">
          <p className="text-sm text-muted-foreground">Check out more projects at</p>
          <Link
            href="/projects"
            className="group mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-6 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-200 ease-out hover:border-foreground/30 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-safe:active:scale-[0.98]"
          >
            <span>Projects</span>
            <FaArrowRight
              aria-hidden="true"
              className="text-xs transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      )}
    </section>
  );
}
