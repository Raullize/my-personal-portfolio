// Posts shown in the "Building in public" section. Update when publishing a new one.
export interface LocalizedText {
  pt: string;
  en: string;
}

export interface LinkedInPost {
  url: string;
  tag: LocalizedText;
  date: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  attribution?: LocalizedText;
}

export const linkedinPosts: LinkedInPost[] = [
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7520811080596738048/',
    tag: { pt: 'CareFlow', en: 'CareFlow' },
    date: { pt: 'há 2 meses', en: '2 months ago' },
    title: {
      pt: '3º lugar na 10ª CharCode com o CareFlow',
      en: '3rd place at the 10th CharCode with CareFlow',
    },
    excerpt: {
      pt: 'Calendário operacional para prazos oncológicos, com IA que sugere e equipe que confirma.',
      en: 'An operational calendar for oncology deadlines, with AI suggesting and the team confirming.',
    },
  },
  {
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7506063034105167872/',
    tag: { pt: 'MOCITEC', en: 'MOCITEC' },
    date: { pt: 'há 3 meses', en: '3 months ago' },
    title: {
      pt: 'ContaComigo entre os finalistas da MOCITEC 2026',
      en: 'ContaComigo as a finalist at MOCITEC 2026',
    },
    excerpt: {
      pt: 'Projeto orientado por Everton Oliveira Fernandes, com Open Finance, IA e dados sintéticos da Pluggy.',
      en: 'Project mentored by Everton Oliveira Fernandes, with Open Finance, AI, and synthetic Pluggy data.',
    },
    attribution: {
      pt: 'Post de Everton Oliveira Fernandes',
      en: 'Post by Everton Oliveira Fernandes',
    },
  },
];

export default linkedinPosts;
