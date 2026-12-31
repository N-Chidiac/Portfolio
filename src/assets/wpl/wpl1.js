import aboutMe from "./wpl1/about-me.webp";
import calculator from "./wpl1/calculator.webp";
import dashboard from "./wpl1/dashboard.webp";
import digitalClock from "./wpl1/digital-clock.webp";
import funFacts from "./wpl1/fun-facts.webp";
import loginPage from "./wpl1/animated-login-page.webp";
import mockups from "./wpl1/mockups.webp";
import moodboards from "./wpl1/moodboards.webp";
import motivation from "./wpl1/motivation.webp";
import portfolioWebsite from "./wpl1/portfolio-website.webp";
import restaurant from "./wpl1/take-away-restaurant.webp";
import schetsen from "./wpl1/schetsen.webp";
import schetsenFeedback from "./wpl1/schetsen-feedback.webp";
import skills from "./wpl1/skills.webp";
import timeline from "./wpl1/timeline.webp";
import wireframes from "./wpl1/wireframes.webp";

// Bestandsboom van de portfolio-website uit WPL 1 (staat niet meer online). De
// contactpagina is weggelaten: daar staan persoonlijke gegevens op.
export const portfolioTree = [
  {
    folder: "Portfolio",
    files: [
      { name: "about-me.md", src: aboutMe, alt: "Pagina 'Hello world!' met voorstelling en foto" },
      { name: "motivation.md", src: motivation, alt: "Pagina 'Waarom ik voor DVO koos'" },
    ],
  },
  {
    folder: "projects/school/",
    files: [
      {
        name: "portfolio-website.md",
        src: portfolioWebsite,
        alt: "Projectpagina Portfolio Website",
      },
      {
        name: "take-away-restaurant.md",
        src: restaurant,
        alt: "Projectpagina PE Take-Away / Restaurant Website",
      },
    ],
  },
  {
    folder: "projects/personal/",
    files: [
      { name: "animated-login-page.md", src: loginPage, alt: "Projectpagina Animated Login Page" },
      { name: "calculator.md", src: calculator, alt: "Projectpagina Calculator App" },
      { name: "digital-clock.md", src: digitalClock, alt: "Projectpagina Digital Clock" },
    ],
  },
  {
    folder: "Extra",
    files: [
      { name: "skills.js", src: skills, alt: "Pagina met skills als JavaScript-objecten" },
      { name: "fun-facts.json", src: funFacts, alt: "Pagina met fun facts als JSON" },
      { name: "timeline.html", src: timeline, alt: "Pagina met tijdlijn als HTML" },
    ],
  },
];

