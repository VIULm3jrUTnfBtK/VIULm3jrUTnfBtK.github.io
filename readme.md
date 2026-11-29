# Les meg

## TODOs

- Bytte ut grafikken med egen kunst?
- Fikse E i erindringer til å være i samme font som Oen i OM?
- Fikse konseptene tittelen litt mer fancy
- Legge til alle konseptene
- Lese over sidene

## Slik redigerer du siden

Alt du trenger å endre står i noen få filer. Åpne dem i en vanlig teksteditor.

## Mappene
- `index.html` er forsiden.
- `innhold.js` styrer knappene og innleggene på forsiden.
- `sider/` har en HTML-fil for hver side (hver knapp åpner en av dem).
- `assets/css/` har utseendet (`style.css`), `assets/js/` har koden som bygger forsiden.
- `assets/img/` har bakgrunnsbildet, `assets/icons/` har ikonene i nettleserfanen, `assets/diagrams/` har diagrammene.

## Legge til et innlegg på forsiden
Åpne `innhold.js`. Kopier blokken under `INNLEGG`, lim den inn øverst, og skriv ny tittel, dato og tekst.
Nummeret settes automatisk. Vil du at innlegget skal åpne en egen side, legg til `lenke: "sider/min-side.html",`.

## Fjerne et innlegg
Slett hele blokken for innlegget i `innhold.js`.

## Legge til en ny side (en ny knapp)
1. Kopier `sider/_mal.html` og gi kopien et navn uten mellomrom, for eksempel `sider/min-side.html`.
2. Åpne den nye filen og bytt ut tittelen, datoen og teksten.
3. Åpne `innhold.js` og legg til en linje i `SIDER`: `{ tittel: "Min side", fil: "sider/min-side.html" },`

## Fjerne en side
Slett linjen i `SIDER` i `innhold.js`, og slett HTML-filen i `sider/`.

## Endre utseendet
- Farger og skrift: øverst i `assets/css/style.css`.
- Bakgrunnsbildet i headeren: bytt ut `assets/img/titlebg3.jpg`.
- Ikonet i nettleserfanen: bytt ut filene i `assets/icons/`.
- Teksten under «Erindringer» på forsiden: `index.html`, linjen med `class="teaser"`.

## Publisere
```
git add .
git commit -m "Oppdater siden"
git push
```
