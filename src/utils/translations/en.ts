import type { Translation } from '../interfaces';

export const en = {
  navigation: 'Main navigation',
  skip: 'Skip to content',
  backToTop: 'Back to top',
  how: 'How it works',
  toolkit: 'The toolkit',
  language: 'Language',
  light: 'Switch to light mode',
  dark: 'Switch to dark mode',
  start: 'Get started',
  heroFirst: 'Great ideas',
  heroSecond: 'deserve',
  heroAccent: 'a better flow.',
  heroDescription:
    'From the first idea to the finished product, Nexo AI brings your workflow together with reusable agents and skills for GitHub Copilot.',
  exploreGithub: 'Explore on GitHub',
  less: 'Less switching.',
  more: 'More building.',
  ideaDescription:
    'Good work happens when the pieces fit together. Nexo AI gives Copilot a repeatable way to move from a clear plan to thoughtful execution.',
  cards: {
    orchestrator: {
      title: 'Start with clarity.',
      text: 'The Orchestrator helps shape the request, plan the work, and delegate focused tasks.',
      link: 'Meet the Orchestrator',
    },
    executor: {
      title: 'Make ideas real.',
      text: 'The Executor works from a scoped handoff, makes focused changes, and checks the result.',
      link: 'Meet the Executor',
    },
    skills: {
      title: 'Keep your rhythm.',
      text: 'Reusable skills bring consistency to the everyday moments, from branches to pull requests.',
      link: 'Explore the skills',
    },
  },
  builtWay: 'Built for the way',
  alreadyWork: 'you already work.',
  toolkitDescription:
    'Nexo AI is a collection of reusable instructions, not another app to manage. Bring it into your Copilot workflow and make the process your own.',
  exploreRepo: 'Explore the repository',
  items: [
    ['Agents', 'Clear roles for planning and execution'],
    ['Skills', 'Repeatable workflows for everyday work'],
    ['Evaluators', 'Scenario-based checks for human review'],
  ],
  ready: 'Ready to find',
  flow: 'your flow?',
  closing: 'Bring your next idea to life with a workflow that fits together.',
  footer: 'AI tools for a more connected development workflow.',
  connected: 'CONNECTED BY DESIGN',
  think: '01 / THINK',
  create: '02 / CREATE',
  refine: '03 / REFINE',
  connectedWorkflow: 'ONE CONNECTED WORKFLOW',
  visualPlan: 'Plan',
  visualBuild: 'Build',
  visualReview: 'Review',
  pageTitle: 'Nexo AI — Find your flow',
} as const satisfies Translation;