// Reflectie Dashboard CV. "blocks": tekst (string) of { title, items }. In de
// beelden zijn adres, telefoonnummer en e-mailadres onleesbaar gemaakt.
export const dashboardIteraties = [
  {
    title: "Iteratie 1",
    blocks: [
      "In de eerste week heb ik de basis gelegd voor het project door het maken van schetsen, het verzamelen van content en het uitvoeren van research. Omdat ik hier vlot mee opschoot, heb ik in dezelfde week al een ruwe wireframe uitgewerkt in Figma.",
      {
        title: "Ontvangen feedback",
        items: [
          "Geen scherpe hoeken gebruiken bij kaartjes (komen te agressief over).",
          "Minder lijstjes gebruiken en liever een alternatieve structuur toepassen, bijvoorbeeld een timeline voor werk- en studie-ervaring.",
          "Persoonlijke contactgegevens (adres, telefoonnummer, e-mailadres) toevoegen.",
        ],
      },
      "Verwerking van de feedback: Ik heb alle kaartjes voorzien van afgeronde hoeken, het gebruik van lijstjes sterk verminderd en zowel mijn studie- als werkervaring in een horizontale timeline geplaatst. Voor mijn huidige en behaalde doelen heb ik een checklist-achtig ontwerp gemaakt waarbij behaalde doelen subtiel zijn uitgegrijsd.",
    ],
    images: [
      { src: schetsen, alt: "Eerste schetsen van de onderdelen van het dashboard" },
      { src: schetsenFeedback, alt: "Schetsen van het dashboard, aangepast na feedback" },
    ],
  },
  {
    title: "Iteratie 2",
    blocks: [
      "Deze week stonden de uitwerking en verfijning van de wireframes centraal. Ik heb twee varianten gemaakt en uiteindelijk de sterkste elementen uit beide versies samengevoegd tot één definitief ontwerp.",
      {
        title: "Ontvangen feedback",
        items: [
          "De scrollbalk bij de timeline van studie en werkervaring behouden (niet overstappen op het alternatieve ontwerp).",
          "Huidige en behaalde doelen samenvoegen in één kaartje.",
          "Consistentie in lettertypes en groottes doorvoeren.",
        ],
      },
      "Verwerking van de feedback: Ik heb de scrollbalk behouden, de twee doelkaarten samengevoegd tot één overzichtelijk component en het ontwerp beperkt tot slechts twee lettertypes met vaste groottes per hiërarchische categorie (titel, bodytekst, etc.).",
    ],
    images: [{ src: wireframes, alt: "Twee varianten van de wireframe van het dashboard" }],
  },
  {
    title: "Iteratie 3",
    blocks: [
      "Deze iteratie richtte zich op het ontwikkelen van een moodboard en het uitwerken van visuele mockups.",
      "Voor het moodboard heb ik twee richtingen verkend: zwart/groen en zwart/roze. Omdat een donkere uitstraling goed bij mijn persoonlijkheid past, heb ik bewust voor donkere basiskleuren gekozen.",
      {
        title: "Feedback op het moodboard:",
        items: [
          "Geen neonkleuren gebruiken.",
          "Zorgen dat het moodboard niet te druk wordt qua kleur- en stijlvariatie.",
        ],
      },
      {
        title: "Feedback op de visuele mockups:",
        items: [
          "Letten op uitlijning en consistentie.",
          "Tekstkleur uniform maken.",
          "Enkele kleine persoonlijke voorkeuren van teamgenoten.",
        ],
      },
      "Verwerking van de feedback: Ik heb neonkleuren vermeden en het aantal stijlen en kleuren bewust beperkt gehouden. In de mockups heb ik overal witte tekst gebruikt, uitlijning tot op de pixel gecorrigeerd en enkele visuele elementen verrijkt met subtiele achtergrondfoto’s en drop shadows. Hoewel mijn persoonlijke voorkeur uitging naar zwart/groen, heb ik beide kleuropties volledig uitgewerkt om op het einde een weloverwogen keuze te kunnen maken.",
    ],
    images: [
      { src: moodboards, alt: "Moodboards in zwart/groen en zwart/roze" },
      { src: mockups, alt: "Visuele mockups in beide kleurrichtingen" },
    ],
  },
  {
    title: "Iteratie 4",
    blocks: [
      "In de laatste iteratie heb ik alle componenten samengebracht in één definitief dashboard en enkele kleine finetuning-aanpassingen uitgevoerd.",
      {
        title: "Ontvangen feedback & laatste aanpassingen:",
        items: [
          "Controle en correctie van tekstuitlijning overal in het dashboard.",
          "Contrast van uitgegrijsde (behaalde) doelen verhoogd voor betere leesbaarheid.",
          "Meer ademruimte rond de hero-tekst toegevoegd.",
          "Iconen bij contactgegevens voorzien van hoger contrast.",
        ],
      },
      "Na deze aanpassingen was het dashboard volledig afgewerkt, visueel rustig en toch persoonlijk, met een consistente stijl en optimale leesbaarheid. Uiteindelijk heb ik gekozen voor het zwart en groene ontwerp, dat zowel mijn voorkeur had als die van mijn groepsgenoten.",
      "Deze vier iteraties hebben gezorgd voor een gestructureerd en doordacht ontwerpproces waarbij feedback telkens snel en concreet werd vertaald naar verbeteringen. Het eindresultaat is een modern, donker dashboard-CV dat zowel professioneel als persoonlijk aanvoelt.",
    ],
    images: [{ src: dashboard, alt: "Definitief dashboard-CV in zwart en groen" }],
  },
];

