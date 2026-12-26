# Kontoret i 3D

Hallen, rommene og møblene bygges i Blender (`kontor.py`), og lyset regnes ut én gang (`bak.py`).
Siden viser bare resultatet i `public/kontor/`, så den er like fin på telefon som på PC.

Trenger: Python 3.13 med `pip install bpy numpy pillow fonttools brotli`, og Node med
`@gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer`.

1. `python hent.py m <møbler>` og `python hent.py t <teksturer>` henter fra Poly Haven (CC0). Navnene står i `kontor.py` og `teksturer.py`.
2. `python teksturer.py .` lager fargene på tre, stein og stoff.
3. `python prove.py cam=hall,kunder` gir et raskt prøvebilde.
4. `python bak.py q=0.55 qv=0.7 ut=bakt` regner ut lyset (en halvtime på fire kjerner).
5. `python stov.py bakt`, `python bilder.py bakt ../../public/kontor`, `node pakk.mjs bakt ../../public/kontor/kontor.glb`.

Målene på hallen, dørene og skjermene står også i `components/journey/kontor/plan.js`. De må endres begge steder.
Skriften på pulten er Schibsted Grotesk (OFL), lagret som `brody.ttf`.

## Vertene

Sara, Jonas og Ingrid er oppdiktede. Figurene er fra [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) (MIT):
`Business_Female_01`, `Business_Male_06` og `Business_Female_02`. Lastes ned separat, `<rb>` er mappen.

1. `python vert.py <rb> Business_Female_01 <kode> f sara-raa.glb` velger munnformene og setter på bevegelsene (`<kode>` er figurens forstavelse, se filnavnene).
2. `node vert.mjs sara-raa.glb ../../public/verter/sara.glb` pakker figuren (ca. 1,2 MB).
3. `python vertbilder.py <rb> ../../public/verter` og `python vertportrett.py <rb> <ut> <glb-mappe>` lager hud, klær og portretter.

Hvor de står, er i `HALLPLASS` og `ROMPLASS` i `components/journey/kontor/plan.js`. Flyttes de i hallen, må bildene i
`public/posters/` tas på nytt, og de må stå minst en halv meter fra veien kameraet går inn til dørene.

## Stemmene

Alt vertene sier, står i `data/verter.mjs`. Nøkkelordene der kan endres fritt. Endres en setning, må lyden lages på nytt.
Trenger `GEMINI_API_KEY` (gratis), `ffmpeg` og `pip install numpy num2words websockets`. Kjør fra `kilde/`:

1. `node -e 'import("./data/verter.mjs").then(m=>console.log(JSON.stringify(m.alleLyder())))' > lyder.json`
2. `SAMTIDIG=2 python verktoy/kontor/stemmer/lag.py lyder.json raa` leser inn det som er nytt, og kontrollerer ordlyden.
3. `python verktoy/kontor/stemmer/munn.py lyder.json raa public/verter/lyd` lager mp3 og munnbevegelser.
4. `python verktoy/kontor/stemmer/hor.py lyder.json public/verter/lyd` hører gjennom alt. Hør selv på det den melder.

Klippene er laget på forhånd med vilje: gratisnøkkelen har ikke lov til å drive en åpen samtale for besøkende i EØS.
