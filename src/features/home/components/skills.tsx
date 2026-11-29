'use client';

import { type KeyboardEvent, useRef, useState } from 'react';

import { BrandIcon } from '@/shared/components/brand-icon';
import { skillCategories, type SkillCategory } from '@/shared/data/skills';
import { motionStagger } from '@/shared/motion/config';
import { Reveal } from '@/shared/motion/reveal';

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<SkillCategory['id']>(skillCategories[0]?.id ?? '');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = Math.max(
    skillCategories.findIndex((category) => category.id === activeCategoryId),
    0,
  );
  const activeCategory = skillCategories[activeIndex];

  if (!activeCategory) return null;

  const focusTab = (index: number) => {
    const target = skillCategories[index];
    if (!target) return;
    setActiveCategoryId(target.id);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = skillCategories.length;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((index + 1) % count);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((index - 1 + count) % count);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusTab(count - 1);
    }
  };

  return (
    <section id="skills" className="mx-auto max-w-content px-6 pt-12 md:px-6 md:pt-16 lg:px-8 lg:pt-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Skills</p>
        <h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] md:text-heading-sm lg:text-4xl">
          Tools I <span className="font-accent font-normal tracking-normal">Work</span> With
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
          Technologies, frameworks, and platforms I use to design and ship products.
        </p>
      </Reveal>

      <Reveal className="mt-8" delay={motionStagger}>
        <div
          role="tablist"
          aria-label="Skill categories"
          className="flex flex-wrap gap-2 rounded-2xl border border-border bg-surface p-2"
        >
          {skillCategories.map((category, index) => {
            const active = category.id === activeCategory.id;

            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`skills-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`skills-panel-${category.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveCategoryId(category.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-medium whitespace-nowrap transition-[background-color,color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:flex-none sm:px-6 ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div
          id={`skills-panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeCategory.id}`}
          className="mt-4 rounded-2xl border border-border bg-surface p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.03em] md:text-2xl lg:text-heading-sm">
                {activeCategory.label}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {activeCategory.description}
              </p>
            </div>
            <span className="shrink-0 self-start rounded-full bg-secondary px-4 py-2 font-mono text-xs font-medium text-foreground sm:self-end">
              {activeCategory.skills.length} tools
            </span>
          </div>

          <ul
            className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            aria-label={`${activeCategory.label} technologies`}
          >
            {activeCategory.skills.map((skill) => (
              <li
                key={skill.name}
                className="flex flex-col items-center justify-center gap-4 rounded-xl border border-border bg-background px-4 py-6 text-center transition-colors duration-200 ease-out hover:border-foreground/25 hover:bg-secondary"
              >
                <BrandIcon icon={skill.icon} className="h-8 w-8 text-primary" />
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
