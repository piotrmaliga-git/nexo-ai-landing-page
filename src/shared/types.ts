export type Language = 'en' | 'pl';

export type Theme = 'dark' | 'light';

export interface FeatureContent {
  title: string;
  text: string;
  link: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ToolchainContent {
  name: string;
  text: string;
}

export interface Translation {
  navigation: string;
  skip: string;
  backToTop: string;
  how: string;
  faq: string;
  toolkit: string;
  contact: string;
  contactTitle: string;
  contactDescription: string;
  contactEmail: string;
  contactSubject: string;
  contactMessage: string;
  contactEmailPlaceholder: string;
  contactSubjectPlaceholder: string;
  contactMessagePlaceholder: string;
  contactSend: string;
  contactUnavailable: string;
  contactInvalidFields: string;
  contactFieldRequired: string;
  contactInvalidEmail: string;
  contactSending: string;
  contactSuccess: string;
  contactError: string;
  contactDismissNotification: string;
  language: string;
  openNavigation: string;
  closeNavigation: string;
  light: string;
  dark: string;
  start: string;
  heroFirst: string;
  heroSecond: string;
  heroAccent: string;
  heroDescription: string;
  exploreGithub: string;
  less: string;
  more: string;
  ideaDescription: string;
  cards: {
    readonly orchestrator: FeatureContent;
    readonly executor: FeatureContent;
    readonly skills: FeatureContent;
  };
  faqTitle: string;
  faqSubtitle: string;
  faqItems: readonly FaqItem[];
  builtWay: string;
  alreadyWork: string;
  toolkitDescription: string;
  toolchainTitle: string;
  toolchainSubtitle: string;
  toolchainDescription: string;
  toolchainItems: {
    readonly copilot: ToolchainContent;
    readonly openspec: ToolchainContent;
    readonly github: ToolchainContent;
    readonly playwright: ToolchainContent;
    readonly devtools: ToolchainContent;
  };
  exploreRepo: string;
  items: readonly [readonly [string, string], readonly [string, string], readonly [string, string]];
  ready: string;
  flow: string;
  closing: string;
  footer: string;
  connected: string;
  think: string;
  create: string;
  refine: string;
  connectedWorkflow: string;
  visualPlan: string;
  visualBuild: string;
  visualReview: string;
  workflowDescription: string;
  pageTitle: string;
}

export interface ContentProps {
  content: Translation;
}

export interface LabelProps {
  label: string;
}

export interface HeaderProps extends ContentProps {
  language: Language;
  theme: Theme;
  onLanguageChange: (language: Language) => void;
  onThemeChange: () => void;
}

export interface LanguageSwitcherProps extends LabelProps {
  language: Language;
  onChange: (language: Language) => void;
}

export interface Preferences {
  language: Language;
  theme: Theme;
  changeLanguage: (language: Language) => void;
  changeTheme: () => void;
}
