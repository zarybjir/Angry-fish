# Ryby na medvědy

Fyzikální střílečka (hra je ve složce `ryby/`), ve které se z rybářského prutu vystřelují
ryby na medvědy schované ve stavbách z ledu, dřeva a kamene. Kreslená vektorová grafika:
ryby a medvědi s výrazy, bloky se třemi stupni poškození, pozadí s horami, lesem a řekou.
Osmnáct úrovní prvního prostředí (řeka v lese) se stoupající obtížností, v některých skalní
plošiny a kopce, přes které je potřeba střílet obloukem. Hodnocení jednou až třemi hvězdami (body za rozbité bloky, medvědy a hlavně za
nevystřelené ryby), výběr úrovně a ukládání postupu v zařízení.

Ryby: **pstruh** (bez schopnosti), **sardinky** (rozdělí se na hejno tří), **štika** (prudce zrychlí),
**čtverzubec** (nafoukne se a odhodí okolí), **sumec** (těžký, bourá vahou), **úhoř** (výboj zasáhne
medvědy i za překážkou), **kandiru** (velmi malá, proklouzne mezerami, kam se jiná ryba nevejde; za letu sama zatáčí k blízkému medvědovi, nejvíc když ho vidí mezerou), **pelikán** (plachtí
nad mapou a na klepnutí shodí tři ryby), **žížala** (zůstává na vlasci; klepnutí ji přitáhne zpět, takže spadne blíž). Schopnost se spouští klepnutím za letu, před prvním nárazem. Po nárazu další klepnutí přeskočí doznívání a na prut hned přijde další ryba (výsledek je stejný jako při čekání; v hlavní nabídce jde vypnout).
Medvědi: medvídě, medvěd, medvěd s přilbou z kotlíku a grizzly. Nárazy doprovází úlomky, otřes kamery, vyskakující body a zvuky;
medvědi se lekají letící ryby a po výstřelu vedle se smějí.

- Android: modul `rybyapp/`, APK se sestaví na GitHubu po každém pushi do `main` (**Actions** → poslední běh →
  **Artifacts** → `ryby-apk`). Tag `v0.2` navíc vytvoří Release s APK (umí z něj aktualizovat Obtainium).
- V prohlížeči: `python3 -m http.server 8080 -d ryby` a otevřít `http://127.0.0.1:8080/`.
- Ovládání: tahem od prutu zamířit a napnout, puštěním vystřelit. Tah jinde posouvá pohled,
  kolečko myši nebo dva prsty mění přiblížení.
  Klávesa R nebo tlačítko vpravo nahoře úroveň spustí znovu, Escape nebo tlačítko se třemi čarami
  otevře výběr úrovně, odtud vede tlačítko Zpět do hlavní nabídky (Hrát, zapnutí a vypnutí zvuku a přeskočení klepnutím). Gamepad: levá páčka míří, A střílí a spouští schopnost, Y restart, B výběr úrovně.
- Testy: `node ryby/tests/run.js` (logika) a `node ryby/tests/browser.js` (prohlížeč, Playwright).
- Pokyny pro vývoj a plán dalších kroků jsou v `CLAUDE.md`.

## Podpis a aktualizace

Bez nastavených secrets vznikne debug APK podepsaná náhodným klíčem běžce: další verzi pak nejde
nainstalovat přes starou (je potřeba odinstalovat a postup se smaže). Pro aktualizace se zachováním
postupu nastav v Settings → Secrets and variables → Actions:
`RYBY_KEYSTORE_B64`, `RYBY_KEYSTORE_PASSWORD`, `RYBY_KEY_ALIAS`, `RYBY_KEY_PASSWORD`.

Fyzikální engine planck.js (licence MIT) je přibalený v `ryby/lib/`.
