/* =====================================================================
   DEN ENGELSKA VERSIONEN AV SIDAN

   - Här finns bara texterna. Bilder, filmer och ordning styrs från innehall.js.
   - Saknas en översättning visas den svenska texten i stället.
   - Under "verk" är det svenska titeln till vänster. Den ska stå precis
     som i innehall.js.
   ===================================================================== */

const ENGELSKA = {

  /* ---------- OM DIG ---------- */
  titel: "3D artist",
  beskrivning: "Portfolio of a 3D artist: products, props and commercials, from CAD to finished film.",
  rubrik: "A 3D artist who takes an idea all the way, from CAD to finished film.",
  soker: "Open to internships and jobs.",
  om: [
    "I'm Bachir, and I study Computer Graphics Design – Product Visualisation at Yrgo in Gothenburg, Sweden. I also hold a bachelor's degree from University West, where I studied 3D animation and visualization. My thesis explored how lighting affects the way people perceive the quality of a 3D image.",
    "I make products, props and commercials. I like to spend my free time being creative and working in 3D. Mostly to develop my skills, but also because it's fun.",
    "I listen to mgk and I'm a fan of both Marvel and DC. The punk shows in the neon light, the nerd in the runes on Thor's hammer.",
  ],

  // Samma ordning som "darfor" i innehall.js
  darfor: [
    { titel: "I know the whole pipeline", text: "CAD, sculpting, texturing, lighting and animation. You get one person who understands every step." },
    { titel: "I make products sell", text: "For the perfume brand Amara Odores, I built the bottle from scratch and made the films for the launch." },
    { titel: "I learn fast", text: "Everything on this site was made in 2026." },
  ],

  /* ---------- KONTAKT ---------- */
  kontaktrubrik: "Need a 3D artist?",
  kontakttext: "I'm looking for both internships and jobs. Get in touch!",
  cv: "cv/cv-english.pdf",

  /* ---------- PORTFOLIO ---------- */
  verk: {
    "Amara Odores": { typ: "Client work", text: "Launch film for the perfume Midnight Oud. I built the bottle from scratch and did the materials, lighting, animation and rendering.",
      fordjupning: {
        uppgift: [
          "Make a film for the launch of the client's new perfume",
          "Recreate the bottle in 3D from the client's reference images",
          "Use the client's own artwork on the label",
        ],
        steg: [
          { titel: "The bottle", program: "Blender", text: "The client sent reference images of the bottle. I used them to model the bottle and cap from scratch." },
          { titel: "Glass and label", program: "Blender", text: "The glass material is my own. The client supplied the label artwork as PNG images, which I applied to the model." },
          { titel: "The setting", program: "Blender", text: "Everything around the bottle is also modelled in Blender, including the fruit, the cinnamon sticks and the branches." },
          { titel: "The sand", program: "Blender, Geometry Nodes", text: "The golden sand sweeping past the bottle is a simulation I built with Geometry Nodes." },
        ],
      } },
    "Rullskridsko": { titel: "Roller Skate", typ: "School project", text: "A roller skate made as realistic as possible, from CAD and sculpting to finished model. The shoe is based on the Adidas Originals Superstar II. A school project with no connection to the brand.",
      fordjupning: {
        uppgift: [
          "Model roller skates with metal parts in CAD",
          "Build the shoe with subdivision modelling",
          "Sculpt the soft parts",
          "Create fine surface detail procedurally",
          "Collect references in PureRef and combine the best of them into one model",
        ],
        steg: [
          { titel: "References and preview", program: "PureRef, Blender", text: "I started by collecting references and building a simple preview of the whole scene with the camera in place. It shows the big picture early, and a client can give feedback before the details are made." },
          { titel: "Hard surfaces", program: "Fusion 360", text: "The plate, wheels and trucks are modelled in CAD, where exact measurements and clean edges matter." },
          { titel: "The shoe", program: "Blender", text: "The shoe is built in Blender. I started with the shape in polygons, then sculpted the soft parts so it feels like a real shoe." },
          { titel: "Details and materials", program: "Blender", text: "The pattern on the toe cap, the laces and the seams make the shoe believable up close. Glossy metal against matte leather separates the hard parts from the soft ones." },
        ],
      } },
    "After Midnight": { text: "Commercial for a fictional coffee brand, inspired by mgk's 27 Club Coffee. The beans dance to the sound.",
      fordjupning: {
        rubrik: "The idea",
        uppgift: [
          "Invent a coffee brand of my own, inspired by 27 Club Coffee",
          "Make a commercial with a rock feel, neon light and an amplifier",
          "Make the motion follow the sound",
        ],
        steg: [
          { titel: "The logo", program: "Photoshop", text: "The After Midnight logo is my own design, made in Photoshop. It sits on the coffee bag in the film." },
          { titel: "The scene", program: "Blender", text: "Everything else is made in Blender: the bag, the mug, the amplifier, the candles and the neon sign." },
          { titel: "The motion", program: "Blender, Geometry Nodes and Rigid Body", text: "The animation is a mix of Geometry Nodes and Rigid Body physics simulation." },
          { titel: "Synced to the sound", program: "Blender, Graph Editor", text: "I used Sound to Samples to turn the audio into an animation curve. The curve drives the motion, so it follows the sound without me setting every keyframe by hand." },
        ],
      },
      breakdown: "The scene is built piece by piece, from an empty grid to the finished set." },
    "Latitude Arktis": { typ: "Personal project", text: "Commercial for a drink with ice and pomegranate. Part of my series of spec ads on social media. A personal project with no connection to the brand.",
      fordjupning: {
        rubrik: "The idea",
        uppgift: [
          "Make a spec ad for a real product",
          "Recreate the can in 3D from my own photos",
          "Make ice and pomegranate seeds fall in a natural way",
        ],
        steg: [
          { titel: "The can", program: "Blender", text: "The can is modelled in Blender from the real product." },
          { titel: "The label", program: "Photos, Google Gemini", text: "I photographed the can from several angles. I then had Google Gemini combine the photos into one continuous texture, which I applied to the model." },
          { titel: "The motion", program: "Blender, Rigid Body", text: "The animation is based on a Rigid Body physics simulation. The objects fall, collide and bounce as they would in real life." },
        ],
      } },
    "Mjölner flyger": { titel: "Mjölnir in Flight", typ: "Fan art", text: "Thor's hammer flies low over a stormy landscape and slams into the ground. Lightning strikes the handle, and the cracks in the ground turn from blue to glowing orange." },
    "Tors hammare": { titel: "Thor's Hammer", typ: "School project, fan art", text: "The hammer Mjölnir in a storm of lightning and rain. A school project in digital texturing, where the goal was a model with accurate proportions, custom textures and smart UV mapping.",
      fordjupning: {
        uppgift: [
          "Follow references and keep the proportions accurate",
          "Model with polygons",
          "UV map and build materials so the textures tile efficiently",
          "Create decals as separate geometry with alpha maps",
          "Use custom tileable textures on as much of the asset as possible",
        ],
        steg: [
          { titel: "Shape and proportions", program: "Fusion 360", text: "I built the base shape in CAD from the references, so the proportions were right before I moved on to the details." },
          { titel: "Polygons and UVs", program: "Blender", text: "The hammer head itself is only 428 triangles. The runes are modelled separately so they catch the light for real. I then UV mapped the parts so the textures can tile across the surface." },
          { titel: "Custom textures", program: "Substance 3D Designer", text: "The textures are tileable and made from scratch. They repeat 2 times on the head and 15 times on the handle. The surface stays sharp up close without needing huge textures." },
          { titel: "Decals", program: "Substance 3D Designer and Blender", text: "The triquetra on the head and the patterns on the top and bottom are separate surfaces with alpha maps. They sit on top of the metal, so the same base texture can be used everywhere." },
        ],
      } },
    "Hawas Ice": { typ: "Personal project", text: "Product film where the perfume bottle is built up from glittering particles." },
    "Solglasögon i regn": { titel: "Sunglasses in the Rain", typ: "School project", text: "Test animation of sunglasses in the rain. The glasses belong to the school project Traces (Spår), a campaign for a fictional fashion brand.",
      fordjupning: {
        uppgift: [
          "Create a product collection for the fashion brand Spår",
          "Present the products on a campaign page, both as an overview and in detail",
          "Give the brand a modern feel of technology, sustainability and the future",
          "Make images that look like real photographs",
        ],
        steg: [
          { titel: "The glasses", program: "Blender", text: "I modelled the glasses in Blender, with one large curved lens and slim temples." },
          { titel: "The materials", program: "Substance 3D Painter", text: "The textures are made in Substance 3D Painter. The orange lens stands out against the dark setting and draws the eye to the product." },
          { titel: "The rain", program: "Blender, particle system", text: "The rain is made with Blender's particle system. The film let me test how the product looks in motion, in a setting where it would be used." },
        ],
      } },
    "The Flash": { text: "The emblem charges up and ignites." },
    "Kryptonit": { titel: "Kryptonite", text: "A box from Luthor Corp opens. Superman should stay away." },
    "Höstgungan": { titel: "The Autumn Swing", typ: "Environment", text: "A swing beneath autumn trees at sunset." },
    "Hörlurar": { titel: "Headphones", typ: "Personal project", text: "Product film showing the headphones in several colours." },
    "Ljussabel": { titel: "Lightsaber", text: "Anakin's lightsaber turns from blue to red." },
    "Holiday Coffee": { text: "Product film for a holiday edition coffee tin." },
    "Kastblad": { titel: "Throwing Blade", text: "A throwing blade slams into a stone surface." },
    "Makrolupp": { titel: "Macro Loupe", typ: "Competition entry", text: "A lens for your phone that helps the camera at really close range. My entry in the DailyObjects Reimagine competition.",
      fordjupning: {
        uppgift: [
          "Design a new accessory for the DailyObjects Stack phone case",
          "Attach it using the case's four connection points or MagSafe",
          "Include the brand's logo and follow the range's shapes, colours and materials",
          "Show how the accessory is used",
        ],
        steg: [
          { titel: "The idea", text: "I wanted to make a lens designed for a phone. The loupe attaches with MagSafe and swings into place over the camera." },
          { titel: "The case from CAD", program: "Fusion 360, Blender", text: "The phone case comes from the competition's CAD files, so the measurements match the real case. I exported it from Fusion 360 as OBJ and brought it into Blender." },
          { titel: "The loupe", program: "Blender", text: "I modelled the loupe itself in Blender, part by part: the glass funnel, the lens, the ridged grip and the arm that swings in over the camera." },
          { titel: "The materials", program: "Substance 3D Designer, Blender", text: "I created the textures for the phone case and the MagSafe disc in Substance 3D Designer. I made the rest of the materials in Blender, such as the clear glass and the orange ring that stands out against the blue." },
          { titel: "Taking it apart", program: "Blender", text: "I set Blender to change only the positions of the parts, not their size. When I then scaled along the Z axis, the parts slid apart in a straight line." },
        ],
      },
      breakdown: "The film takes the loupe apart and shows how the parts fit together." },
    "Spår": { titel: "Traces", typ: "School group project", text: "Product image for a campaign for the fictional fashion brand Spår. The glasses, the packaging and the algae are mine. The rest was created by my teammate Robin.",
      fordjupning: {
        uppgift: [
          "Create a product collection for the fashion brand Spår",
          "Present the products on a campaign page, both as an overview and in detail",
          "Include at least one package, with the logo visible on the products",
          "Make images that look like real photographs",
        ],
        steg: [
          { titel: "The glasses", program: "Blender, Substance 3D Painter", text: "I modelled the glasses in Blender and textured them in Substance 3D Painter. The same glasses appear in my film Sunglasses in the Rain." },
          { titel: "The packaging", text: "The packaging is also mine. It carries the brand's logo, so the product and the brand belong together." },
          { titel: "The algae", text: "I made the algae lying next to the products. They tie in with the brand's ideas about nature and sustainability." },
          { titel: "The teamwork", text: "We divided the work within the group. Robin created the rest of what you see in the image." },
        ],
      } },
    "Fin och smutsig": { titel: "Clean and Dirty", typ: "School project", text: "A texturing exercise. Three objects, a case, a pair of glasses and a helmet, each in a clean and a dirty version. The materials for the helmet and the glasses started as photos of my sofa.",
      fordjupning: {
        uppgift: [
          "Texture three objects in Substance 3D Painter",
          "Make a clean and a dirty version of each",
        ],
        steg: [
          { titel: "My own materials", program: "Photos, Substance 3D Sampler", text: "For the helmet and the sunglasses, I photographed the fabric on my own sofa. I turned the photos into materials in Substance 3D Sampler and adjusted them until they suited the objects." },
          { titel: "Clean and dirty", program: "Substance 3D Painter", text: "In Substance 3D Painter, I applied the materials to the models and made the two versions. The film shows them in different light, so the difference in the surface is visible." },
        ],
      } },
    "Borrmaskin": { titel: "Power Drill", typ: "School project", text: "A power drill modelled entirely in Fusion 360, a program that was new to me when I started.",
      fordjupning: {
        uppgift: [
          "Model a power drill in CAD",
          "Work from reference images, collected in PureRef",
          "Make the model realistic, with every detail and rounded edge",
          "Set up simple materials in Blender",
        ],
        steg: [
          { titel: "A new program", program: "Fusion 360", text: "I had never used Fusion 360 before, so the start was difficult. With help from my teacher and tutorials on YouTube, I quickly got into the workflow." },
          { titel: "The model", program: "Fusion 360", text: "The whole drill is modelled in CAD from reference images. The rounded edges catch the light, which makes it look like a real manufactured product." },
          { titel: "The materials", program: "Blender", text: "In Blender, I gave the parts colour, gloss and a metallic feel, so you can tell what each part is made of." },
        ],
      },
      breakdown: "The drill from every angle, and the steps from CAD model to finished image." },
  },

  /* ---------- TESTER ---------- */
  tester: {
    "Ljustest": { titel: "Light Test", text: "My perfume bottle Amber Enigma in real time. Drag to rotate the bottle and move the light with the slider." },
    "Game-test": { titel: "Game-test", text: "A punk fighting game in 1990s style. Five musicians fight for the stage, and only one gets to play the encore. Start with Trial to learn the buttons." },
  },

  /* ---------- SKILLS ---------- */
  process: { rubrik: "From CAD to finished product", text: "How the roller skate was made, step by step." },

  // Allt som är ord på knappar, rubriker, färdigheter och steg
  ord: {
    "Modellering": "Modelling", "CAD, polygoner och skulptering": "CAD, polygons and sculpting",
    "Texturering": "Texturing", "Egna material med slitage och detaljer": "Custom materials with wear and detail",
    "Ljussättning": "Lighting", "Stämning som passar produkten": "Mood that suits the product",
    "Animation": "Animation", "Produktfilm, kamera och effekter": "Product films, camera and effects",
    "Rendering": "Rendering", "Färdiga produktbilder": "Finished product images",
    "Det här kan jag": "What I do", "Program": "Software",
    "Polygoner": "Polygons", "Skulptering": "Sculpting", "Klar!": "Done!",

    "Om mig": "About", "Tester": "Tests", "Kontakt": "Contact", "Kontakta mig": "Contact me",
    "Se mina jobb": "See my work", "Vad jag kan": "What I do", "Vem jag är": "Who I am", "{n} projekt": "{n} projects",
    "Utvalda projekt": "Selected projects", "Fler projekt": "More projects",
    "Alla": "All", "Bilder": "Images", "Filmer": "Films", "Filtrera": "Filter", "Inga verk här ännu.": "Nothing here yet.",
    "Se hela projektet": "See the full project", "Se {n} verk": "See {n} projects", "Visa {n} verk med {s}": "Show {n} projects with {s}", "Se {s}": "See {s}",
    "← Alla projekt": "← All projects", "Fokus": "Focus", "Tid": "Time", "År": "Year", " och ": " and ",
    "Uppgiften": "The brief", "Så löste jag den": "How I solved it",
    "Så gjordes den": "Breakdown", "Föregående": "Previous", "Nästa": "Next", "Öppna bilden i full storlek": "Open the image full size",
    "Mitt CV (PDF)": "My CV (PDF)", "Kopiera adressen": "Copy address", "Kopierad": "Copied", "Markera adressen och kopiera": "Select the address and copy",
    "Välj test": "Choose a test", "Starta om": "Restart", "Helskärm": "Full screen", "Stäng": "Close", "Öppna i ny flik": "Open in new tab", "Ladda ner {s}": "Download {s}", "Kör {s}": "Run {s}",
    "Hoppa till innehållet": "Skip to content", "Huvudmeny": "Main menu", "Genvägar": "Shortcuts",
    "Utan titel": "Untitled", "Hittar inte filen {s}": "Cannot find the file {s}",
  },

};
