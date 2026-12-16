# SMO Tracker

[Otvoriť SMO Tracker na GitHub Pages](https://jarokoro2005.github.io/smo-tracker/)

SMO Tracker je webová aplikácia na sledovanie postupu v hre **Super Mario Odyssey**. Hráč si v nej označuje získané mesiace a Captures a zapisuje počet regionálnych mincí v jednotlivých kráľovstvách.

Aplikácia vznikla ako semestrálny projekt z predmetu Frontendové technológie. Používateľské rozhranie je v angličtine.

## Ako používať tracker

- **Home** zobrazuje celkový postup a samostatné ukazovatele pre Power Moons, Regional Coins a Captures.
- **Kingdoms** umožňuje vyhľadať jedno zo 17 kráľovstiev. V detaile si môžeš označiť získané mesiace a upraviť počet mincí tlačidlami **+** a **−** alebo priamym zadaním čísla.
- **Captures** obsahuje zoznam 52 Captures. Pri mesiacoch aj Captures môžeš vyhľadávať podľa názvu a filtrovať získané alebo chýbajúce položky.
- Tlačidlo **?** pri mesiaci zobrazí jeho polohu. Pri Capture zobrazí kráľovstvá, v ktorých ho nájdeš.

### Ako sa počíta postup

Zoznam obsahuje 836 položiek. Z toho je 22 označených ako **Multi Moon (×3)**. V detaile kráľovstva sa každý označený riadok počíta raz. Na domovskej stránke pridá Multi Moon tri mesiace.

| Kategória | Maximum |
| --- | ---: |
| Power Moons | 880 |
| Regional Coins | 1 000 |
| Captures | 52 |
| **Spolu** | **1 932** |

Celkové percento vyjadruje podiel získaných mesiacov, mincí a Captures zo všetkých 1 932 bodov v trackeri.

### Ukladanie a reset

Postup aj výber svetlej alebo tmavej témy sa ukladajú do `localStorage` v danom prehliadači. Medzi zariadeniami sa automaticky nesynchronizujú. Vymazaním údajov stránky prídeš aj o uložený postup.

**Reset progress** po potvrdení vynuluje mesiace, mince aj Captures vo všetkých kráľovstvách. Zvolená téma zostane zachovaná.

## Lokálne spustenie

Potrebuješ Git, Node.js a npm. Projekt bol otestovaný s Node.js 24.

```bash
git clone https://github.com/Jarokoro2005/smo-tracker.git
cd smo-tracker
npm ci
npm run dev
```

V prehliadači otvor adresu, ktorú Vite vypíše v termináli pri položke **Local**.

| Príkaz | Čo vykoná |
| --- | --- |
| `npm run type-check` | Skontroluje typy v TypeScripte a vo Vue šablónach. |
| `npm run build` | Skontroluje typy a vytvorí produkčnú verziu v priečinku `dist`. |
| `npm run preview` | Lokálne spustí náhľad vytvorenej produkčnej verzie. |

## Technológie a štruktúra

Projekt používa Vue 3 s Composition API (`<script setup>`), TypeScript, HTML5 a CSS3. Vývojový server a zostavenie zabezpečuje Vite.

| Časť projektu | Úloha |
| --- | --- |
| [src/views](src/views) | Domovská stránka, zoznam kráľovstiev, detail kráľovstva, Captures a stránka 404. |
| [src/router/index.ts](src/router/index.ts) | Vue Router a adresy jednotlivých stránok. |
| [src/components](src/components) | Znovupoužiteľné komponenty vrátane tlačidiel `VBtn` a ukazovateľov `VProgressLinear` z Vuetify. |
| [src/stores/trackerStore.ts](src/stores/trackerStore.ts) | Pinia spravuje spoločný stav, počíta postup a ukladá ho do prehliadača. |
| [src/data](src/data) | JSON súbory s kráľovstvami, mesiacmi a Captures. |
| [src/assets/main.css](src/assets/main.css) | Rozloženie stránky, farebné témy a štýly pre mobilné zariadenia. |

## Zdroje

Pôvod herných údajov, textov a obrázkov je uvedený v súbore [ZDROJE.md](ZDROJE.md).
