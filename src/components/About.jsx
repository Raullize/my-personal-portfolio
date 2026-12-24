"use client";

import { useTranslation } from '@/i18n/useTranslation';
import DecryptedText from '@/components/ui/DecryptedText';
import FadeIn from '@/components/ui/FadeIn';
import GradientText from '@/components/ui/GradientText';
import LogoLoop from '@/components/ui/LogoLoop';

const techRows = [
  {
    titleKey: 'techCategoryBackend',
    duration: 42,
    items: [
      { name: '.NET', icon: 'dotnet', brand: '#512BD4' },
      { name: 'DynamoDB', icon: 'dynamodb', brand: '#527FFF' },
      { name: 'Flask', icon: 'flask', brand: '#3BABC3' },
      { name: 'Java', icon: 'openjdk', brand: '#F89820' },
      { name: 'MongoDB', icon: 'mongodb', brand: '#47A248' },
      { name: 'MySQL', icon: 'mysql', brand: '#4479A1' },
      { name: 'NestJS', icon: 'nestjs', brand: '#E0234E' },
      { name: 'Node.js', icon: 'nodedotjs', brand: '#5FA04E' },
      { name: 'PostgreSQL', icon: 'postgresql', brand: '#4169E1' },
      { name: 'Prisma', icon: 'prisma', brand: '#7C8CF8' },
      { name: 'Python', icon: 'python', brand: '#3776AB' },
      { name: 'Redis', icon: 'redis', brand: '#FF4438' },
      { name: 'Spring Boot', icon: 'springboot', brand: '#6DB33F' }
    ]
  },
  {
    titleKey: 'techCategoryFrontend',
    duration: 38,
    reverse: true,
    items: [
      { name: 'Docker', icon: 'docker', brand: '#6172FF' },
      { name: 'Git', icon: 'git', brand: '#F03C2E' },
      { name: 'GitFlow', brand: '#F05032' },
      { name: 'GitHub', icon: 'github', brand: '#E2E8F0' },
      { name: 'JavaScript', icon: 'javascript', brand: '#F7DF1E' },
      { name: 'Linux', icon: 'linux', brand: '#FCC624' },
      { name: 'Next.js', icon: 'nextdotjs', brand: '#F8FAFC' },
      { name: 'React', icon: 'react', brand: '#61DAFB' },
      { name: 'Tailwind CSS', icon: 'tailwindcss', brand: '#06B6D4' },
      { name: 'TypeScript', icon: 'typescript', brand: '#3178C6' }
    ]
  },
  {
    titleKey: 'techCategoryCloud',
    duration: 40,
    items: [
      { name: 'AWS', icon: 'aws', brand: '#FF9900', wide: true },
      { name: 'Azure DevOps', icon: 'azuredevops', brand: '#4796E3' },
      { name: 'CloudWatch', icon: 'cloudwatch', brand: '#FF4F8B' },
      { name: 'Gemini', icon: 'googlegemini', brand: '#8E75B2' },
      { name: 'Grafana', icon: 'grafana', brand: '#F46800' },
      { name: 'Kubernetes', icon: 'kubernetes', brand: '#326CE5' },
      { name: 'Loki', icon: 'loki', brand: '#F5A623' },
      { name: 'OpenCode', icon: 'opencode', brand: '#38BDF8' },
      { name: 'Prometheus', icon: 'prometheus', brand: '#E6522C' },
      { name: 'SQS', icon: 'sqs', brand: '#FF4F8B' }
    ]
  }
];

const About = () => {
  const { t } = useTranslation();

  return (
    <section id={t('about').toLowerCase()} className="section-padding bg-gradient-to-b from-gray-900 to-black">
      <div className="container-wrapper">
        <div className="max-w-5xl mx-auto">
          <FadeIn direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading">
                <GradientText
                  colors={["#1d4ed8", "#3b82f6", "#22d3ee", "#1d4ed8"]}
                  animationSpeed={2.5}
                >
                  {t('aboutTitle')}
                </GradientText>
              </h2>
              <div className="text-lg md:text-xl font-medium text-gray-300 responsive-text">
                <DecryptedText
                  key={t('aboutSubtitle')}
                  text={t('aboutSubtitle')}
                  speed={60}
                  maxIterations={10}
                  sequential={true}
                  revealDirection="start"
                  animateOn="view"
                />
              </div>
            </div>
          </FadeIn>
          
          <div className="space-y-6 text-gray-300 leading-relaxed">
            <FadeIn direction="up" delay={0.2}>
              <p className="text-lg responsive-text">
                {t('aboutIntro')}
              </p>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.3}>
              <div className="text-lg responsive-text">
                <p className="mb-3">{t('experienceTitle')}</p>
                <ul className="space-y-2 ml-6 list-disc">
                  <li><span className="font-medium text-primary-400">{t('frontendSkills').split(':')[0]}:</span> {t('frontendSkills').split(':')[1]}</li>
                  <li><span className="font-medium text-primary-400">{t('backendSkills').split(':')[0]}:</span> {t('backendSkills').split(':')[1]}</li>
                  <li><span className="font-medium text-primary-400">{t('databaseSkills').split(':')[0]}:</span> {t('databaseSkills').split(':')[1]}</li>
                  <li><span className="font-medium text-primary-400">{t('devopsSkills').split(':')[0]}:</span> {t('devopsSkills').split(':')[1]}</li>
                  <li><span className="font-medium text-primary-400">{t('versioningSkills').split(':')[0]}:</span> {t('versioningSkills').split(':')[1]}</li>
                </ul>
              </div>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.4}>
              <p className="text-lg responsive-text">
                {t('additionalSkills')}
              </p>
            </FadeIn>
            
            <FadeIn direction="up" delay={0.5}>
              <p className="text-lg responsive-text">
                {t('professionalProfile')}
              </p>
            </FadeIn>
          </div>
          
          <FadeIn direction="up" delay={0.6}>
            <div className="mt-12 pt-8 border-t border-gray-800">
              <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-3 font-heading">
                  <GradientText
                    colors={["#1d4ed8", "#3b82f6", "#22d3ee", "#1d4ed8"]}
                    animationSpeed={2.5}
                  >
                    {t('technologies')}
                  </GradientText>
                </h3>
                <div className="text-base md:text-lg font-medium text-gray-300 responsive-text">
                  <DecryptedText
                    key={t('techStackSubtitle')}
                    text={t('techStackSubtitle')}
                    speed={60}
                    maxIterations={10}
                    sequential={true}
                    revealDirection="start"
                    animateOn="view"
                  />
                </div>
              </div>

              <div className="space-y-7">
                {techRows.map((row, index) => (
                  <LogoLoop
                    key={row.titleKey}
                    index={index}
                    label={t(row.titleKey)}
                    items={row.items}
                    duration={row.duration}
                    reverse={row.reverse}
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
