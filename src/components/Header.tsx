"use client";

import { useTranslation } from '@/i18n/useTranslation';
import LanguageToggle from '@/components/LanguageToggle';
import FadeIn from '@/components/ui/FadeIn';
import GradientText from '@/components/ui/GradientText';
import GradientASCII from '@/components/ui/GradientASCII';
import ShinyText from '@/components/ui/ShinyText';

import { ChevronsDown } from 'lucide-react';

const GRADIENT_COLORS = ['#1d4ed8', '#3b82f6', '#22d3ee', '#a5d8ff'];
const BINARY_CHARACTERS = ' 01';

const Header = () => {
  const { t } = useTranslation();


  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-12 bg-gradient-to-b from-black to-gray-900 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <GradientASCII
          colors={GRADIENT_COLORS}
          shape="horizon"
          characters={BINARY_CHARACTERS}
          cellSize={18}
          density={0.62}
          glyphOpacity={0.58}
          glow={0.14}
          softness={0.7}
          flow={0.45}
          speed={0.4}
          gradientOpacity={0.7}
          grain={0.06}
          flicker={0.15}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="none"
          intro={false}
          dpr={1.5}
        />
      </div>

      <div
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(3,7,18,0.35)_0%,rgba(3,7,18,0.35)_45%,rgba(3,7,18,0.85)_100%)]"
        aria-hidden="true"
      />

      <div
        className="absolute inset-x-0 bottom-0 z-[2] h-32 pointer-events-none bg-gradient-to-t from-gray-900 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-10">
        <FadeIn direction="down" delay={0.2} duration={0.5} forceVisible={true} className="block">
          <LanguageToggle />
        </FadeIn>
      </div>

      <div className="relative z-10 container-wrapper flex flex-col items-center">
        <FadeIn direction="down" delay={0.2} duration={0.7} className="mb-4">
          <ShinyText
            text={t('jobTitle')}
            className="text-xl md:text-2xl font-medium tracking-widest"
            color="#bfdbfe"
            shineColor="#ffffff"
            speed={3.5}
            shineWidth={35}
            softness={0.8}
            glow={0.15}
          />
        </FadeIn>

        <FadeIn direction="up" delay={0.4} duration={0.8}>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-8 font-heading sm:whitespace-nowrap">
            <GradientText
              colors={["#93c5fd", "#38bdf8", "#22d3ee", "#60a5fa"]}
              animationSpeed={2.5}
            >
              Raul Lize Teixeira
            </GradientText>
          </h1>
        </FadeIn>

        <FadeIn direction="up" delay={0.8} duration={0.7}>
          <p className="responsive-text text-lg md:text-xl text-gray-300 leading-relaxed">
            {t('tagline')}
          </p>
        </FadeIn>

        <FadeIn direction="up" delay={1} duration={0.7}>
          <div className="mt-12">
            <a
              href={`#${t('about').toLowerCase()}`}
              className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-colors duration-300"
              aria-label={t('seeMore')}
            >
              <ChevronsDown className="h-6 w-6 animate-bounce-slow" />
            </a>
          </div>
        </FadeIn>
      </div>
    </header>
  );
};

export default Header;
