/* =====================================================================
   HÄR ÄNDRAR DU ALLT INNEHÅLL PÅ SIDAN

   - Text står mellan "citattecken".
   - Varje rad och varje { block } avslutas med ett komma.
   - Filnamn måste stämma exakt, även stora och små bokstäver.
   - De engelska texterna finns i engelska.js. Ändra gärna där också.
   ===================================================================== */

const INNEHALL = {

  /* ---------- OM DIG ---------- */
  namn: "Bachir JV",
  titel: "3D-grafiker",
  rubrik: "3D-grafiker som tar idén hela vägen, från CAD till färdig film.",
  soker: "Söker LIA och jobb.",

  // Din logga. Ikonen i webbläsarfliken är filen bilder/ikon.svg.
  logga: {
    meny: "bilder/monogram.svg",   // liten, bredvid namnet i menyn
    hel: "bilder/logga.svg",       // hela loggan, under Om mig
    text: "Bachir JV, Render Riot",
  },

  // Skriv titlarna precis som i "verk".
  omslag: "Tors hammare",   // den stora bilden högst upp, helst en liggande
  utvalda: ["Rullskridsko", "Amara Odores", "Latitude Arktis", "After Midnight", "Solglasögon i regn"],   // den första visas störst

  om: {
    foto: "bilder/bachir.jpg",
    text: [
      "Jag heter Bachir och läser Computer Graphics Design – Produktvisualisering på Yrgo. Jag har också en kandidatexamen från Högskolan Väst, där jag läste 3D-animation och visualisering. Mitt examensarbete handlade om hur ljussättning påverkar hur man upplever kvaliteten i en 3D-bild.",
      "Jag gör produkter, rekvisita och reklamfilm. På fritiden är jag gärna kreativ och arbetar med 3D. Oftast för att utveckla mina kunskaper, men också för att det är roligt.",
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
      text: "Åt parfymmärket Amara Odores byggde jag flaskan från grunden och gjorde filmerna inför lanseringen.",
      verk: "Amara Odores",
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

  cv: "cv/cv-svenska.pdf",   // det engelska ligger i engelska.js

  // Klistra in dina länkar mellan citattecknen. Tomma länkar visas inte.
  lankar: [
    { namn: "LinkedIn", url: "https://www.linkedin.com/in/bachir-janine/" },
    { namn: "ArtStation", url: "https://www.artstation.com/bachirjv" },
    { namn: "Instagram", url: "https://www.instagram.com/renderriot.bachirjv/" },
  ],

  /* ---------- PORTFOLIO ----------
     Bild:    lägg filen i mappen "bilder" och skriv  fil: "bilder/namn.jpg"
     Film:    lägg filen i mappen "filmer" och skriv  fil: "filmer/namn.mp4"
     YouTube: skriv  fil: "https://youtu.be/xxxxxxxxxxx"   (Vimeo går också)

     Bara "titel" och "fil" behövs. Resten är valfritt:
       text    beskrivning som visas när man öppnar verket
       typ     t.ex. "Skolprojekt" eller "Kunduppdrag"
       ar      året du gjorde det
       tid     hur lång tid det tog, t.ex. "40 timmar"
       skills  färdigheter och program du använde (samma namn som under SKILLS)
       omslag  stillbild till en film, t.ex. "bilder/omslag.jpg"
       breakdown  hur verket gjordes: text, fil + omslag och steg (se Borrmaskin)
       fordjupning  uppgiften i punkter och hur du löste den (se Tors hammare)
                    "rubrik" byter ut ordet Uppgiften (se Latitude Arktis)
                                                                         */
  verk: [
    {
      titel: "Amara Odores",
      fil: "filmer/amara-odores.mp4",
      omslag: "bilder/amara-odores.jpg",
      typ: "Kunduppdrag",
      ar: "2026",
      text: "Lanseringsfilm för parfymen Midnight Oud. Jag byggde flaskan från grunden och gjorde material, ljus, animation och rendering.",
      skills: ["Modellering", "Texturering", "Ljussättning", "Animation", "Rendering", "Blender"],
      fordjupning: {
        uppgift: [
          "Göra en film inför lanseringen av kundens nya parfym",
          "Återskapa flaskan i 3D efter kundens referensbilder",
          "Använda kundens egen grafik på etiketten",
        ],
        steg: [
          { titel: "Flaskan", program: "Blender", text: "Kunden skickade referensbilder på flaskan. Utifrån dem modellerade jag flaska och kork från grunden." },
          { titel: "Glas och etikett", program: "Blender", text: "Glasmaterialet är mitt eget. Etikettens grafik fick jag som PNG-bilder av kunden, och den lade jag på modellen." },
          { titel: "Miljön", program: "Blender", text: "Allt runt flaskan är också modellerat i Blender, till exempel frukterna, kanelstängerna och grenarna." },
          { titel: "Sanden", program: "Blender, Geometry Nodes", text: "Den gyllene sanden som sveper förbi flaskan är en simulering som jag byggde med Geometry Nodes." },
        ],
      },
    },
    {
      titel: "Rullskridsko",
      fil: "filmer/rullskridsko.mp4",
      omslag: "bilder/rullskridsko.jpg",
      typ: "Skolprojekt",
      ar: "2026",
      text: "En så realistisk rullskridsko som möjligt, från CAD och skulptering till färdig modell. Förlagan till skon är Adidas Originals Superstar II. Ett skolprojekt utan koppling till varumärket.",
      skills: ["Modellering", "Texturering", "Animation", "Fusion 360", "Blender"],
      fordjupning: {
        uppgift: [
          "Modellera rullskridskor med metalldelar i CAD",
          "Bygga skon med subdivision-modellering",
          "Skulptera de mjuka delarna",
          "Skapa fina ytdetaljer procedurellt",
          "Samla referenser i PureRef och sätta ihop det bästa från dem till en modell",
        ],
        steg: [
          { titel: "Referenser och preview", program: "PureRef, Blender", text: "Först samlade jag referenser och byggde en enkel preview av hela scenen med kameran på plats. Då syns helheten tidigt, och en kund kan säga sitt innan detaljerna är gjorda." },
          { titel: "Hårda ytor", program: "Fusion 360", text: "Plattan, hjulen och hjulupphängningen är modellerade i CAD. Där behövs exakta mått och rena kanter." },
          { titel: "Skon", program: "Blender", text: "Skon är byggd i Blender. Först kom formen med polygoner, sedan skulpterade jag det mjuka så att den känns som en riktig sko." },
          { titel: "Detaljer och material", program: "Blender", text: "Tåhättans mönster, snörena och sömmarna gör skon trovärdig på nära håll. Blank metall mot matt läder skiljer de hårda delarna från de mjuka." },
        ],
      },
    },
    {
      titel: "After Midnight",
      fil: "filmer/after-midnight.mp4",
      omslag: "bilder/after-midnight.jpg",
      ar: "2026",
      text: "Reklamfilm för ett påhittat kaffemärke, inspirerad av mgk:s 27 Club Coffee. Bönorna dansar i takt med ljudet.",
      skills: ["Modellering", "Ljussättning", "Animation", "Blender", "Photoshop"],
      fordjupning: {
        rubrik: "Idén",
        uppgift: [
          "Hitta på ett eget kaffemärke med inspiration från 27 Club Coffee",
          "Göra en reklamfilm med rockkänsla, neonljus och förstärkare",
          "Få rörelserna att följa ljudet",
        ],
        steg: [
          { titel: "Loggan", program: "Photoshop", text: "Loggan till After Midnight är min egen design, gjord i Photoshop. Den sitter på kaffepåsen i filmen." },
          { titel: "Scenen", program: "Blender", text: "Allt annat är gjort i Blender: påsen, muggen, förstärkaren, ljusen och neonskylten." },
          { titel: "Rörelsen", program: "Blender, Geometry Nodes och Rigid Body", text: "Animationen är en blandning av Geometry Nodes och fysiksimulering med Rigid Body." },
          { titel: "Synkad med ljudet", program: "Blender, Graph Editor", text: "Med funktionen Sound to Samples gjorde jag om ljudet till en animationskurva. Kurvan styr rörelsen, så att den följer ljudet utan att jag behöver sätta varje nyckelbild för hand." },
        ],
      },
      breakdown: {
        text: "Scenen byggs upp bit för bit, från tomt rutnät till färdig uppställning.",
        fil: "filmer/after-midnight-breakdown.mp4",
        omslag: "bilder/after-midnight-breakdown.jpg",
      },
    },
    {
      titel: "Latitude Arktis",
      fil: "filmer/latitude.mp4",
      omslag: "bilder/latitude.jpg",
      typ: "Eget projekt",
      ar: "2026",
      text: "Reklamfilm för en dryck med is och granatäpple. En del av min serie med påhittad reklam i sociala medier. Ett eget projekt utan koppling till varumärket.",
      skills: ["Modellering", "Texturering", "Ljussättning", "Animation", "Blender"],
      fordjupning: {
        rubrik: "Idén",
        uppgift: [
          "Göra påhittad reklam för en riktig produkt",
          "Återskapa burken i 3D från mina egna foton",
          "Låta is och granatäpplekärnor falla på ett naturligt sätt",
        ],
        steg: [
          { titel: "Burken", program: "Blender", text: "Burken är modellerad i Blender efter den riktiga förlagan." },
          { titel: "Etiketten", program: "Foto, Google Gemini", text: "Jag fotade burken från flera håll. Sedan lät jag Google Gemini sätta ihop fotona till en sammanhängande textur, som jag lade på modellen." },
          { titel: "Rörelsen", program: "Blender, Rigid Body", text: "Animationen bygger på fysiksimulering med Rigid Body. Föremålen faller, krockar och studsar som de skulle göra i verkligheten." },
        ],
      },
    },
    {
      titel: "Mjölner flyger",
      fil: "filmer/mjolner-flyger.mp4",
      omslag: "bilder/mjolner-flyger.jpg",
      typ: "Fan art",
      ar: "2026",
      text: "Tors hammare flyger lågt över ett stormigt landskap och slår ner i marken. Blixtarna träffar skaftet och sprickorna i marken går från blått till glödande orange.",
      skills: ["Animation", "Ljussättning", "Rendering"],
    },
    {
      titel: "Tors hammare",
      fil: "filmer/hammare.mp4",
      omslag: "bilder/hammare.jpg",
      typ: "Skolprojekt, fan art",
      ar: "2026",
      text: "Hammaren Mjölner i ett oväder med blixtar och regn. Ett skolprojekt i digital texturering, där målet var en modell med rätt proportioner, egna texturer och smart UV-mappning.",
      skills: ["Modellering", "Texturering", "Animation", "Fusion 360", "Blender", "Substance 3D Designer"],
      fordjupning: {
        uppgift: [
          "Följa referenser och behålla rätt proportioner",
          "Modellera med polygoner",
          "UV-mappa och bygga material så att texturerna kan upprepas effektivt",
          "Skapa dekaler som egen geometri med alfamappar",
          "Använda egna, sömlösa texturer på så stor del av modellen som möjligt",
        ],
        steg: [
          { titel: "Form och proportioner", program: "Fusion 360", text: "Jag byggde grundformen i CAD efter referenserna, så att proportionerna stämde innan jag gick vidare till detaljerna." },
          { titel: "Polygoner och UV", program: "Blender", text: "Själva hammarhuvudet består av bara 428 trianglar. Runorna är modellerade för sig, så att de fångar ljuset på riktigt. Sedan UV-mappade jag delarna så att texturerna kan upprepas över ytan." },
          { titel: "Egna texturer", program: "Substance 3D Designer", text: "Texturerna är sömlösa och gjorda från grunden. De upprepas 2 gånger på huvudet och 15 gånger på handtaget. Ytan håller sig skarp på nära håll utan att texturerna behöver vara enorma." },
          { titel: "Dekaler", program: "Substance 3D Designer och Blender", text: "Triquetran på huvudet och mönstren på ovansidan och undersidan är egna ytor med alfamappar. De ligger ovanpå metallen, så att samma grundtextur kan användas överallt." },
        ],
      },
    },
    {
      titel: "Hawas Ice",
      fil: "filmer/hawas-ice.mp4",
      omslag: "bilder/hawas-ice.jpg",
      typ: "Eget projekt",
      ar: "2026",
      text: "Produktfilm där parfymflaskan byggs upp av glittrande partiklar.",
      skills: ["Modellering", "Ljussättning", "Animation"],
    },
    {
      titel: "Solglasögon i regn",
      fil: "filmer/solglasogon.mp4",
      omslag: "bilder/solglasogon.jpg",
      typ: "Skolprojekt",
      ar: "2026",
      text: "Testanimation med solglasögon i regn. Glasögonen hör till skolprojektet Spår, en kampanj för ett påhittat modemärke.",
      skills: ["Modellering", "Texturering", "Ljussättning", "Animation", "Blender", "Substance 3D Painter"],
      fordjupning: {
        uppgift: [
          "Ta fram en produktkollektion till modemärket Spår",
          "Visa produkterna på en kampanjsida, med både översikt och detaljer",
          "Ge märket en modern känsla av teknik, hållbarhet och framtid",
          "Göra bilder som ser ut som riktiga fotografier",
        ],
        steg: [
          { titel: "Glasögonen", program: "Blender", text: "Jag modellerade glasögonen i Blender, med ett stort böjt glas och tunna skalmar." },
          { titel: "Materialen", program: "Substance 3D Painter", text: "Texturerna är gjorda i Substance 3D Painter. Det orange glaset står ut mot den mörka miljön och drar blicken till produkten." },
          { titel: "Regnet", program: "Blender, partikelsystem", text: "Regnet är gjort med Blenders partikelsystem. I filmen testade jag hur produkten ser ut i rörelse och i en miljö där den används." },
        ],
      },
    },
    {
      titel: "The Flash",
      fil: "filmer/flash.mp4",
      omslag: "bilder/flash.jpg",
      typ: "Fan art",
      ar: "2026",
      text: "Emblemet laddas upp och tänds.",
      skills: ["Modellering", "Ljussättning", "Animation"],
    },
    {
      titel: "Kryptonit",
      fil: "filmer/kryptonit.mp4",
      omslag: "bilder/kryptonit.jpg",
      typ: "Fan art",
      ar: "2026",
      text: "En låda från Luthor Corp öppnas. Superman borde hålla sig borta.",
      skills: ["Modellering", "Texturering", "Ljussättning", "Animation"],
    },
    {
      titel: "Höstgungan",
      fil: "filmer/hostgungan.mp4",
      omslag: "bilder/hostgungan.jpg",
      typ: "Miljö",
      ar: "2026",
      text: "En gunga under höstträden i solnedgång.",
      skills: ["Ljussättning", "Animation"],
    },
    {
      titel: "Hörlurar",
      fil: "filmer/horlurar.mp4",
      omslag: "bilder/horlurar.jpg",
      typ: "Eget projekt",
      ar: "2026",
      text: "Produktfilm som visar hörlurarna i flera färger.",
      skills: ["Modellering", "Texturering", "Animation"],
    },
    {
      titel: "Ljussabel",
      fil: "filmer/ljussabel.mp4",
      omslag: "bilder/ljussabel.jpg",
      typ: "Fan art",
      ar: "2026",
      text: "Anakins ljussabel går från blått till rött.",
      skills: ["Modellering", "Ljussättning", "Animation"],
    },
    {
      titel: "Holiday Coffee",
      fil: "filmer/holiday-coffee.mp4",
      omslag: "bilder/holiday-coffee.jpg",
      ar: "2026",
      text: "Produktfilm för en kaffeburk i julutgåva.",
      skills: ["Modellering", "Texturering", "Animation", "Blender"],
    },
    {
      titel: "Kastblad",
      fil: "filmer/kastblad.mp4",
      omslag: "bilder/kastblad.jpg",
      ar: "2026",
      text: "Ett kastblad slår in i en stenyta.",
      skills: ["Modellering", "Animation", "Blender"],
    },
    {
      titel: "Baby Yoda",
      fil: "bilder/baby-yoda.jpg",
      typ: "Fan art",
      ar: "2026",
      skills: ["Modellering", "Rendering", "Blender"],
    },
    {
      titel: "Makrolupp",
      fil: "bilder/makrolupp.jpg",
      typ: "Tävlingsbidrag",
      ar: "2026",
      text: "Ett objektiv för mobilen som hjälper kameran på riktigt nära håll. Mitt bidrag till tävlingen DailyObjects Reimagine.",
      skills: ["Modellering", "Texturering", "Animation", "Rendering", "Fusion 360", "Substance 3D Designer", "Blender"],
      fordjupning: {
        uppgift: [
          "Designa ett nytt tillbehör till mobilskalet DailyObjects Stack",
          "Fästa det med skalets fyra kopplingspunkter eller med MagSafe",
          "Ha med märkets logga och följa seriens form, färg och material",
          "Visa hur tillbehöret används",
        ],
        steg: [
          { titel: "Idén", text: "Jag ville göra ett objektiv som är anpassat för mobilen. Luppen fästs med MagSafe och svängs in på plats över kameran." },
          { titel: "Skalet från CAD", program: "Fusion 360, Blender", text: "Mobilskalet kommer från tävlingens CAD-filer, så att måtten stämmer med det riktiga skalet. Från Fusion 360 exporterade jag det som OBJ och tog in det i Blender." },
          { titel: "Luppen", program: "Blender", text: "Själva luppen har jag modellerat i Blender, del för del: glastratten, linsen, det räfflade greppet och armen som svänger in över kameran." },
          { titel: "Materialen", program: "Substance 3D Designer, Blender", text: "Texturerna till mobilskalet och MagSafe-plattan skapade jag i Substance 3D Designer. Resten av materialen gjorde jag i Blender, som det klara glaset och den orange ringen som lyser upp mot det blå." },
          { titel: "Isärplockningen", program: "Blender", text: "Jag ställde in Blender så att bara delarnas lägen ändras, inte deras storlek. När jag sedan skalade längs Z-axeln gled delarna isär i en rak linje." },
        ],
      },
      breakdown: {
        text: "Filmen plockar isär luppen och visar hur delarna sitter ihop.",
        fil: "filmer/makrolupp-breakdown.mp4",
        omslag: "bilder/makrolupp-breakdown.jpg",
      },
    },
    {
      titel: "Spår",
      fil: "bilder/spar-glasogon.jpg",
      typ: "Skolprojekt i grupp",
      ar: "2026",
      text: "Produktbild till en kampanj för det påhittade modemärket Spår. Glasögonen, förpackningarna och algerna är mina. Resten är skapat av min gruppkamrat Robin.",
      skills: ["Modellering", "Texturering", "Blender", "Substance 3D Painter"],
      fordjupning: {
        uppgift: [
          "Ta fram en produktkollektion till modemärket Spår",
          "Visa produkterna på en kampanjsida, med både översikt och detaljer",
          "Ha med minst en förpackning, och loggan synlig på produkterna",
          "Göra bilder som ser ut som riktiga fotografier",
        ],
        steg: [
          { titel: "Glasögonen", program: "Blender, Substance 3D Painter", text: "Jag modellerade glasögonen i Blender och texturerade dem i Substance 3D Painter. Samma glasögon finns i min film Solglasögon i regn." },
          { titel: "Förpackningarna", text: "Förpackningarna är också mina. De bär märkets logga, så att produkt och varumärke hör ihop." },
          { titel: "Algerna", text: "Jag gjorde algerna som ligger bredvid produkterna. De knyter an till märkets tankar om natur och hållbarhet." },
          { titel: "Samarbetet", text: "Vi delade upp arbetet i gruppen. Robin skapade resten av det som syns i bilden." },
        ],
      },
    },
    {
      titel: "Fin och smutsig",
      fil: "filmer/spar-breakdown.mp4",
      omslag: "bilder/spar-breakdown.jpg",
      typ: "Skolprojekt",
      ar: "2026",
      text: "En övning i texturering. Tre föremål, ett fodral, ett par glasögon och en hjälm, i varsin fin och smutsig version. Materialen till hjälmen och glasögonen började som foton av min soffa.",
      skills: ["Texturering", "Substance 3D Sampler", "Substance 3D Painter"],
      fordjupning: {
        uppgift: [
          "Texturera tre föremål i Substance 3D Painter",
          "Göra en fin och en smutsig version av varje",
        ],
        steg: [
          { titel: "Egna material", program: "Foto, Substance 3D Sampler", text: "Till hjälmen och solglasögonen fotade jag tyget på min egen soffa. Fotona gjorde jag om till material i Substance 3D Sampler, där jag justerade dem tills de passade föremålen." },
          { titel: "Fint och smutsigt", program: "Substance 3D Painter", text: "I Substance 3D Painter lade jag materialen på modellerna och gjorde de två versionerna. Filmen visar dem i olika ljus, så att skillnaden i ytan syns." },
        ],
      },
    },
    {
      titel: "Borrmaskin",
      fil: "bilder/cad-verktyg.jpg",
      typ: "Skolprojekt",
      ar: "2026",
      text: "Borrmaskin helt modellerad i Fusion 360, ett program som var nytt för mig när jag började.",
      skills: ["Modellering", "Rendering", "Fusion 360", "Blender"],
      fordjupning: {
        uppgift: [
          "Modellera en borrmaskin i CAD",
          "Arbeta efter referensbilder, samlade i PureRef",
          "Göra modellen realistisk, med alla detaljer och rundade kanter",
          "Sätta enkla material i Blender",
        ],
        steg: [
          { titel: "Ett nytt program", program: "Fusion 360", text: "Jag hade aldrig använt Fusion 360 förut, så början var svår. Med hjälp av min lärare och guider på YouTube kom jag snabbt in i arbetssättet." },
          { titel: "Modellen", program: "Fusion 360", text: "Hela borrmaskinen är modellerad i CAD efter referensbilder. De rundade kanterna fångar ljuset, och det gör att den ser tillverkad ut på riktigt." },
          { titel: "Materialen", program: "Blender", text: "I Blender gav jag delarna färg, blankhet och metallkänsla, så att det syns vad varje del är gjord av." },
        ],
      },
      breakdown: {
        text: "Borrmaskinen från alla håll, och stegen från CAD-modell till färdig bild.",
        fil: "filmer/borrmaskin-rotation.mp4",
        omslag: "bilder/borrmaskin-rotation.jpg",
        steg: [
          { namn: "CAD", bild: "bilder/borrmaskin-steg-1.jpg" },
          { namn: "Wireframe", bild: "bilder/borrmaskin-steg-2.jpg" },
          { namn: "Klar!", bild: "bilder/borrmaskin-steg-3.jpg" },
        ],
      },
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
      text: "Min parfymflaska Amber Enigma i realtid. Dra för att vrida flaskan och flytta ljuset med reglaget.",
    },
    {
      titel: "Game-test",
      fil: "tester/game-test.html",
      helskarm: true,   // öppnas i helskärm direkt på mobil
      text: "Ett punkigt fightingspel i 90-talsstil. Fem musiker slåss om scenen och bara en får spela extranumret. Börja med Trial om du vill lära dig knapparna.",
    },
  ],


  /* ---------- SKILLS ----------
     "process" är serieremsan. Grupperna under den är dina färdigheter.
     "text" är valfritt.                                                 */
  process: {
    verk: "Rullskridsko",   // projektet som remsan hör till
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
        { namn: "Maya", text: "" },
        { namn: "Fusion 360", text: "" },
        { namn: "Unreal Engine", text: "" },
        { namn: "Substance 3D Painter", text: "" },
        { namn: "Substance 3D Designer", text: "" },
        { namn: "Substance 3D Sampler", text: "" },
        { namn: "Substance 3D Stager", text: "" },
        { namn: "Photoshop", text: "" },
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
