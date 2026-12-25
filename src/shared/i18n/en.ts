import type { Translation } from '../types';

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
    "Have an idea, feedback or a question ? We'd love to hear from you. Use the form below to get in touch with Nexo AI.",
  contactEmail: 'Your email',
  contactSubject: 'Subject',
  contactMessage: 'Your message',
  contactEmailPlaceholder: 'mail@example.com',
  contactSubjectPlaceholder: 'Let us know how we can help',
  contactMessagePlaceholder: 'Leave a message',
  contactSend: 'Send message',
  contactUnavailable: 'Sending is unavailable: the EmailJS template ID and public key must be configured.',
  contactInvalidFields: 'Please enter a valid email address and fill in the subject and message.',
  contactFieldRequired: 'This field is required.',
  contactInvalidEmail: 'Please enter a valid email address.',
  contactSending: 'Sending...',
  contactSuccess: 'Your message was sent successfully. Thank you!',
  contactError: 'Your message could not be sent. Please try again.',
  contactDismissNotification: 'Dismiss notification',
  language: 'Language',
  openNavigation: 'Open navigation menu',
  closeNavigation: 'Close navigation menu',
  light: 'Switch to light mode',
  dark: 'Switch to dark mode',
  start: 'Get started',
  heroFirst: 'Great ideas',
  heroSecond: 'deserve',
  heroAccent: 'a better flow',
  heroDescription:
    'Nexo AI is an AI-assisted software development lifecycle toolkit for GitHub Copilot. Connect requirements, specifications, planning, implementation, testing, and review in one workflow.',
  exploreGithub: 'Explore on GitHub',
  less: 'Less switching',
  more: 'More building',
  ideaDescription:
    'Start with requirements and a validated OpenSpec specification. The Orchestrator plans and delegates bounded work, the Executor implements it, and the Orchestrator reviews changes against tests and acceptance criteria.',
  cards: {
    orchestrator: {
      title: 'Start with clarity',
      text: 'The Orchestrator clarifies requirements, checks the OpenSpec gate, plans and delegates work, then reviews the results',
      link: 'Meet the Orchestrator',
    },
    executor: {
      title: 'Make ideas real',
      text: 'The Executor implements an approved, spec-backed handoff, runs focused checks, and reports evidence to the Orchestrator',
      link: 'Meet the Executor',
    },
    skills: {
      title: 'Keep your rhythm',
      text: 'Reusable skills support Git workflows, pull request descriptions, Playwright tests, screenshot evidence, and response style',
      link: 'Explore the skills',
    },
  },
  faqTitle: 'Got questions ?',
  faqSubtitle: 'Here are the answers',
  faqItems: [
    {
      question: 'What is Nexo AI ?',
      answer:
        'Nexo AI is an AI-assisted software development lifecycle (SDLC) toolkit for GitHub Copilot. Its reusable agents and skills connect requirements, specifications, planning, implementation, testing, and review. It provides workflow instructions, not a standalone application.',
    },
    {
      question: 'How do I install it ?',
      answer:
        'Clone the Nexo AI repository and open it in a Copilot session that can run local commands. Paste the installation prompt from the plugin guide, review the proposed setup, and approve it before the installer runs. Windows, macOS, and Linux installers are available; required tools and permissions are listed in the guide. Get started opens those instructions.',
    },
    {
      question: 'What is included ?',
      answer:
        'The plugin includes the Orchestrator and Executor, eight skills, and MCP configuration for read-only GitHub, Playwright, and Chrome DevTools. The installer also sets up TokenEconomizer as a companion plugin. Scenario-based evaluators stay in the repository; they are not installed with the plugin. Tool availability and authentication depend on your Copilot client.',
    },
    {
      question: 'Do the agents need anything from my project ?',
      answer:
        'Supply business and technical documentation in the target project, plus an implementation plan when available. The agents report missing documents and use your request and repository conventions, but missing documents do not waive the specification gate. If OpenSpec is absent, the Orchestrator delegates its setup before preparing and validating a specification.',
    },
    {
      question: 'How does the SDLC workflow work ?',
      answer:
        'For implementation requests, the Orchestrator gathers context, requires a strictly validated OpenSpec change, and plans dependency-aware tasks. The Executor implements bounded handoffs. The Orchestrator integrates the results, reviews the diff, reruns relevant checks, and verifies acceptance criteria. Information-only requests remain answers without implementation changes.',
    },
    {
      question: 'Will installation automatically route my requests ?',
      answer:
        'No. Set up each target repository once using the project setup prompt in the main README. It adds routing instructions that direct implementation requests to the Orchestrator; selecting the Orchestrator yourself also works. The installer only sets up your machine. Client support and trust settings still matter, and automatic routing has been verified in Copilot CLI only.',
    },
    {
      question: 'What do the evaluators check ?',
      answer:
        'They inspect the results of a scenario and flag items for human review. They do not run Copilot, so they cannot prove that an agent was loaded or that a command ran.',
    },
  ],
  builtWay: 'Built for the way',
  alreadyWork: 'you already work',
  toolkitDescription:
    'An instruction-based SDLC toolkit, not another application to manage. Install the plugin in a supported Copilot client, then configure routing in each target repository. Use the repository’s scenario evaluators to inspect outcomes and support human review.',
  toolchainTitle: 'Fits into your',
  toolchainSubtitle: 'toolchain',
  toolchainDescription:
    'Bring specifications, repository context, and browser evidence into the development environment you already use.',
  toolchainItems: {
    copilot: {
      name: 'GitHub Copilot',
      text: 'Hosts Nexo AI agents and skills in a supported Copilot client.',
    },
    openspec: {
      name: 'OpenSpec',
      text: 'Defines and validates specifications before implementation starts.',
    },
    github: {
      name: 'GitHub',
      text: 'Provides read-only repository, issue, and pull request context through MCP.',
    },
    playwright: {
      name: 'Playwright',
      text: 'Explores running interfaces and helps produce browser-test and screenshot evidence.',
    },
    devtools: {
      name: 'Chrome DevTools',
      text: 'Inspects browser console messages, network requests, and performance.',
    },
  },
  exploreRepo: 'Explore the repository',
  items: [
    ['Agents', 'Spec-first planning, implementation, and review'],
    ['Skills', 'Repeatable Git and testing workflows'],
    ['Evaluators', 'Repository-based scenarios for human review'],
  ],
  ready: 'Ready to find',
  flow: 'your flow ?',
  closing: 'Connect your software development lifecycle, from requirements to reviewed changes',
  footer: 'AI-assisted tools for your software development lifecycle',
  connected: 'CONNECTED BY DESIGN',
  think: '01 / THINK',
  create: '02 / CREATE',
  refine: '03 / REFINE',
  connectedWorkflow: 'ONE CONNECTED WORKFLOW',
  visualPlan: 'Plan',
  visualBuild: 'Build',
  visualReview: 'Review',
  workflowDescription:
    'Nexo AI SDLC workflow: define requirements and validate the specification, plan and implement changes, then test and review the results.',
  pageTitle: 'Nexo AI - AI-assisted SDLC toolkit',
} as const satisfies Translation;
