export type ProjectLink = {
  label: string;
  url: string;
};

export type FreelanceProjectImages =
  | [string]
  | [string, string]
  | [string, string, string]
  | [string, string, string, string]
  | [string, string, string, string, string];

export type FreelanceProject = {
  name: string;
  currentName?: string;
  description: string;
  images: FreelanceProjectImages;
  imageBackgroundColor: string;
  period?: string;
  type: string;
  technologies: string[];
  links: ProjectLink[];
};

export type PrincipalProject = {
  name: string;
  subtitle: string;
  description: string;
  highlights: string[];
  previews: PrincipalProjectPreview[];
  features: PrincipalProjectFeature[];
  closingSections: PrincipalProjectClosingSection[];
  demoQrCode?: string;
  period?: string;
  type: string;
  technologies: string[];
  links: ProjectLink[];
};

export type PrincipalProjectPreview = {
  id: string;
  image: string;
  imageAlt: string;
};

export type PrincipalProjectFeature = {
  id: string;
  title: string;
  description?: string;
  details: PrincipalProjectFeatureDetail[];
  image: string;
  imageAlt: string;
};

export type PrincipalProjectFeatureDetail = {
  label: string;
  description: string;
};

export type PrincipalProjectClosingSection = {
  label: string;
  title: string;
  description: string;
};

export type ComplementaryMission = {
  name: string;
  description: string;
  links: ProjectLink[];
};

export type PersonalProject = {
  name: string;
  title?: string;
  description: string;
  image?: string;
  cardImage?: string;
  containCardImage?: boolean;
  repositoryUrl?: string;
  projectUrl?: string;
  technologies: string[];
};

export type OverviewItem = {
  title: string;
  description?: string;
  technologies?: string[];
};
