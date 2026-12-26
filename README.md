# brody.no

- `kilde/` er kildekoden (Next.js, laget med [3D World Building](https://github.com/haseeb090/3d-world-building), MIT).
- `site/` er den ferdig bygde siden som Netlify legger ut. Ikke rediger den for hånd.

## Endre noe

1. Tekster og priser: `kilde/components/innhold/` (`Bedrift.js`, `Entreprenor.js`, `lister.js`). Rommene på kontoret (skilt, hjelp, tilbud og priser, også skjermene i 3D): `kilde/data/kontor.js`. Overskriften i hallen: `kilde/components/journey/routes/copy.js`. Det vertene sier og svarer på: `kilde/data/verter.mjs` (endrede setninger trenger ny lyd, se `kilde/verktoy/kontor/LES-MEG.md`). Hvor alt står: `kilde/components/journey/kontor/plan.js`. Selve kontoret: `kilde/components/journey/world/world.js` og `kilde/components/journey/kontor/`.
2. `cd kilde && npm install && npm test && npm run build`
3. Kopier resultatet: `rm -rf site && cp -r kilde/out site`
4. Commit både `kilde/` og `site/`. Push til `main` går rett til brody.no.

Skjemaene bruker Netlify Forms. Nye felt må også inn i `kilde/public/__forms.html`.
Bildene i `img/innlegg/` brukes av Publer og må beholde adressene sine.
