/* =====================================================================
   HÄR ÄNDRAR DU ALLT INNEHÅLL PÅ SIDAN

   - Text står mellan "citattecken".
   - Varje rad och varje { block } avslutas med ett komma.
   - Filnamn måste stämma exakt, även stora och små bokstäver.
   ===================================================================== */

const INNEHALL = {

  /* ---------- OM DIG ---------- */
  namn: "Bachir JV",
  titel: "3D-grafiker",
  rubrik: "3D-grafiker som tar idén hela vägen, från CAD till färdig film.",
  soker: "Söker LIA och jobb.",

  // Tre verk som visas stort högst upp. Skriv titlarna precis som i "verk".
  omslag: ["Tors hammare", "After Midnight", "Solglasögon i regn"],

  om: {
    foto: "",   // valfritt, t.ex. "bilder/jag.jpg"
    text: [
      "Jag heter Bachir och utbildar mig till 3D-grafiker. Jag gör produkter, rekvisita och reklamfilm.",
      "Jag lyssnar på mgk och är ett fan av både Marvel och DC. Punken syns i neonljuset, nörden i runorna på Tors hammare.",
    ],
  },

  // Varför ska de välja just dig? "verk" är titeln på det verk som bevisar det.
  darfor: [
    {
      titel: "Jag kan hela kedjan",
      text: "CAD, skulptering, texturer, ljus och animation. Ni får en person som förstår alla steg.",
      verk: "Rullskridsko",
    },
    {
      titel: "Jag får produkter att sälja",
      text: "Jag bygger en stämning runt produkten, inte bara en modell av den.",
      verk: "After Midnight",
    },
    {
      titel: "Jag lär mig snabbt",
      text: "Allt på den här sidan är gjort under 2026.",
      verk: "Tors hammare",
    },
  ],


  /* ---------- KONTAKT ---------- */
  kontaktrubrik: "Behöver ni en 3D-grafiker?",
  kontakttext: "Jag söker både LIA och jobb. Hör av er!",
  epost: "bachirjanine97@gmail.com",

  // Klistra in dina länkar mellan citattecknen. Tomma länkar visas inte.
  lankar: [
    { namn: "LinkedIn", url: "" },
    { namn: "Instagram", url: "" },
  ],

  /* ---------- PORTFOLIO ----------
     Bild:    lägg filen i mappen "bilder" och skriv  fil: "bilder/namn.jpg"
     Film:    lägg filen i mappen "filmer" och skriv  fil: "filmer/namn.mp4"
     YouTube: skriv  fil: "https://youtu.be/xxxxxxxxxxx"   (Vimeo går också)

     Bara "titel" och "fil" behövs. Resten är valfritt:
       text    beskrivning som visas när man öppnar verket
       info    kort rad under titeln, t.ex. program och år
       stor    true = dubbelt så bred ruta
       skills  färdigheter du använde (samma namn som under SKILLS)
       omslag  stillbild till en film, t.ex. "bilder/omslag.jpg"
                                                                         */
  verk: [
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
      titel: "Tors hammare",
      fil: "filmer/hammare.mp4",
      omslag: "bilder/hammare.jpg",
      info: "Skolprojekt, fan art, 2026",
      text: "Hammaren Mjölner i ett oväder med blixtar och regn.",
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
      titel: "After Midnight",
      fil: "filmer/after-midnight.mp4",
      omslag: "bilder/after-midnight.jpg",
      info: "Blender, 2026",
      text: "Reklamfilm för ett påhittat kaffemärke.",
      stor: true,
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
     "process" är serieremsan. Grupperna under den är dina färdigheter.
     "text" är valfritt.                                                 */
  process: {
    rubrik: "Från CAD till färdig produkt",
    text: "Så här blev rullskridskon till, steg för steg.",
    steg: [
      { namn: "CAD", bild: "bilder/steg-1.jpg" },
      { namn: "Polygoner", bild: "bilder/steg-2.jpg" },
      { namn: "Wireframe", bild: "bilder/steg-3.jpg" },
      { namn: "Skulptering", bild: "bilder/steg-4.jpg" },
      { namn: "Klar!", bild: "bilder/steg-5.jpg" },
    ],
  },
  skills: [
    {
      grupp: "Det här kan jag",
      lista: [
        { namn: "Modellering", text: "CAD, polygoner och skulptering" },
        { namn: "Texturering", text: "Egna material med slitage och detaljer" },
        { namn: "Ljussättning", text: "Stämning som passar produkten" },
        { namn: "Animation", text: "Produktfilm, kamera och effekter" },
        { namn: "Rendering", text: "Färdiga produktbilder" },
      ],
    },
    {
      grupp: "Program",
      lista: [
        { namn: "Blender", text: "" },
        { namn: "Substance 3D Painter", text: "" },
        { namn: "Substance 3D Designer", text: "" },
        { namn: "Substance 3D Stager", text: "" },
        { namn: "After Effects", text: "" },
        { namn: "Premiere Pro", text: "" },
      ],
    },
  ],

  /* ---------- EGNA SIDOR ----------
     Kopiera sidor/mall.html, döp om kopian och lägg till en rad:
     { namn: "Om mig", fil: "sidor/om-mig.html" },                       */
  sidor: [
  ],

};
