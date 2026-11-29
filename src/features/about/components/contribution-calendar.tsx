import type { ContributionLevel, GitHubContributions } from '@/features/about/types/github';

type ContributionCalendarProps = { contributions: GitHubContributions };

const levelClassNames: Record<ContributionLevel, string> = {
  NONE: 'bg-secondary border border-border',
  FIRST_QUARTILE: 'bg-primary/25',
  SECOND_QUARTILE: 'bg-primary/45',
  THIRD_QUARTILE: 'bg-primary/70',
  FOURTH_QUARTILE: 'bg-primary',
};

const legendLevels: ContributionLevel[] = [
  'NONE',
  'FIRST_QUARTILE',
  'SECOND_QUARTILE',
  'THIRD_QUARTILE',
  'FOURTH_QUARTILE',
];

export function ContributionCalendar({ contributions }: ContributionCalendarProps) {
  const calendarMonths = contributions.months
    .map((month) => ({
      ...month,
      start: contributions.weeks.findIndex((week) => week.firstDay >= month.firstDay),
    }))
    .filter((month) => month.start >= 0);

  const firstMonth = calendarMonths[0];
  const lastMonth = calendarMonths[calendarMonths.length - 1];

  return (
    <div className="w-max">
      <p className="sr-only">
        {contributions.totalContributions} GitHub contributions recorded
        {firstMonth && lastMonth
          ? ` between ${firstMonth.name} ${firstMonth.year} and ${lastMonth.name} ${lastMonth.year}`
          : ' over the past year'}
        .
      </p>

      <div
        role="group"
        className="mb-2 grid gap-1"
        aria-label="Contribution calendar months"
        style={{ gridTemplateColumns: `repeat(${contributions.weeks.length}, calc(var(--spacing) * 3))` }}
      >
        {calendarMonths.map((month, index) => (
          <span
            key={`${month.firstDay}-${month.year}`}
            title={`${month.name} ${month.year}`}
            className="min-w-0 overflow-hidden whitespace-nowrap text-xs text-muted-foreground"
            style={{
              gridColumn: `${month.start + 1} / ${(calendarMonths[index + 1]?.start ?? contributions.weeks.length) + 1}`,
            }}
          >
            {month.name.slice(0, 3)}
          </span>
        ))}
      </div>

      <div className="flex w-max gap-1" aria-hidden="true">
        {contributions.weeks.map((week) => (
          <div key={week.firstDay} className="grid grid-rows-7 gap-1">
            {week.contributionDays.map((day) => (
              <span
                key={day.date}
                title={`${day.contributionCount} contributions on ${day.date}`}
                className={`size-3 rounded-sm ${levelClassNames[day.contributionLevel]}`}
                style={{ gridRow: new Date(`${day.date}T00:00:00Z`).getUTCDay() + 1 }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 text-xs text-muted-foreground" aria-hidden="true">
        <span>Less</span>
        <span className="flex items-center gap-1">
          {legendLevels.map((level) => (
            <span key={level} className={`size-3 rounded-sm ${levelClassNames[level]}`} />
          ))}
        </span>
        <span>More</span>
      </div>
    </div>
  );
}
