/* =====================================================================
   HÄR ÄNDRAR DU ALLT INNEHÅLL PÅ SIDAN

   - Text står mellan "citattecken".
   - Varje rad och varje { block } avslutas med ett komma.
   - Filnamn måste stämma exakt, även stora och små bokstäver.
   ===================================================================== */

const INNEHALL = {

  /* ---------- OM DIG ---------- */
  namn: "Ditt namn",
  titel: "3D-grafiker",
  rubrik: "Bilder och filmer från min utbildning i 3D-grafik",

  // Lämna tomt ("") om du inte vill visa e-post.
  epost: "",

  // Länkar i menyn, till exempel:
  // { namn: "ArtStation", url: "https://www.artstation.com/dittnamn" },
  lankar: [
  ],


  /* ---------- PORTFOLIO ----------
     Bild:    lägg filen i mappen "bilder" och skriv  fil: "bilder/namn.jpg"
     Film:    lägg filen i mappen "filmer" och skriv  fil: "filmer/namn.mp4"
     YouTube: skriv  fil: "https://youtu.be/xxxxxxxxxxx"   (Vimeo går också)

     Bara "titel" och "fil" behövs. Resten är valfritt:
       text    beskrivning som visas när man öppnar verket
       info    kort rad under titeln, t.ex. program och år
       stor    true = dubbelt så bred ruta
       skills  färdigheter du använde (samma namn som i SKILLS nedan)
       omslag  stillbild till en film, t.ex. "bilder/omslag.jpg"

     Rutorna nedan saknar "fil" och visar därför en platshållare.        */
  verk: [
    {
      titel: "Plats för din bästa bild",
      fil: "",
      info: "Program, år",
      text: "Byt ut texten i innehall.js och lägg till en fil.",
      stor: true,
      skills: ["Modellering", "Ljussättning"],
    },
    {
      titel: "Plats för en bild",
      fil: "",
      info: "Program, år",
      skills: ["Modellering"],
    },
    {
      titel: "Plats för en bild",
      fil: "",
      info: "Program, år",
      skills: ["Texturering"],
    },
    {
      titel: "Plats för en bild",
      fil: "",
      info: "Program, år",
      skills: ["Rendering"],
    },
    {
      titel: "Plats för en bild",
      fil: "",
      info: "Program, år",
      skills: ["Modellering"],
    },
  ],


  /* ---------- TESTER ----------
     Lägg testet i mappen "tester" och skriv en rad här.
     Webbprogram (.html) körs direkt på sidan. Består testet av flera
     filer: lägg dem i en egen mapp, t.ex. fil: "tester/mitt-spel/index.html"
     Andra filer (.zip, .exe, .py, .blend) får en nedladdningsknapp.     */
  tester: [
    {
      titel: "Ljustest",
      fil: "tester/ljustest.html",
      text: "Ett exempel. Dra för att vrida formen och flytta ljuset med reglaget.",
    },
  ],


  /* ---------- SKILLS ----------
     Grupper med färdigheter. "text" är valfritt.                        */
  skills: [
    {
      grupp: "3D",
      lista: [
        { namn: "Modellering", text: "" },
        { namn: "Texturering", text: "" },
        { namn: "Ljussättning", text: "" },
        { namn: "Rendering", text: "" },
        { namn: "Animation", text: "" },
      ],
    },
    {
      grupp: "Program",
      lista: [
        { namn: "Blender", text: "" },
      ],
    },
  ],


  /* ---------- EGNA SIDOR ----------
     Kopiera sidor/mall.html, döp om kopian och lägg till en rad:
     { namn: "Om mig", fil: "sidor/om-mig.html" },                       */
  sidor: [
  ],

};
