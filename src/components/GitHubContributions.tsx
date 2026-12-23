import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsResponse {
  total?: {
    lastYear?: number;
  };
  contributions?: ContributionDay[];
}

const USERNAME = 'mark08172001';
const API_URL = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

const LEVEL_CLASSES: Record<number, string> = {
  0: 'bg-muted/80 border border-border/50',
  1: 'bg-emerald-500/25 border border-emerald-500/20',
  2: 'bg-emerald-500/50 border border-emerald-500/30',
  3: 'bg-emerald-500/75 border border-emerald-500/40',
  4: 'bg-emerald-600 dark:bg-emerald-500 border border-emerald-600/50',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const GitHubContributions = () => {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ContributionsResponse>;
      })
      .then((data) => {
        setDays(data.contributions ?? []);
        setTotal(data.total?.lastYear ?? null);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (days.length === 0) {
      return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { label: string; col: number }[] };
    }

    const firstDayOfWeek = new Date(`${days[0].date}T00:00:00`).getDay();
    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: firstDayOfWeek }, () => null),
      ...days,
    ];

    const cols: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      cols.push(padded.slice(i, i + 7));
    }

    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    let lastCol = -4;

    cols.forEach((col, colIndex) => {
      const firstValid = col.find((d): d is ContributionDay => d !== null);
      if (!firstValid) return;
      const month = new Date(`${firstValid.date}T00:00:00`).getMonth();
      if (month !== lastMonth && colIndex - lastCol >= 3) {
        labels.push({ label: MONTHS[month], col: colIndex });
        lastMonth = month;
        lastCol = colIndex;
      }
    });

    return { weeks: cols, monthLabels: labels };
  }, [days]);

  return (
    <div className="mt-10 rounded-2xl border border-border bg-card p-6 md:p-7 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Github className="w-4 h-4 text-muted-foreground" />
            <h3 className="text-base font-medium text-foreground">GitHub Contributions</h3>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            {loading
              ? 'Loading contribution activity...'
              : error
                ? 'Unable to load contribution graph right now.'
                : `${total ?? 0} contributions in the last year`}
          </p>
        </div>

        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-border bg-background text-foreground hover:bg-muted transition-colors self-start sm:self-auto"
        >
          <span>@{USERNAME}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {loading ? (
        <div className="h-[124px] w-full rounded-lg bg-muted/50 animate-pulse" />
      ) : error ? (
        <div className="py-6 text-center text-sm text-muted-foreground">
          View live contribution history directly on{' '}
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            github.com/{USERNAME}
          </a>
          .
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex flex-col gap-1.5 min-w-max">
              {/* Month labels */}
              <div className="relative h-4 font-mono text-[10px] text-muted-foreground">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.label}-${m.col}`}
                    className="absolute top-0"
                    style={{ left: `${m.col * 14}px` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* 7-row contribution grid */}
              <div className="flex gap-[3px]" onMouseLeave={() => setHovered(null)}>
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                      const day = week[dayIdx] ?? null;
                      if (!day) {
                        return <div key={dayIdx} className="w-[11px] h-[11px]" />;
                      }
                      return (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHovered(day)}
                          onFocus={() => setHovered(day)}
                          aria-label={`${day.count} contributions on ${formatDate(day.date)}`}
                          className={`w-[11px] h-[11px] rounded-[2px] transition-transform hover:scale-125 focus:outline-none focus:ring-1 focus:ring-foreground ${LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono text-muted-foreground">
            <span className="min-h-[16px]">
              {hovered
                ? `${hovered.count} ${hovered.count === 1 ? 'contribution' : 'contributions'} on ${formatDate(hovered.date)}`
                : 'Hover a square to inspect daily activity'}
            </span>

            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span
                  key={lvl}
                  className={`w-[10px] h-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubContributions;
