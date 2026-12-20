import type { Translation } from '../interfaces';

export const pl = {
  navigation: 'Nawigacja główna',
  skip: 'Przejdź do treści',
  backToTop: 'Wróć na górę',
  how: 'Jak to działa',
  toolkit: 'Zestaw narzędzi',
  language: 'Język',
  light: 'Włącz jasny motyw',
  dark: 'Włącz ciemny motyw',
  start: 'Zacznij teraz',
  heroFirst: 'Świetne pomysły',
  heroSecond: 'zasługują na',
  heroAccent: 'płynną realizację.',
  heroDescription:
    'Od pomysłu do gotowego rozwiązania — Nexo AI wspiera tworzenie oprogramowania dzięki agentom i umiejętnościom dla GitHub Copilot.',
  exploreGithub: 'Zobacz na GitHubie',
  less: 'Mniej przełączania.',
  more: 'Więcej tworzenia.',
  ideaDescription:
    'Najlepiej pracuje się wtedy, gdy wszystkie elementy do siebie pasują. Nexo AI pomaga przejść z Copilotem od jasnego planu do przemyślanej realizacji.',
  cards: {
    orchestrator: {
      title: 'Zacznij od jasnego celu.',
      text: 'Orchestrator pomaga doprecyzować zadanie, zaplanować pracę i delegować konkretne działania.',
      link: 'Poznaj Orchestratora',
    },
    executor: {
      title: 'Zmieniaj pomysły w kod.',
      text: 'Executor realizuje zadanie w ustalonym zakresie, wprowadza zmiany i sprawdza ich wynik.',
      link: 'Poznaj Executora',
    },
    skills: {
      title: 'Utrzymaj rytm.',
      text: 'Umiejętności wielokrotnego użytku pomagają zachować spójność pracy — od tworzenia gałęzi po przygotowanie pull requestów.',
      link: 'Poznaj umiejętności',
    },
  },
  builtWay: 'Stworzone dla Twojego',
  alreadyWork: 'sposobu pracy.',
  toolkitDescription:
    'Nexo AI to zbiór instrukcji wielokrotnego użytku, a nie kolejna aplikacja do zarządzania. Korzystaj z niego w pracy z Copilotem i dostosuj proces do siebie.',
  exploreRepo: 'Poznaj repozytorium',
  items: [
    ['Agenci', 'Jasne role w planowaniu i realizacji'],
    ['Umiejętności', 'Powtarzalne procesy codziennej pracy'],
    ['Ewaluatory', 'Scenariusze sprawdzające wyniki pracy'],
  ],
  ready: 'Pracuj',
  flow: 'w swoim rytmie.',
  closing: 'Zamień swój kolejny pomysł w gotowe rozwiązanie.',
  footer: 'Narzędzia AI wspierające tworzenie oprogramowania.',
  connected: 'WSZYSTKO POŁĄCZONE',
  think: '01 / MYŚL',
  create: '02 / TWÓRZ',
  refine: '03 / DOSKONAL',
  connectedWorkflow: 'JEDEN SPÓJNY PROCES',
  visualPlan: 'Plan',
  visualBuild: 'Realizacja',
  visualReview: 'Przegląd',
  pageTitle: 'Nexo AI — Pracuj w swoim rytmie',
} as const satisfies Translation;