// Eindreflectie WPL 1: een lege regel in de tekst is een nieuwe alinea.
export const rollenWpl1 = [
  {
    title: "Rol 1: Creatieve Vormgever",
    text: "Tijdens Werkplekleren 1 (WPL1) heb ik vooral geleerd hoe ik een opdracht beter kan begrijpen en vertalen naar een visueel idee. In het begin vond ik het moeilijk om te starten, maar door te werken met moodboards en schetsen lukte dit steeds beter.\n\nBij de projecten op mijn publieke website is te zien hoe ik van een idee naar een eerste ontwerp ga. Ik heb geleerd om na te denken over kleuren, typografie en gebruiksvriendelijkheid, al vind ik dit soms nog uitdagend. De praktische uitwerking in designprogramma's lukt ondertussen vlotter en ik leer stap voor stap werken met de juiste bestandsformaten. Datavisualisatie heb ik nog niet veel gedaan, maar ik begrijp wel de basis en wil hier later sterker in worden.",
  },
  {
    title: "Rol 2: Front-end Ontwikkelaar",
    text: "Front-end ontwikkeling is voor mij nog een leerproces. Ik kan eenvoudige aanpassingen doen en begrijp hoe design en code samenwerken. Soms bots ik nog op technische problemen, maar ik probeer oplossingen te zoeken via feedback, opzoekwerk of door hulp te vragen. Projectmatig werken was wennen, maar ik heb geleerd om beter te plannen en deadlines te respecteren, ook al lukt dit niet altijd perfect.",
  },
  {
    title: "Rol 3: Communicator / Teamspeler",
    text: "Tijdens WPL1 heb ik geleerd om duidelijker te communiceren over mijn werk. Ik probeer mijn keuzes beter uit te leggen en correct vakjargon te gebruiken. In groepswerken nam ik actief deel aan overlegmomenten en stond ik open voor feedback van anderen. Samenwerken verloopt voor mij meestal goed en helpt mij om bij te leren.",
  },
  {
    title: "Rol 4: Levenslang Lerende",
    text: "Ik heb gemerkt dat zelfreflectie belangrijk is om te groeien. Door feedback te krijgen, ben ik kritischer naar mijn eigen werk gaan kijken. Ik ben me ook bewuster geworden van thema's zoals duurzaamheid en privacy binnen digitale projecten. Daarnaast probeer ik mezelf bij te scholen via tutorials en inspiratie online, omdat digitale vormgeving constant verandert.",
  },
];

export const kwadrantenWpl1 = [
  {
    title: "Kwadrant 1",
    cells: {
      // Met een zacht afbreekteken, voor smalle schermen.
      Kernkwaliteit: "Doorzettings\u00ADvermogen",
      Valkuil: "Te lang blijven twijfelen",
      Allergie: "Onverschilligheid",
      Uitdaging: "Sneller beslissingen nemen",
    },
  },
  {
    title: "Kwadrant 2",
    cells: {
      Kernkwaliteit: "Creativiteit",
      Valkuil: "Onzekerheid over werk",
      Allergie: "Te strikt denken",
      Uitdaging: "Vertrouwen in eigen ideeën",
    },
  },
];

export const xFactorWpl1 = {
  "(Em)passie":
    "Ik haal veel motivatie uit visueel ontwerp en het werken aan mijn portfolio. Het zien groeien van mijn projecten geeft mij voldoening. Wanneer ik bezig ben met ontwerpen, verlies ik soms de tijd uit het oog, wat toont dat ik hier echt interesse in heb.",
  Ondernemend:
    "Ik heb nieuwe tools en technieken uitgetest, ook wanneer ik dit spannend vond. Door te experimenteren heb ik ontdekt wat bij mij past en waar mijn sterktes liggen. Ik durfde uit mijn comfortzone te stappen om bij te leren.",
  Samenwerken:
    "Tijdens groepswerken heb ik geleerd om samen tot oplossingen te komen. Ik probeerde actief te luisteren naar anderen, feedback te geven en deze ook te aanvaarden. Dit gaf mij nieuwe inzichten.",
  Internationaal:
    "Ik maak regelmatig gebruik van Engelstalige tutorials en documentatie. Hierdoor begrijp ik vaktermen beter en kan ik zelfstandig informatie opzoeken binnen het internationale veld van digitale vormgeving.",
};
