# Dokumentacja techniczna

## Stos technologiczny

- **React 19** — interfejs użytkownika.
- **Vite 8** — serwer developerski i build części frontendowej.
- **TypeScript 7** — kod UI i sterownika semaforów (`src/server/semaphore-controller.ts`).
- **Express 4**, **Johnny-Five** i **SerialPort** — API sterujące diodami przez Arduino.
- **CSS Modules** — lokalne style komponentów; pliki mają rozszerzenie `.module.css`.
- **Vitest 5** — testy jednostkowe logiki semaforów (bez testów UI).

## Struktura projektu

- `src/app.tsx`, `src/main.tsx` — główny komponent React i punkt wejścia UI.
- `src/components/` — komponenty interfejsu oraz ich moduły CSS.
- `src/common/semaphores-config.ts` — port API i konfiguracja adresów, pinów LED oraz semaforów.
- `src/common/predefined/` — przykładowe konfiguracje sprzętu.
- `src/enums/`, `src/types/` — typy sygnałów, semaforów i wspólne typy TypeScript.
- `src/server/semaphore-controller.ts` — inicjalizacja Arduino, konfiguracja diod i logika obsługi sygnałów. Po zdarzeniu `ready` płytki uruchamia serwer, przekazując mu semafory oraz funkcje ustawiające sygnały.
- `src/server/semaphore-state.ts` — logika stanu diod i sygnałów niezależna od sprzętu. Fabryka `createSemaphoreState` tworzy odizolowany stan (pętle efektów, statusy diod, bieżące sygnały) wraz z funkcjami nim zarządzającymi, w tym `generateSignal`. Eksportuje też stałą `signalStatus` (`ON`, `PULSE`) i typ `SignalStatus` oraz `getLedPinNumber`. Nie importuje Johnny-Five, dlatego da się ją testować bez Arduino.
- `src/server/semaphore-routing.ts` — fabryka `createSignalRequestHandler` z handlerem endpointu `/:semaphore/:signal`. Dobiera semafor i sygnał na podstawie adresu; dla nieznanego semafora lub sygnału zwraca `404` (`Unknown semaphore or signal`), bez powtarzania danych z żądania w odpowiedzi.
- `src/server/semaphore-server.ts` — wydzielona logika HTTP: konfiguracja middleware, podpięcie handlera z `semaphore-routing.ts` pod `/:semaphore/:signal` oraz uruchomienie Express.
- `src/common/semaphores-config.test.ts`, `src/server/semaphore-state.test.ts`, `src/server/semaphore-routing.test.ts` — testy jednostkowe Vitest (opis w sekcji „Testy”).

Podział oddziela obsługę HTTP i logikę stanu od sterowania sprzętem. Moduł Express nie inicjalizuje Arduino ani nie steruje diodami bezpośrednio — korzysta z funkcji przekazanych przez `semaphore-controller.ts`. Serwer startuje dopiero po zgłoszeniu gotowości przez płytkę.

Kolejność wpisów w `semaphoresLedConfiguration` musi odpowiadać kolejności wpisów w `semaphoresGeneralConfiguration`.

## Skrypty npm

| Polecenie              | Działanie                                                               |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run steering`     | Uruchamia sterownik Arduino i serwer Node Express.                       |
| `npm run dev`          | Uruchamia developerski serwer Vite dla UI.                              |
| `npm run build`        | Buduje produkcyjną wersję UI do katalogu `dist/`.                       |
| `npm run preview`      | Serwuje lokalnie ostatni build Vite.                                    |
| `npm run test`         | Jednorazowo uruchamia testy jednostkowe Vitest.                         |
| `npm run test:watch`   | Uruchamia Vitest w trybie obserwowania zmian.                           |
| `npm run lint`         | Uruchamia Oxlint dla projektu.                                          |
| `npm run lint:fix`     | Uruchamia Oxlint z automatycznymi poprawkami dla plików JS/TS w `src/`. |
| `npm run stylelint`    | Sprawdza arkusze CSS w `src/`.                                          |
| `npm run type:check`   | Sprawdza typy TypeScript bez generowania plików.                        |
| `npm run format`       | Formatuje pliki obsługiwane przez Oxfmt.                                |
| `npm run format:check` | Sprawdza formatowanie bez modyfikowania plików.                         |
| `npm run check:staged` | Uruchamia lint-staged dla plików dodanych do indeksu Git.                |
| `npm run prepare`      | Konfiguruje hooki Git przez Husky.                                      |

Hook `.husky/pre-commit` przed commitem uruchamia kolejno `check:staged`, `type:check` i `test` (testy jednostkowe Vitest). Błąd któregokolwiek kroku przerywa commit.

## Testy

Testy jednostkowe obejmują wyłącznie logikę semaforów (interfejs użytkownika nie jest testowany). Nie wymagają Arduino ani podłączonego sprzętu.

| Plik                                   | Zakres                                                                                                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/common/semaphores-config.test.ts` | Konfiguracja: port API i adresy PCA9685, unikalność pinów na płytce, zakres kanałów 0–15, zgodność liczby i kolejności wpisów obu konfiguracji, unikalne nazwy tras. |
| `src/server/semaphore-state.test.ts`   | Stan diod i sygnałów: statusy diod, `removeLedsStatus`, `turnOffLeds`, bieżące sygnały, zatrzymywanie pętli, `generateSignal` (kolejność czyszczenia i efektów), izolacja między semaforami. |
| `src/server/semaphore-routing.test.ts` | Handler `/:semaphore/:signal`: dopasowanie semafora i sygnału, wielkość liter (sygnał bez rozróżniania, semafor z rozróżnianiem), odpowiedź `404` dla nieznanych wartości. |

