import { portfolioConfig } from '@/config/portfolio';

export const dynamic = 'force-dynamic';

const CACHE_SECONDS = 21600;

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionSnapshot {
  username: string;
  months: number;
  startDate: string;
  endDate: string;
  total: number;
  activeDays: number;
  longestStreak: number;
  bestMonth: { key: string | null; count: number };
  days: ContributionDay[];
}

const pad = (value: number): string => String(value).padStart(2, '0');

const toIsoDate = (date: Date): string =>
  `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;

const parseGitHubContributions = (html: string): ContributionDay[] => {
  const tooltips = new Map<string, string>(
    [...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)].map(match => [
      match[1],
      match[2].trim()
    ])
  );

  const days: ContributionDay[] = [];

  for (const match of html.matchAll(/<td\b[^>]*data-date="([^"]+)"[^>]*>/g)) {
    const tag = match[0];
    const date = match[1];
    const id = tag.match(/id="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="([^"]+)"/)?.[1] ?? 0);
    const tooltip = id ? tooltips.get(id) ?? '' : '';
    const countMatch = tooltip.match(/^([\d,]+)\s+contribution/);
    const count = countMatch
      ? Number(countMatch[1].replace(/,/g, ''))
      : tooltip.startsWith('No contribution')
        ? 0
        : null;

    if (count === null) continue;
    days.push({ date, count, level: Math.min(4, Math.max(0, level)) });
  }

  return days;
};

const fetchFromGitHub = async (username: string): Promise<ContributionDay[]> => {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`,
    {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; RaulLizePortfolio/1.0)',
        Accept: 'text/html'
      },
      next: { revalidate: CACHE_SECONDS }
    }
  );

  if (!response.ok) throw new Error(`GitHub contributions request failed: ${response.status}`);
  const days = parseGitHubContributions(await response.text());
  if (!days.length) throw new Error('GitHub contributions not found in HTML');
  return days;
};

const fetchFromFallback = async (username: string): Promise<ContributionDay[]> => {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    { next: { revalidate: CACHE_SECONDS } }
  );

  if (!response.ok) throw new Error(`Fallback contributions request failed: ${response.status}`);
  const data = (await response.json()) as {
    contributions?: Array<{ date: string; count?: number | string; level?: number | string }>;
  };
  const days = Array.isArray(data?.contributions) ? data.contributions : [];
  if (!days.length) throw new Error('Fallback contributions not found');
  return days.map(day => ({
    date: day.date,
    count: Number(day.count) || 0,
    level: Math.min(4, Math.max(0, Number(day.level) || 0))
  }));
};

const buildRange = (availableDays: ContributionDay[], months: number): ContributionSnapshot => {
  const now = new Date();
  const todayIso = toIsoDate(now);
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - months, now.getUTCDate()));

  // Align the start to Sunday so the calendar forms full week columns.
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const byDate = new Map(availableDays.map(day => [day.date, day]));
  const days: ContributionDay[] = [];
  const cursor = new Date(start);

  while (toIsoDate(cursor) <= todayIso) {
    const date = toIsoDate(cursor);
    const day = byDate.get(date);
    days.push({
      date,
      count: day ? day.count : 0,
      level: day ? day.level : 0
    });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  let total = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let currentStreak = 0;
  const monthTotals = new Map<string, number>();

  days.forEach(day => {
    total += day.count;
    const monthKey = day.date.slice(0, 7);
    monthTotals.set(monthKey, (monthTotals.get(monthKey) ?? 0) + day.count);
    if (day.count > 0) {
      activeDays += 1;
      currentStreak += 1;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else {
      currentStreak = 0;
    }
  });

  const bestMonthEntry = [...monthTotals.entries()].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];

  return {
    username: portfolioConfig.githubUsername,
    months,
    startDate: toIsoDate(start),
    endDate: todayIso,
    total,
    activeDays,
    longestStreak,
    bestMonth: { key: bestMonthEntry[0], count: bestMonthEntry[1] },
    days
  };
};

export async function GET(): Promise<Response> {
  const username = portfolioConfig.githubUsername;
  const rawMonths = Number(portfolioConfig.contributionMonths);
  const months = Number.isFinite(rawMonths) ? Math.min(12, Math.max(1, Math.round(rawMonths))) : 6;

  try {
    let availableDays: ContributionDay[];
    try {
      availableDays = await fetchFromGitHub(username);
    } catch {
      availableDays = await fetchFromFallback(username);
    }

    const payload = buildRange(availableDays, months);
    return Response.json(payload, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`
      }
    });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
