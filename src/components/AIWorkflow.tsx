"use client";

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { RotateCcw } from 'lucide-react';
import { useTranslation } from '@/i18n/useTranslation';
import DecryptedText from '@/components/ui/DecryptedText';
import FadeIn from '@/components/ui/FadeIn';
import GradientText from '@/components/ui/GradientText';

const Folder = dynamic(() => import('@/components/ui/Folder'), { ssr: false });

const NOTE_FILES = ['AGENTS.md', 'skill', 'spec.md', 'plan.md', 'delivery.md', 'commit'];

interface FolderNoteProps {
  file: string;
  title: string;
  sub: string;
  stamp?: string;
  accent?: boolean;
}

const FolderNote = ({ file, title, sub, stamp, accent }: FolderNoteProps) => (
  <div
    className="flex h-full w-full flex-col p-4"
    style={{ backgroundColor: accent ? '#dce8f4' : 'transparent' }}
  >
    <span
      className={`flex items-center gap-1.5 font-mono text-[10px] font-medium ${
        accent ? 'text-[#2362a2]' : 'text-[#3f6289]'
      }`}
    >
      <span
        className={`h-[5px] w-[5px] rounded-[1px] ${
          accent ? 'bg-[#2362a2]/80' : 'bg-[#3f6289]/80'
        }`}
      />
      {file}
    </span>
    <strong className="mt-2.5 block font-heading text-[16px] font-semibold leading-[1.22] tracking-[-0.01em] text-[#0f1f35]">
      {title}
    </strong>
    <span
      className={`mt-1.5 block text-[11px] leading-[1.42] ${
        accent ? 'text-[#4e627a]' : 'text-[#566579]'
      }`}
    >
      {sub}
    </span>
    {stamp && (
      <span className="mt-auto inline-flex w-fit -rotate-3 items-center rounded border-[1.5px] border-primary-600/45 px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.08em] text-primary-700/85">
        {stamp}
      </span>
    )}
  </div>
);

const AIWorkflow = () => {
  const { t } = useTranslation();
  const [folderKey, setFolderKey] = useState(0);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)');
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setOpen(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => setOpen(entry.isIntersecting));
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const notes: FolderNoteProps[] = [
    {
      file: NOTE_FILES[0],
      title: t('aiNoteAgentsTitle'),
      sub: t('aiNoteAgentsSub')
    },
    {
      file: NOTE_FILES[1],
      title: t('aiNoteSkillTitle'),
      sub: t('aiNoteSkillSub')
    },
    {
      file: NOTE_FILES[2],
      title: t('aiNoteSpecTitle'),
      sub: t('aiNoteSpecSub')
    },
    {
      file: NOTE_FILES[3],
      title: t('aiNotePlanTitle'),
      sub: t('aiNotePlanSub')
    },
    {
      file: NOTE_FILES[4],
      title: t('aiNoteDeliveryTitle'),
      sub: t('aiNoteDeliverySub')
    },
    {
      file: NOTE_FILES[5],
      title: t('aiNoteCommitTitle'),
      sub: t('aiNoteCommitSub'),
      stamp: t('aiNoteReviewStamp'),
      accent: true
    }
  ];

  return (
    <section id={t('ai').toLowerCase()} className="section-padding relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute left-1/2 top-8 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(37, 99, 235, 0.28), transparent 65%)' }}
        />
        <div
          className="absolute bottom-0 left-1/2 h-[320px] w-[460px] -translate-x-1/2 rounded-full opacity-25 blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(34, 211, 238, 0.22), transparent 65%)' }}
        />
      </div>

      <div className="container-wrapper relative">
        <div className="mx-auto max-w-4xl">
          <FadeIn direction="up">
            <div className="mb-10 text-center md:mb-14">
              <h2 className="mb-3 font-heading text-3xl font-bold md:text-4xl">
                <GradientText
                  colors={["#1d4ed8", "#3b82f6", "#22d3ee", "#1d4ed8"]}
                  animationSpeed={2.5}
                >
                  {t('aiSectionTitle')}
                </GradientText>
              </h2>
              <div className="responsive-text text-lg font-medium text-gray-300 md:text-xl">
                <DecryptedText
                  key={t('aiSectionDescription')}
                  text={t('aiSectionDescription')}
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
            <div
              ref={stageRef}
              className="flex min-h-[600px] flex-col items-center justify-center pt-16 sm:min-h-[660px] sm:pt-0"
            >
              <Folder
                key={`${folderKey}-${compact ? 'compact' : 'wide'}`}
                label=".opencode"
                color="#2f4f6d"
                paperColor="#eef3f9"
                tabPosition="left"
                size={1.5}
                layout={compact ? 'stack' : 'spread'}
                mode="flap"
                variant="solid"
                theme="dark"
                openOn="click"
                open={open}
                onOpenChange={setOpen}
                zoomOnClick
                draggable
                bounce={0.35}
                speed={1}
                tilt={0.4}
                intro={false}
                closeOnOutsideClick
              >
                {notes.map(note => (
                  <FolderNote key={note.file} {...note} />
                ))}
              </Folder>
            </div>

            <div className="flex flex-col items-center gap-3">
              <p className="text-center font-mono text-[10px] leading-relaxed text-gray-500">
                {t('aiFolderHint')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(true);
                  setFolderKey(key => key + 1);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-700/70 bg-gray-900/60 px-3 py-1 font-mono text-[10px] text-gray-400 transition-colors hover:border-gray-600 hover:text-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400/50"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {t('aiFolderReset')}
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AIWorkflow;
