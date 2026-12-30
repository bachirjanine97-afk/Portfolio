# Portfolio

Webbsida för GitHub Pages. Allt innehåll styrs från **`innehall.js`**.

| Du vill | Gör så här |
| --- | --- |
| Ändra texten om dig | Ändra `rubrik`, `om` och `darfor` |
| Lägga till LinkedIn eller Instagram | Klistra in länken under `lankar`. Tomma länkar visas inte |
| Byta CV | Ersätt `cv-svenska.pdf` och `cv-english.pdf` i `cv/`, med samma filnamn |
| Byta logga | Ersätt `logga.svg`, `monogram.svg` och `ikon.svg` i `bilder/` |
| Byta bilden högst upp | Skriv en verktitel under `omslag` |
| Välja utvalda projekt | Skriv titlarna under `utvalda`. Den första visas störst |
| Visa hur lång tid ett projekt tog | Lägg till `tid: "40 timmar",` i verket |
| Byta fotot på dig | Lägg bilden i `bilder/` och skriv sökvägen vid `foto` under `om` |
| Ändra serieremsan | Byt bilder och ord under `process` |
| Lägga till en bild | Ladda upp filen i `bilder/` och lägg till ett block under `verk` |
| Lägga till en film | Ladda upp en `.mp4` i `filmer/`, eller använd en länk till YouTube eller Vimeo |
| Visa hur ett verk gjordes | Lägg till `breakdown` i verket, med `text`, `fil` och `omslag`. Se After Midnight i `innehall.js` |
| Förklara ett projekt utförligare | Lägg till `fordjupning` i verket, med `uppgift` och `steg`. Se Tors hammare i `innehall.js` |
| Ändra den engelska versionen | Ändra texterna i `engelska.js`. Saknas en översättning visas svenskan |
| Lägga till ett test | Ladda upp det i `tester/` och lägg till ett block under `tester` |
| Ändra färdigheter | Ändra listan under `skills` |
| Lägga till en sida | Kopiera `sidor/mall.html`, döp om kopian och lägg till en rad under `sidor` |
| Byta färger | Ändra överst i `<style>` i `index.html` |

Exempel på ett verk:

```js
{
  titel: "Rymdskepp",
  fil: "bilder/rymdskepp.jpg",
  ar: "2026",
  text: "Slutprojekt i kursen hårdytemodellering.",
  skills: ["Modellering", "Rendering"],
},
```

## Bra att veta

- Länken till den engelska sidan är https://bachirjanine97-afk.github.io/Portfolio/?lang=en
- I `engelska.js` hittas varje verk på sin svenska titel. Byter du titel i `innehall.js` behöver du byta där också.
- Filnamn är känsliga för stora och små bokstäver. Undvik mellanslag och å, ä, ö.
- GitHub tar emot högst 25 MB per fil via webbläsaren. Lägg större filmer på YouTube eller Vimeo.
- Spara bilder som `.jpg` eller `.webp`, gärna högst 2500 pixlar breda, så laddar sidan snabbt.
- Tester måste vara webbprogram (HTML/JavaScript, eller export till webben från till exempel Unity) för att köras på sidan. Andra filer får en nedladdningsknapp.
- Unity: stäng av komprimering under Player Settings → Publishing Settings innan du bygger för webben.
- Det kan ta någon minut innan en ändring syns.
