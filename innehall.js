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
                                                                         */
  verk: [
    {
      titel: "Double Edge",
      fil: "filmer/double-edge.mp4",
      omslag: "bilder/double-edge.jpg",
      info: "Blender, 2026",
      text: "En elgitarr formad som ett rakblad.",
      stor: true,
      skills: ["Modellering", "Ljussättning", "Animation", "Blender"],
    },
    {
      titel: "Tors hammare",
      fil: "filmer/hammare.mp4",
      omslag: "bilder/hammare.jpg",
      info: "Skolprojekt, fan art, 2026",
      text: "Hammaren Mjölner i ett oväder med blixtar och regn.",
      skills: ["Modellering", "Texturering", "Animation"],
    },
    {
      titel: "After Midnight",
      fil: "filmer/after-midnight.mp4",
      omslag: "bilder/after-midnight.jpg",
      info: "Blender, 2026",
      text: "Reklamfilm för ett påhittat kaffemärke.",
      skills: ["Modellering", "Ljussättning", "Animation", "Blender"],
    },
    {
      titel: "Rullskridsko",
      fil: "filmer/rullskridsko.mp4",
      omslag: "bilder/rullskridsko.jpg",
      info: "Skolprojekt, 2026",
      text: "Från CAD och skulptering till färdig modell. Skon är inspirerad av Adidas. Ett skolprojekt utan koppling till varumärket.",
      stor: true,
      skills: ["Modellering", "Texturering", "Animation"],
    },
    {
      titel: "Solglasögon i regn",
      fil: "filmer/solglasogon.mp4",
      omslag: "bilder/solglasogon.jpg",
      info: "2026",
      text: "Produktfilm med vattendroppar på glas och metall.",
      skills: ["Texturering", "Ljussättning", "Animation"],
    },
    {
      titel: "Outpost One",
      fil: "filmer/outpost-one.mp4",
      omslag: "bilder/outpost-one.jpg",
      info: "Blender, 2026",
      text: "Science fiction-film om ett bärbart energisystem.",
      skills: ["Modellering", "Ljussättning", "Animation", "Blender"],
    },
    {
      titel: "Holiday Coffee",
      fil: "filmer/holiday-coffee.mp4",
      omslag: "bilder/holiday-coffee.jpg",
      info: "Blender, 2026",
      text: "Produktfilm för en kaffeburk i julutgåva.",
      skills: ["Modellering", "Texturering", "Animation", "Blender"],
    },
    {
      titel: "Kastblad",
      fil: "filmer/kastblad.mp4",
      omslag: "bilder/kastblad.jpg",
      info: "Blender, 2026",
      text: "Ett kastblad slår in i en stenyta.",
      skills: ["Modellering", "Animation", "Blender"],
    },
    {
      titel: "Baby Yoda",
      fil: "bilder/baby-yoda.jpg",
      info: "Blender, fan art, 2026",
      skills: ["Modellering", "Rendering", "Blender"],
    },
    {
      titel: "Makrolupp",
      fil: "bilder/makrolupp.jpg",
      info: "Blender, 2026",
      text: "Sprängskiss av en makrolupp för mobilkameran.",
      skills: ["Modellering", "Rendering", "Blender"],
    },
    {
      titel: "Spår",
      fil: "bilder/spar-glasogon.jpg",
      info: "Skolprojekt, 2026",
      text: "Produktbild med glasögon, fodral och förpackning.",
      skills: ["Texturering", "Ljussättning", "Rendering"],
    },
    {
      titel: "CAD-verktyg",
      fil: "bilder/cad-verktyg.jpg",
      info: "Skolprojekt, 2026",
      text: "Handverktyg modellerat i CAD.",
      skills: ["Modellering", "Rendering"],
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