Poza testami pozostają efekty `fadeIn` i `pulse` oraz tablica routingu sygnałów w `semaphore-controller.ts`, ponieważ ten moduł łączy się z Arduino już przy imporcie.

Testy uruchom poleceniem `npm run test` lub w trybie obserwowania zmian poleceniem `npm run test:watch`.

Testy znajdują się obok sprawdzanego kodu:

- `src/common/semaphores-config.test.ts` - konfiguracja (port, adresy PCA9685, piny, nazwy tras),
- `src/server/semaphore-state.test.ts` - stan diod i sygnałów (`semaphore-state.ts`),
- `src/server/semaphore-routing.test.ts` - obsługa endpointu `/:semaphore/:signal` (`semaphore-routing.ts`).

Nieznany semafor lub sygnał w adresie żądania skutkuje odpowiedzią HTTP `404`.

## Formatowanie i lintowanie

- **Oxfmt** formatuje kod. Konfiguracja znajduje się w `oxfmt.config.ts`: bez średników, pojedyncze cudzysłowy, wcięcia dwuspacjowe i szerokość linii 80 znaków. Dokumentacja Markdown, pliki lock oraz wybrane katalogi są pomijane.
- **Oxlint** analizuje JavaScript/TypeScript. `oxlint.config.ts` włącza reguły React `rules-of-hooks` (błąd) oraz `only-export-components` (ostrzeżenie); pozostałe aktywne reguły pochodzą z domyślnych konfiguracji Oxlint.
- **Stylelint** sprawdza CSS. `stylelint.config.cjs` definiuje reguły dotyczące nieznanych at-rules, nieprawidłowych wartości kolorów hex, jednostek przy zerze, brakującej ogólnej rodziny fontów i wzorca nazw klas.
- **TypeScript** działa w trybie `strict`. `tsconfig.json` obejmuje `src/`, nie emituje plików JS oraz dopuszcza importowanie istniejących plików JS (`allowJs`), ale nie sprawdza ich typów (`checkJs: false`).
- **lint-staged** uruchamia kontrole tylko dla plików dodanych do indeksu Git (staged), dzięki czemu przed commitem nie trzeba ponownie sprawdzać całego projektu. Dla plików `.js`, `.jsx`, `.ts` i `.tsx` najpierw Oxfmt zapisuje formatowanie, a potem Oxlint sprawdza kod. Dla `.css` Oxfmt formatuje plik, po czym Stylelint go sprawdza. Pliki `.json`, `.jsonc`, `.scss` i `.html` są formatowane przez Oxfmt. Jeśli formatowanie zmieni plik, zmiana pozostaje w indeksie i trafia do commita; błąd lintera lub formatowania przerywa commit.

VS Code ma skonfigurowany Oxfmt jako formatter przy zapisie. Wymaga to rozszerzenia **Oxc** (`oxc.oxc-vscode`).

## Wydawanie nowej wersji

Merge feature PR do `main` niczego nie wydaje. Każdy feature PR dopisuje swoją zmianę w `CHANGELOG.md` pod `## Unreleased`; wpisy czekają tam, aż maintainer zdecyduje o wydaniu.

1. Uruchom workflow **Prepare release** (GitHub → Actions → Run workflow) i podaj wersję: `X.Y.Z`, `patch`, `minor` lub `major`. Z terminala: `gh workflow run prepare-release.yml -f version=patch`.
   Powstaje branch `release-X.Y.Z` z nową wersją w `package.json` i `package-lock.json`, nagłówkiem `## X.Y.Z — data` w `CHANGELOG.md` oraz Release PR.
2. W Release PR dopisz zdanie wstępu pod nowym nagłówkiem w `CHANGELOG.md`, zrób review i zmerguj.
3. Workflow **Release** startuje sam: tworzy tag `vX.Y.Z` i GitHub Release z sekcją z `CHANGELOG.md`.

Jeśli workflow **Release** się nie uruchomił albo zakończył błędem, wystartuj go ręcznie: `gh workflow run release.yml`.

**Prepare release** przerywa pracę, gdy wersja nie jest większa od obecnej, tag już istnieje albo sekcja `Unreleased` jest pusta.

### Konfiguracja repozytorium

| Nazwa                | Rodzaj (Settings → Secrets and variables → Actions) | Do czego służy |
| -------------------- | --------------------------------------------------- | -------------- |
| `RELEASE_TOKEN`      | secret (opcjonalny) | Fine-grained PAT z prawem zapisu do `Contents` i `Pull requests`. Bez niego CI nie rusza samo na Release PR – trzeba go zamknąć i otworzyć ponownie. |

## Uruchamianie

Zainstaluj zależności poleceniem `npm install`. Przed uruchomieniem sterownika podłącz Arduino i wgraj firmware StandardFirmataPlus. Sterownik wraz z API Express uruchom poleceniem `npm run steering`, a interfejs użytkownika w osobnym terminalu poleceniem `npm run dev`. W systemie Windows odpowiadają im skrypty `start-steering.bat` i `start-ui.bat`.

Port API (`4000`), pinout i adresy PCA9685 konfiguruje się w `src/common/semaphores-config.ts`.
Port szeregowy Arduino zależy od komputera, dlatego ustawia się go w pliku `.env` (nie jest on śledzony przez Git): skopiuj `.env.example` do `.env` i wpisz np. `ARDUINO_PORT=COM3`. Plik `.env` jest wczytywany przez skrypt `npm run steering` (flaga Node `--env-file-if-exists`).
