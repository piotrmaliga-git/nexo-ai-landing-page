import type { Translation } from '../types';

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
    'Masz pomysł, opinię lub pytanie ? Chętnie Cię wysłuchamy. Skorzystaj z formularza, aby skontaktować się z Nexo AI.',
  contactEmail: 'Twój e-mail',
  contactSubject: 'Temat',
  contactMessage: 'Twoja wiadomość',
  contactEmailPlaceholder: 'mail@example.com',
  contactSubjectPlaceholder: 'Napisz, w czym możemy pomóc',
  contactMessagePlaceholder: 'Wpisz wiadomość',
  contactSend: 'Wyślij wiadomość',
  contactUnavailable: 'Wysyłanie jest niedostępne: skonfiguruj identyfikator szablonu i klucz publiczny EmailJS.',
  contactInvalidFields: 'Podaj poprawny adres e-mail i uzupełnij temat oraz wiadomość.',
  contactFieldRequired: 'To pole jest wymagane.',
  contactInvalidEmail: 'Podaj poprawny adres e-mail.',
  contactSending: 'Wysyłanie...',
  contactSuccess: 'Wiadomość została wysłana. Dziękujemy!',
  contactError: 'Nie udało się wysłać wiadomości. Spróbuj ponownie.',
  contactDismissNotification: 'Usuń powiadomienie',
  language: 'Język',
  openNavigation: 'Otwórz menu nawigacyjne',
  closeNavigation: 'Zamknij menu nawigacyjne',
  light: 'Włącz jasny motyw',
  dark: 'Włącz ciemny motyw',
  start: 'Zacznij teraz',
  heroFirst: 'Świetne pomysły',
  heroSecond: 'zasługują na',
  heroAccent: 'płynną realizację',
  heroDescription:
    'Nexo AI to zestaw narzędzi wspierających cykl życia oprogramowania z pomocą AI w GitHub Copilot. Łączy wymagania, specyfikacje, planowanie, implementację, testowanie i przegląd w jednym procesie.',
  exploreGithub: 'Zobacz na GitHubie',
  less: 'Mniej przełączania',
  more: 'Więcej tworzenia',
  ideaDescription:
    'Zacznij od wymagań i zweryfikowanej specyfikacji OpenSpec. Orchestrator planuje i deleguje zadania o jasno określonym zakresie, Executor je realizuje, a Orchestrator sprawdza zmiany na podstawie testów i kryteriów akceptacji.',
  cards: {
    orchestrator: {
      title: 'Zacznij od jasnego celu',
      text: 'Orchestrator doprecyzowuje wymagania, sprawdza zgodność z OpenSpec, planuje i deleguje pracę, a następnie ocenia wyniki',
      link: 'Poznaj Orchestratora',
    },
    executor: {
      title: 'Zmieniaj pomysły w kod',
      text: 'Executor realizuje zatwierdzone zadanie oparte na specyfikacji, uruchamia odpowiednie sprawdzenia i raportuje wyniki Orchestratorowi',
      link: 'Poznaj Executora',
    },
    skills: {
      title: 'Utrzymaj rytm',
      text: 'Umiejętności wspierają pracę z Gitem, opisy pull requestów, testy Playwright, zrzuty ekranu dokumentujące wyniki i styl odpowiedzi',
      link: 'Poznaj umiejętności',
    },
  },
  faqTitle: 'Masz pytania ?',
  faqSubtitle: 'Oto odpowiedzi',
  faqItems: [
    {
      question: 'Czym jest Nexo AI ?',
      answer:
        'Nexo AI to zestaw narzędzi dla GitHub Copilot wspierających cykl życia oprogramowania (SDLC) z pomocą AI. Agenci i umiejętności łączą wymagania, specyfikacje, planowanie, implementację, testowanie i przegląd. To instrukcje opisujące proces pracy, a nie samodzielna aplikacja.',
    },
    {
      question: 'Jak go zainstalować ?',
      answer:
        'Sklonuj repozytorium Nexo AI i otwórz je w sesji Copilota z dostępem do lokalnych poleceń. Wklej prompt instalacyjny z przewodnika po wtyczce, sprawdź proponowane zmiany i zatwierdź je przed uruchomieniem instalatora. Dostępne są instalatory dla Windows, macOS i Linux; wymagane narzędzia i uprawnienia opisano w przewodniku. Otworzysz go przyciskiem Zacznij teraz.',
    },
    {
      question: 'Co zawiera ?',
      answer:
        'Wtyczka zawiera Orchestratora, Executora, osiem umiejętności i konfigurację MCP dla GitHuba w trybie tylko do odczytu, Playwright i Chrome DevTools. Instalator dodaje też wtyczkę TokenEconomizer. Ewaluatory scenariuszy pozostają w repozytorium i nie są instalowane z wtyczką. Dostępność narzędzi i uwierzytelnianie zależą od klienta Copilota.',
    },
    {
      question: 'Czy agenci potrzebują czegoś z mojego projektu ?',
      answer:
        'Przygotuj dokumentację biznesową i techniczną w docelowym projekcie oraz plan implementacji, jeśli jest dostępny. Agenci zgłaszają brakujące dokumenty i korzystają z Twojego zadania oraz konwencji repozytorium, ale nie pomijają etapu specyfikacji. Jeśli brakuje OpenSpec, Orchestrator deleguje jego konfigurację przed przygotowaniem i walidacją specyfikacji.',
    },
    {
      question: 'Jak działa proces SDLC ?',
      answer:
        'Przy zadaniach implementacyjnych Orchestrator zbiera kontekst, wymaga zmiany OpenSpec zweryfikowanej w trybie ścisłym i planuje zadania z uwzględnieniem zależności. Executor realizuje zadania o ustalonym zakresie. Orchestrator integruje wyniki, przegląda zmiany, ponownie uruchamia odpowiednie sprawdzenia i weryfikuje kryteria akceptacji. Pytania informacyjne pozostają odpowiedziami bez zmian implementacyjnych.',
    },
    {
      question: 'Czy instalacja automatycznie skieruje moje zadania do agentów ?',
      answer:
        'Nie. Każde docelowe repozytorium wymaga jednorazowej konfiguracji przy użyciu promptu z głównego README. Dodaje on instrukcje kierujące zadania implementacyjne do Orchestratora; możesz też wybrać tego agenta samodzielnie. Instalator konfiguruje tylko komputer. Znaczenie mają wsparcie klienta i ustawienia zaufania; automatyczne kierowanie zadań zweryfikowano tylko w Copilot CLI.',
    },
    {
      question: 'Co sprawdzają ewaluatory ?',
      answer:
        'Analizują wyniki scenariusza i oznaczają elementy do przeglądu przez człowieka. Nie uruchamiają Copilota, więc nie potwierdzą, że agent został wczytany ani że polecenie zostało wykonane.',
    },
  ],
  builtWay: 'Stworzone dla Twojego',
  alreadyWork: 'sposobu pracy',
  toolkitDescription:
    'Zestaw narzędzi SDLC oparty na instrukcjach, a nie kolejna aplikacja do zarządzania. Zainstaluj wtyczkę w obsługiwanym kliencie Copilota, a następnie skonfiguruj kierowanie zadań w każdym docelowym repozytorium. Ewaluatory scenariuszy z repozytorium pomagają ocenić wyniki i wspierają przegląd przez człowieka.',
  toolchainTitle: 'Pasuje do Twojego',
  toolchainSubtitle: 'środowiska pracy',
  toolchainDescription:
    'Połącz specyfikacje, kontekst repozytorium i wyniki testów przeglądarkowych w środowisku, z którego już korzystasz.',
  toolchainItems: {
    copilot: {
      name: 'GitHub Copilot',
      text: 'Udostępnia agentów i umiejętności Nexo AI w obsługiwanym kliencie Copilota.',
    },
    openspec: {
      name: 'OpenSpec',
      text: 'Definiuje i weryfikuje specyfikacje przed rozpoczęciem implementacji.',
    },
    github: {
      name: 'GitHub',
      text: 'Zapewnia kontekst repozytorium, zgłoszeń i pull requestów przez MCP w trybie tylko do odczytu.',
    },
    playwright: {
      name: 'Playwright',
      text: 'Pozwala przeglądać działające interfejsy i dokumentować wyniki testów oraz zrzuty ekranu.',
    },
    devtools: {
      name: 'Chrome DevTools',
      text: 'Pozwala analizować komunikaty konsoli, żądania sieciowe i wydajność przeglądarki.',
    },
  },
  exploreRepo: 'Poznaj repozytorium',
  items: [
    ['Agenci', 'Od specyfikacji do implementacji i przeglądu'],
    ['Umiejętności', 'Powtarzalna praca z Gitem i testami'],
    ['Ewaluatory', 'Scenariusze z repozytorium do oceny przez człowieka'],
  ],
  ready: 'Pracuj',
  flow: 'w swoim rytmie',
  closing: 'Połącz etapy cyklu życia oprogramowania: od wymagań po przegląd zmian',
  footer: 'Narzędzia AI wspierające cykl życia oprogramowania',
  connected: 'WSZYSTKO POŁĄCZONE',
  think: '01 / MYŚL',
  create: '02 / TWÓRZ',
  refine: '03 / DOSKONAL',
  connectedWorkflow: 'JEDEN SPÓJNY PROCES',
  visualPlan: 'Plan',
  visualBuild: 'Realizacja',
  visualReview: 'Przegląd',
  workflowDescription:
    'Proces SDLC w Nexo AI: określ wymagania i zweryfikuj specyfikację, zaplanuj i zaimplementuj zmiany, a następnie przetestuj i oceń wyniki.',
  pageTitle: 'Nexo AI - Narzędzia SDLC wspierane przez AI',
} as const satisfies Translation;
