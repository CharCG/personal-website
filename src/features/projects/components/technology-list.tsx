import { BrandIcon } from '@/shared/components/brand-icon';
import { Chip } from '@/shared/components/ui/chip';
import type { Project } from '@/shared/data/projects';
import { getSkillByName } from '@/shared/data/skills';

type TechnologyListProps = Pick<Project, 'technologies'> & {
  className?: string;
  label?: string;
  maxVisible?: number;
};

export function TechnologyList({
  technologies,
  className = '',
  label = 'Technologies used',
  maxVisible,
}: TechnologyListProps) {
  const visibleTechnologies = maxVisible ? technologies.slice(0, maxVisible) : technologies;
  const remainingCount = maxVisible ? Math.max(technologies.length - maxVisible, 0) : 0;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {visibleTechnologies.map((technology) => {
        const skill = getSkillByName(technology);

        return (
          <li key={technology}>
            <Chip
              icon={
                skill ? (
                  <BrandIcon icon={skill.icon} className="h-4 w-4 shrink-0 text-primary" />
                ) : (
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                )
              }
            >
              {technology}
            </Chip>
          </li>
        );
      })}
      {remainingCount > 0 && (
        <li>
          <Chip className="font-mono font-medium text-muted-foreground">+{remainingCount}</Chip>
        </li>
      )}
    </ul>
  );
}
