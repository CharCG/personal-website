import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaImage } from 'react-icons/fa6';

import { TechnologyList } from '@/features/projects/components/technology-list';
import type { Project } from '@/shared/data/projects';

type ProjectCardProps = {
  project: Project;
  headingLevel?: 'h2' | 'h3';
  variant?: 'default' | 'featured';
  preload?: boolean;
};

export function ProjectCard({
  project,
  headingLevel = 'h2',
  variant = 'default',
  preload = false,
}: ProjectCardProps) {
  const Heading = headingLevel;
  const previewImage = project.images[0];
  const featured = variant === 'featured';

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col rounded-2xl border border-border bg-surface p-4 transition-[border-color,transform] duration-200 ease-out hover:border-foreground/30 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-foreground motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.99] md:p-6 ${featured ? 'md:flex-row-reverse md:gap-8' : ''}`}
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} project details`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none"
      />
      <div
        className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-secondary ${featured ? 'md:aspect-auto md:min-h-80 md:w-3/5 md:self-stretch' : ''}`}
      >
        {previewImage ? (
          <Image
            src={previewImage}
            alt={`${project.title} product preview`}
            fill
            preload={preload}
            sizes={
              featured
                ? '(max-width: 767px) calc(100vw - 80px), (max-width: 1200px) 60vw, 680px'
                : '(max-width: 1023px) calc(100vw - 80px), (max-width: 1279px) calc(50vw - 48px), 552px'
            }
            className="object-cover object-top transition-transform duration-200 ease-out motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex flex-col items-center gap-4 px-4 text-center">
            <FaImage aria-hidden="true" className="h-8 w-8 text-primary" />
            <p className="text-xs font-medium text-muted-foreground">Preview Unavailable</p>
          </div>
        )}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col pt-4 ${featured ? 'md:pt-0' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Heading
              className={`font-semibold leading-tight tracking-[-0.02em] ${featured ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'}`}
            >
              {project.title}
            </Heading>
            <p className="mt-2 text-xs font-medium leading-relaxed text-muted-foreground">{project.role}</p>
          </div>
          <span className="pointer-events-none relative z-20 shrink-0 rounded-lg p-2 text-lg text-foreground transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1">
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>

        {project.description && (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        )}
        <TechnologyList
          technologies={project.technologies}
          label={`${project.title} technologies`}
          maxVisible={4}
          className="mt-auto pt-6"
        />
      </div>
    </article>
  );
}
