"use client";

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { useTranslation } from '@/i18n/useTranslation';
import DecryptedText from '@/components/ui/DecryptedText';
import FadeIn from '@/components/ui/FadeIn';
import GradientText from '@/components/ui/GradientText';
import { portfolioConfig } from '@/config/portfolio';
import { linkedinPosts } from '@/config/linkedinPosts';

const LEVEL_CLASSES = [
  'bg-gray-800/70',
  'bg-primary-900',
  'bg-primary-700',
  'bg-primary-500',
  'bg-accent-400'
];

const MONTHS_SHORT = {
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionsData {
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

type ContributionsState =
  | { status: 'loading'; data: null }
  | { status: 'ready'; data: ContributionsData }
  | { status: 'error'; data: null };

const formatDate = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`));

const LoadingState = ({ label }: { label: string }) => (
  <div aria-busy="true" aria-live="polite" className="animate-pulse">
    <span className="sr-only">{label}</span>
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="space-y-3">
        <div className="h-12 w-36 rounded-lg bg-gray-800/70 sm:h-14" />
        <div className="h-4 w-48 rounded bg-gray-800/50" />
      </div>
      <div className="h-9 w-36 rounded-full bg-gray-800/50" />
    </div>
    <div className="mt-6 flex gap-8">
      <div className="space-y-2">
        <div className="h-3 w-20 rounded bg-gray-800/50" />
        <div className="h-6 w-12 rounded bg-gray-800/70" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-24 rounded bg-gray-800/50" />
        <div className="h-6 w-16 rounded bg-gray-800/70" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-24 rounded bg-gray-800/50" />
        <div className="h-6 w-24 rounded bg-gray-800/70" />
      </div>
    </div>
    <div className="mt-6 border-t border-gray-800/70 pt-5">
      <div className="h-[76px] w-full max-w-[590px] rounded-lg bg-gray-800/40" />
      <div className="mt-7 h-[70px] w-full max-w-[590px] rounded-lg bg-gray-800/30" />
    </div>
  </div>
);

const GitHubContributions = () => {
  const { t, language } = useTranslation();
  const [state, setState] = useState<ContributionsState>({ status: 'loading', data: null });
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  const locale = language === 'en-US' ? 'en-US' : 'pt-BR';
  const langKey: 'pt' | 'en' = language === 'en-US' ? 'en' : 'pt';
  const months = Number(portfolioConfig.contributionMonths) || 12;
  const withMonths = (key: string) => t(key).replace('{months}', String(months));
  const formatNumber = (value: number) => new Intl.NumberFormat(locale).format(value);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/github-contributions')
      .then(response => {
        if (!response.ok) throw new Error('Contributions request failed');
        return response.json();
      })
      .then(payload => {
        if (!cancelled) setState({ status: 'ready', data: payload });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', data: null });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const data = state.data;

  const weeks = useMemo(() => {
    const days = data?.days ?? [];
    const result: ContributionDay[][] = [];
    for (let index = 0; index < days.length; index += 7) {
      result.push(days.slice(index, index + 7));
    }
    return result;
  }, [data]);

  const monthly = useMemo(() => {
    const days = data?.days;
    if (!days?.length) return [];

    const totals = new Map();
    days.forEach(day => {
      const key = day.date.slice(0, 7);
      totals.set(key, (totals.get(key) ?? 0) + day.count);
    });

    const end = new Date(`${data.endDate}T12:00:00Z`);
    const shortMonths = MONTHS_SHORT[langKey];
    const result: Array<{ key: string; label: string; fullLabel: string; count: number }> = [];

    for (let offset = 11; offset >= 0; offset -= 1) {
      const date = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - offset, 1));
      const key = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
      result.push({
        key,
        label: shortMonths[date.getUTCMonth()],
        fullLabel: new Intl.DateTimeFormat(locale, {
          month: 'long',
          year: 'numeric',
          timeZone: 'UTC'
        }).format(date),
        count: totals.get(key) ?? 0
      });
    }

    return result;
  }, [data, langKey, locale]);

  const maxMonthly = Math.max(1, ...monthly.map((month: { count: number }) => month.count));

  const describeDay = (day: ContributionDay) => {
    const date = formatDate(day.date, locale);
    if (day.count === 0) return t('contributionsDayZero').replace('{date}', date);
    if (day.count === 1) return t('contributionsDayOne').replace('{date}', date);
    return t('contributionsDayMany')
      .replace('{count}', formatNumber(day.count))
      .replace('{date}', date);
  };

  const bestMonthLabel = data?.bestMonth?.key
    ? (() => {
        const [year, month] = data.bestMonth.key.split('-');
        return `${MONTHS_SHORT[langKey][Number(month) - 1]} ${year}`;
      })()
    : '';

  const hoverText = hovered ? describeDay(hovered) : t('contributionsHoverHint');
  const ariaLabel = data
    ? t('contributionsAria')
        .replace('{total}', formatNumber(data.total))
        .replace('{active}', formatNumber(data.activeDays))
        .replace('{streak}', formatNumber(data.longestStreak))
    : t('contributionsLoading');

  const cardClass =
    'relative flex flex-col overflow-hidden rounded-[20px] border border-gray-800/80 bg-gradient-to-b from-gray-900/70 to-gray-950/90 p-5 shadow-[0_30px_80px_-50px_rgba(0,0,0,0.9)] sm:p-7';

  return (
    <section
      id="contributions"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-gray-900 to-black"
    >
      <div className="container-wrapper relative">
        <FadeIn direction="up">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading">
              <GradientText
                colors={["#1d4ed8", "#3b82f6", "#22d3ee", "#1d4ed8"]}
                animationSpeed={2.5}
              >
                {t('contributionsTitle')}
              </GradientText>
            </h2>
            <div className="text-lg md:text-xl font-medium text-gray-300 responsive-text">
              <DecryptedText
                key={t('contributionsDescription')}
                text={t('contributionsDescription')}
                speed={60}
                maxIterations={10}
                sequential={true}
                revealDirection="start"
                animateOn="view"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="up" delay={0.2}>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] xl:items-stretch xl:gap-6">
              <article className={cardClass}>
                <div
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                  style={{
                    background: 'radial-gradient(420px circle at 12% 0%, rgba(56, 189, 248, 0.08), transparent 58%)'
                  }}
                />
                <div className="relative flex flex-1 flex-col">
                  {state.status === 'loading' && <LoadingState label={t('contributionsLoading')} />}

                  {state.status === 'error' && (
                    <div
                      className="flex flex-1 flex-col items-start justify-center gap-4 sm:flex-row sm:items-center sm:justify-between"
                      role="status"
                    >
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Github className="h-5 w-5 shrink-0 text-gray-500" aria-hidden="true" />
                        <span>{t('contributionsError')}</span>
                      </div>
                      <a
                        href={`https://github.com/${portfolioConfig.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-700/70 bg-gray-900/60 px-4 py-2 font-mono text-[11px] text-gray-300 transition-colors hover:border-primary-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/50"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        {t('contributionsProfileLink')}
                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  {state.status === 'ready' && data && (
                    <>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-heading text-5xl font-bold leading-none tracking-[-0.035em] text-white sm:text-6xl">
                            {formatNumber(data.total)}
                          </p>
                          <p className="mt-3 max-w-[280px] text-[15px] leading-relaxed text-gray-400">
                            {withMonths('contributionsTotalLabel')}
                          </p>
                        </div>
                        <a
                          href={`https://github.com/${portfolioConfig.githubUsername}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-gray-700/70 bg-gray-900/60 px-3.5 py-2 font-mono text-[10.5px] text-gray-300 transition-colors hover:border-primary-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/50"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          @{data.username}
                          <ArrowUpRight className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
                        </a>
                      </div>

                      <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
                        <div>
                          <dt className="text-xs text-gray-500">{t('contributionsActiveDays')}</dt>
                          <dd className="mt-1 font-heading text-xl font-semibold leading-none text-white">
                            {formatNumber(data.activeDays)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-gray-500">{t('contributionsLongestStreak')}</dt>
                          <dd className="mt-1 font-heading text-xl font-semibold leading-none text-white">
                            {formatNumber(data.longestStreak)}{' '}
                            <small className="font-sans text-xs font-normal text-gray-400">
                              {t('contributionsDaysUnit')}
                            </small>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-gray-500">{t('contributionsBestMonth')}</dt>
                          <dd className="mt-1 font-heading text-xl font-semibold leading-none text-white">
                            {bestMonthLabel}{' '}
                            <small className="ml-1 font-sans text-xs font-normal text-gray-400">
                              {t('contributionsBestMonthValue').replace(
                                '{count}',
                                formatNumber(data.bestMonth?.count ?? 0)
                              )}
                            </small>
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 border-t border-gray-800/70 pt-5">
                        <div className="overflow-x-auto pb-1">
                          <div
                            className="flex w-max gap-[2px]"
                            role="img"
                            aria-label={ariaLabel}
                          >
                            {weeks.map((week, weekIndex) => (
                              <div key={weekIndex} className="flex flex-col gap-[2px]">
                                {week.map(day => (
                                  <div
                                    key={day.date}
                                    title={describeDay(day)}
                                    onMouseEnter={() => setHovered(day)}
                                    onMouseLeave={() => setHovered(null)}
                                    className={`h-[9px] w-[9px] rounded-[2px] transition-colors duration-150 hover:outline hover:outline-1 hover:outline-white/55 ${
                                      LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                                    }`}
                                  />
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <p
                            className="min-h-[1.2em] font-mono text-[10px] text-gray-500"
                            aria-live="polite"
                          >
                            {hoverText}
                          </p>
                          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-gray-500">
                            <span>{t('contributionsLegendLess')}</span>
                            <div className="flex items-center gap-[3px]">
                              {LEVEL_CLASSES.map((levelClass, index) => (
                                <span
                                  key={index}
                                  className={`h-[10px] w-[10px] rounded-[2px] ${levelClass}`}
                                />
                              ))}
                            </div>
                            <span>{t('contributionsLegendMore')}</span>
                          </div>
                        </div>
                      </div>

                      {monthly.length > 0 && (
                        <div className="mt-4 border-t border-gray-800/60 pt-4">
                          <div className="mb-3 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-gray-500">
                            <span>{t('contributionsMonthlyTitle')}</span>
                            <span className="text-gray-600">
                              {withMonths('contributionsMonthlyRange')}
                            </span>
                          </div>
                          <div className="flex h-[82px] items-stretch gap-2">
                            {monthly.map(month => (
                              <div
                                key={month.key}
                                className="group/month flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
                                title={`${month.fullLabel} · ${t('contributionsBestMonthValue').replace(
                                  '{count}',
                                  formatNumber(month.count)
                                )}`}
                              >
                                <div className="flex min-h-0 w-full flex-1 items-end">
                                  <div
                                    className="min-h-[4px] w-full rounded-b-[2px] rounded-t-[4px] opacity-80 transition-opacity group-hover/month:opacity-100"
                                    style={{
                                      height: `${Math.max(
                                        6,
                                        Math.round((month.count / maxMonthly) * 100)
                                      )}%`,
                                      background: 'linear-gradient(180deg, #22d3ee, #2563eb)'
                                    }}
                                  />
                                </div>
                                <span className="font-mono text-[8px] text-gray-500">
                                  {month.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>

              <aside className={cardClass}>
                <div className="relative flex flex-1 flex-col">
                  <div className="mb-4">
                    <h3 className="mb-1 font-heading text-lg font-semibold tracking-[-0.01em] text-white">
                      {t('linkedinPostsTitle')}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-400">
                      {t('linkedinPostsSubtitle')}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col gap-3">
                    {linkedinPosts.map(post => {
                      const tag = post.tag[langKey];
                      const date = post.date[langKey];
                      const title = post.title[langKey];
                      const excerpt = post.excerpt[langKey];
                      const attribution = post.attribution ? post.attribution[langKey] : null;

                      return (
                        <a
                          key={post.url}
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 flex-col gap-2 rounded-[14px] border border-gray-800/80 bg-gray-900/40 p-3.5 transition-colors hover:border-primary-500/35 hover:bg-gray-900/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/50"
                        >
                          <span className="flex items-center justify-between gap-2.5 font-mono text-[9px] text-gray-500">
                            <span className="inline-flex items-center rounded-full border border-accent-400/25 bg-accent-400/5 px-2 py-0.5 uppercase tracking-[0.08em] text-accent-300">
                              {tag}
                            </span>
                            <span>{date}</span>
                          </span>
                          <strong className="block font-heading text-[14.5px] font-semibold leading-[1.28] tracking-[-0.01em] text-white">
                            {title}
                          </strong>
                          <p className="text-[11.5px] leading-relaxed text-gray-400">{excerpt}</p>
                          {attribution && (
                            <span className="font-mono text-[8.5px] text-gray-600">
                              {attribution}
                            </span>
                          )}
                          <span className="mt-auto inline-flex items-center gap-1 font-mono text-[9.5px] text-primary-300">
                            {t('linkedinPostCta')}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </span>
                        </a>
                      );
                    })}
                  </div>

                  <a
                    href={portfolioConfig.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-2.5 font-mono text-[10px] tracking-[0.04em] text-primary-100 transition-colors hover:border-accent-400/50 hover:bg-accent-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/50"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('linkedinFollow')}
                    <ArrowUpRight className="h-3.5 w-3.5 text-primary-300" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default GitHubContributions;
