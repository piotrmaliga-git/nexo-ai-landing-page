import type { Translation } from '../interfaces';

export const en = {
  navigation: 'Main navigation',
  skip: 'Skip to content',
  backToTop: 'Back to top',
  how: 'How it works',
  faq: 'FAQ',
  toolkit: 'The toolkit',
  contact: 'Contact us',
  contactTitle: 'Contact us',
  contactDescription:
    "Have an idea, feedback or a question? We'd love to hear from you. Use the form below to get in touch with Nexo AI.",
  contactEmail: 'Your email',
  contactSubject: 'Subject',
  contactMessage: 'Your message',
  contactEmailPlaceholder: 'mail@example.com',
  contactSubjectPlaceholder: 'Let us know how we can help',
  contactMessagePlaceholder: 'Leave a message...',
  contactSend: 'Send message',
  contactUnavailable: 'Message sending is not configured yet.',
  language: 'Language',
  openNavigation: 'Open navigation menu',
  closeNavigation: 'Close navigation menu',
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
  faqTitle: 'Got questions?',
  faqSubtitle: 'Here are the answers.',
  faqItems: [
    {
      question: 'What is Nexo AI?',
      answer:
        'A collection of reusable GitHub Copilot agents, skills, and scenario-based evaluators for AI-assisted software development. It is a toolkit of instructions, not an application.',
    },
    {
      question: 'How do I install it?',
      answer:
        'Run the one-shot installer from the plugin guide. It works on Windows, Linux, and macOS. Use the Get started button on this page to open the instructions.',
    },
    {
      question: 'What is included?',
      answer:
        'Two agents: the Orchestrator plans and delegates work, and the Executor implements it. Skills cover Git, pull request descriptions, Playwright tests and screenshots, and response style.',
    },
    {
      question: 'Do the agents need anything from my project?',
      answer:
        'They look for project documents such as an implementation plan and technical requirements. If those are missing, they say so and continue from your request and your repository conventions.',
    },
    {
      question: 'What do the evaluators check?',
      answer:
        'They inspect the results of a scenario and flag items for human review. They do not run Copilot, so they cannot prove that an agent was loaded or that a command ran.',
    },
  ],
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
  pageTitle: 'Nexo AI - Find your flow',
} as const satisfies Translation;
