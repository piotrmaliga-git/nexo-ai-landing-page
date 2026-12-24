import type { Translation } from '../interfaces';

export const pl = {
  navigation: 'Nawigacja główna',
  skip: 'Przejdź do treści',
  backToTop: 'Wróć na górę',
  how: 'Jak to działa',
  faq: 'FAQ',
  toolkit: 'Zestaw narzędzi',
  contact: 'Kontakt',
  contactTitle: 'Skontaktuj się z nami',
  contactDescription:
    'Masz pomysł, opinię lub pytanie? Chętnie Cię wysłuchamy. Skorzystaj z formularza, aby skontaktować się z Nexo AI.',
  contactEmail: 'Twój e-mail',
  contactSubject: 'Temat',
  contactMessage: 'Twoja wiadomość',
  contactEmailPlaceholder: 'mail@example.com',
  contactSubjectPlaceholder: 'Napisz, w czym możemy pomóc',
  contactMessagePlaceholder: 'Wpisz wiadomość...',
  contactSend: 'Wyślij wiadomość',
  contactUnavailable: 'Wysyłanie wiadomości nie jest jeszcze skonfigurowane.',
  language: 'Język',
  openNavigation: 'Otwórz menu nawigacyjne',
  closeNavigation: 'Zamknij menu nawigacyjne',
  light: 'Włącz jasny motyw',
  dark: 'Włącz ciemny motyw',
  start: 'Zacznij teraz',
  heroFirst: 'Świetne pomysły',
  heroSecond: 'zasługują na',
  heroAccent: 'płynną realizację.',
  heroDescription:
    'Od pomysłu do gotowego rozwiązania - Nexo AI wspiera tworzenie oprogramowania dzięki agentom i umiejętnościom dla GitHub Copilot.',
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
      text: 'Umiejętności wielokrotnego użytku pomagają zachować spójność pracy - od tworzenia gałęzi po przygotowanie pull requestów.',
      link: 'Poznaj umiejętności',
    },
  },
  faqTitle: 'Masz pytania?',
  faqSubtitle: 'Oto odpowiedzi.',
  faqItems: [
    {
      question: 'Czym jest Nexo AI?',
      answer:
        'To zbiór agentów, umiejętności i ewaluatorów opartych na scenariuszach dla GitHub Copilot, wspierających tworzenie oprogramowania z pomocą AI. To zestaw instrukcji, a nie aplikacja.',
    },
    {
      question: 'Jak go zainstalować?',
      answer:
        'Uruchom instalator z przewodnika po wtyczce. Działa w systemach Windows, Linux i macOS. Instrukcję otworzysz przyciskiem Zacznij teraz na tej stronie.',
    },
    {
      question: 'Co zawiera?',
      answer:
        'Dwóch agentów: Orchestrator planuje i deleguje pracę, a Executor ją realizuje. Umiejętności obejmują Git, opisy pull requestów, testy i zrzuty ekranu w Playwright oraz styl odpowiedzi.',
    },
    {
      question: 'Czy agenci potrzebują czegoś z mojego projektu?',
      answer:
        'Szukają dokumentów projektu, takich jak plan wdrożenia i wymagania techniczne. Jeśli ich brakuje, informują o tym i pracują na podstawie Twojego zadania oraz konwencji repozytorium.',
    },
    {
      question: 'Co sprawdzają ewaluatory?',
      answer:
        'Analizują wyniki scenariusza i oznaczają elementy do przeglądu przez człowieka. Nie uruchamiają Copilota, więc nie potwierdzą, że agent został wczytany ani że polecenie zostało wykonane.',
    },
  ],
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
  pageTitle: 'Nexo AI - Pracuj w swoim rytmie',
} as const satisfies Translation;
