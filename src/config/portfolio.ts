export interface PortfolioConfig {
  openToWork: boolean;
  githubUsername: string;
  linkedinUrl: string;
  contributionMonths: number;
}

// General portfolio settings.
export const portfolioConfig: PortfolioConfig = {
  // true: final section shows you're open to opportunities; false: contact info only.
  openToWork: false,

  // GitHub username shown in the "Building in public" section.
  githubUsername: 'Raullize',

  // LinkedIn profile linked from the "Building in public" section.
  linkedinUrl: 'https://linkedin.com/in/raullizeteixeira/',

  // Number of months shown in the contributions graph (1-12).
  contributionMonths: 12,
};

export default portfolioConfig;
