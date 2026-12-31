<script setup>
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import DocumentSheets from "@/components/DocumentSheets.vue";
import EditorWindow from "@/components/EditorWindow.vue";
import StageLogbook from "@/components/StageLogbook.vue";
import SwatchFan from "@/components/SwatchFan.vue";
import TabPanels from "@/components/TabPanels.vue";
import TheButton from "@/components/TheButton.vue";
import TheFooter from "@/components/TheFooter.vue";
import TheHeader from "@/components/TheHeader.vue";
import ZoomImage from "@/components/ZoomImage.vue";
import { beoordelingen, intervisies } from "@/assets/wpl/documenten";
import { ontwikkelgesprekken } from "@/assets/wpl/ontwikkelgesprekken";
import { stagelogboek } from "@/assets/wpl/stagelogboek";
import { xFactorWpl2, xFactorWpl3 } from "@/assets/wpl/xfactor";
import {
  dashboardIteraties,
  kwadrantenWpl1,
  portfolioTree,
  rollenWpl1,
  xFactorWpl1,
} from "@/assets/wpl/wpl1";
import shot1 from "@/assets/wpl/rbgh1.png";
import shot2 from "@/assets/wpl/rbgh2.png";
import shot3 from "@/assets/wpl/rbgh3.png";
import shot4 from "@/assets/wpl/rbgh4.png";
import shot5 from "@/assets/wpl/rbgh5.png";
import shot6 from "@/assets/wpl/rbgh6.png";

// De pagina is een map met drie tabbladen; elk tabblad heeft hoofdstukken. Het
// hoofdstuk staat in de URL (/wpl#stagelogboek), zodat je ernaar kan linken.
const folders = [
  {
    title: "WPL 3",
    chapters: [
      { id: "aim-wpl3", title: "AIM-reflectie op voorbije periode", part: "Eindreflectie" },
      { id: "meenemen-wpl3", title: "Wat neem ik mee naar volgende WPL", part: "Eindreflectie" },
      { id: "x-factor-wpl3", title: "Reflectie over X-factor", part: "Eindreflectie" },
      { id: "stagelogboek", title: "Stagelogboek" },
      { id: "ontwikkelingsgesprekken", title: "Overzicht ontwikkelingsgesprekken" },
      { id: "beoordelingsdocumenten", title: "Beoordelingsdocumenten driehoeksgesprekken" },
      { id: "intervisieopdrachten", title: "Intervisieopdrachten" },
    ],
  },
  {
    title: "WPL 2",
    chapters: [
      { id: "case", title: "Casebeschrijving" },
      { id: "learnings", title: "Mijn aandeel en learnings" },
      { id: "aim-wpl2", title: "AIM reflectie", part: "Eindreflectie" },
      { id: "meenemen-wpl2", title: "Wat ik meeneem naar volgend jaar", part: "Eindreflectie" },
      { id: "x-factor-wpl2", title: "X-factor-reflectie", part: "Eindreflectie" },
    ],
  },
  {
    title: "WPL 1",
    chapters: [
      { id: "portfolio-wpl1", title: "Portfolio website" },
      { id: "dashboard-cv", title: "Dashboard CV" },
      { id: "situering-wpl1", title: "Situering binnen Profiel DVO", part: "Eindreflectie" },
      { id: "aim-wpl1", title: "AIM-reflectie op de voorbije periode", part: "Eindreflectie" },
      {
        id: "vooruitblik-wpl1",
        title: "Vooruitblik: Wat neem ik mee naar WPL2?",
        part: "Eindreflectie",
      },
      { id: "x-factor-wpl1", title: "Reflectie over de X-factor", part: "Eindreflectie" },
    ],
  },
];
const chapters = folders.flatMap((folder) => folder.chapters);

const kernkwadranten = [
  { id: 1, title: "Kernkwadrant 1: zelfstandigheid" },
  { id: 2, title: "Kernkwadrant 2: leergierigheid" },
];

const shots = [
  { src: shot1, alt: "Image of red bull gaming hub homepage" },
  { src: shot2, alt: "Image of streams section on red bull gaming hub homepage" },
  { src: shot3, alt: "Image of contact page of red bull gaming hub" },
  { src: shot4, alt: "Image of healthy gaming tips page on red bull gaming hub website" },
  { src: shot5, alt: "Image of contact page of red bull gaming hub website" },
  { src: shot6, alt: "Image of events section on team page on red bull gaming hub website" },
];

// Het logboek en de gesprekken verwijzen naar elkaar.
const logDate = ref(stagelogboek[0].datum);
const talkIndex = ref(0);
const talkDates = ontwikkelgesprekken.map((talk) => talk.datum);

function openTalk(date) {
  talkIndex.value = talkDates.indexOf(date);
  router.push({ hash: "#ontwikkelingsgesprekken" });
}

const route = useRoute();
const router = useRouter();
const cover = useTemplateRef("cover");
const sheet = useTemplateRef("sheet");

const current = computed(
  () => chapters.find((chapter) => `#${chapter.id}` === route.hash) ?? chapters[0],
);
const currentFolder = computed(() =>
  folders.find((folder) => folder.chapters.includes(current.value)),
);
const next = computed(() => {
  const chapter = chapters[chapters.indexOf(current.value) + 1];
  if (!chapter) return null;
  const folder = folders.find((item) => item.chapters.includes(chapter));
  return { id: chapter.id, title: folder === currentFolder.value ? chapter.title : folder.title };
});

const partOf = (id) => chapters.find((chapter) => chapter.id === id).part;

// "until-found": Ctrl + F vindt ook tekst op de bladen die niet openliggen.
const hiddenUnless = (id) => (id === current.value.id ? null : "until-found");

let foundByBrowser = false;
function find(id) {
  foundByBrowser = true;
  router.replace({ hash: `#${id}` });
}

watch(current, async (chapter) => {
  if (foundByBrowser) {
    // De browser scrolt zelf naar het zoekresultaat.
    foundByBrowser = false;
    return;
  }
  await nextTick();
  document.querySelector(`#${chapter.id} h3`)?.focus({ preventScroll: true });
  // Naast elkaar: enkel terug naar boven als de bovenkant uit beeld is.
  const stacked = sheet.value.offsetTop - cover.value.offsetTop > 100;
  if (stacked) sheet.value.scrollIntoView();
  else if (cover.value.getBoundingClientRect().top < 0) cover.value.scrollIntoView();
});
</script>

<template>
  <header>
    <TheHeader>
      <template #title>WPL</template>
      <template #subtitle>WPL1, WPL2 & WPL3</template>
    </TheHeader>
  </header>
  <main>
    <nav class="folder-tabs" aria-label="Werkplekleren">
      <RouterLink
        v-for="folder in folders"
        :key="folder.title"
        :to="{ hash: `#${folder.chapters[0].id}` }"
        class="folder-tab"
        :class="{ open: folder === currentFolder }"
        :aria-current="folder === currentFolder ? 'true' : null"
        >{{ folder.title }}</RouterLink
      >
    </nav>

    <div ref="cover" class="cover">
      <nav class="contents" :aria-label="`Inhoud ${currentFolder.title}`">
        <ul>
          <template v-for="(chapter, index) in currentFolder.chapters" :key="chapter.id">
            <li
              v-if="chapter.part && chapter.part !== currentFolder.chapters[index - 1]?.part"
              class="contents-part"
            >
              {{ chapter.part }}
            </li>
            <li :class="{ nested: chapter.part }">
              <RouterLink
                :to="{ hash: `#${chapter.id}` }"
                :aria-current="chapter === current ? 'true' : null"
                ><span>{{ chapter.title }}</span></RouterLink
              >
            </li>
          </template>
        </ul>
      </nav>

      <div ref="sheet" class="sheet">
        <div class="page">
          <h2 class="sr-only">{{ currentFolder.title }}</h2>
          <div class="chapters">
            <section
              id="aim-wpl3"
              class="chapter"
              :hidden.attr="hiddenUnless('aim-wpl3')"
              @beforematch="find('aim-wpl3')"
            >
              <p v-if="partOf('aim-wpl3')" class="part">{{ partOf("aim-wpl3") }}</p>
              <h3 tabindex="-1">AIM-reflectie op voorbije periode</h3>
              <div class="prose opening">
                <p>
                  Sinds 18 november 2026 loop ik van woensdag tot vrijdag stage bij Alpine Digital
                  in Hasselt, in het team dat websites bouwt met Craft CMS. De eerste weken leerde
                  ik Craft kennen via CraftQuest en eigen oefenprojecten. Daarna kreeg ik mijn
                  hoofdopdracht: de
                  <mark
                    >boilerplate waarmee het bedrijf nieuwe websites opstart, opnieuw opbouwen in
                    Craft 6</mark
                  >. Die versie zit nog in bèta en draait op Laravel in plaats van Yii.
                </p>
                <p>
                  Wat ik vooral fijn vond, is dat <mark>ik iets nieuws kon leren</mark> en dat ik
                  voor de verandering opnieuw in <mark>een echte werkomgeving</mark> zat. Ik kreeg
                  veel vrijheid: ik maakte zelf mijn tickets aan in Linear en mocht kiezen hoe groot
                  of klein ik ze maakte. Tegelijk hoorde ik echt bij het team, met elke dag een
                  standup en geregeld een dev guild, waarin we bespreken hoe de interne werking
                  beter kan. Ook de klantpagina die ik mocht samenstellen was een leuke afwisseling.
                  Ik vulde de sections met teksten, foto’s en iconen en koos per blok een
                  kleurcombinatie uit het vaste palet.
                </p>
                <p>
                  Het moeilijkste vond ik dat ik
                  <mark>zoveel nieuwe technologieën tegelijk moest leren</mark>, want elk onderdeel
                  was op zich al pittig. Craft, Twig, DDEV, GitLab, Linear en de overstap van Yii
                  naar Laravel kwamen in een paar weken samen. De bèta maakte het niet eenvoudiger.
                  Veel plugins bestaan nog niet voor Craft 6, en de update naar bèta 4 gaf
                  foutmeldingen, waardoor ik ze moest terugdraaien. Bij een fout was het dus niet
                  altijd duidelijk of die aan mijn code lag of aan Craft zelf.
                </p>
                <p>
                  Mijn belangrijkste inzicht kwam uit een ontwikkelingsgesprek waarin ik moest
                  nadenken over waarom de boilerplate bestaat. Ze bespaart tijd bij elk nieuw
                  project, waardoor de klant minder betaalt. Sindsdien zie ik ze niet meer als een
                  puur technische opdracht. Ik leerde ook dat wachten soms een betere keuze is dan
                  een omweg bouwen: voor veel ontbrekende plugins besloten we geen alternatief te
                  zoeken. Wat nog niet werkt, krijgt een duidelijke TODO in de code. Die manier van
                  werken neem ik mee naar het vervolg van mijn stage:
                  <mark>eerst weten waarom ik iets bouw, en goed bijhouden wat nog open staat</mark
                  >.
                </p>
                <p>
                  Ik ben het meest trots dat ik de boilerplate
                  <mark
                    >from scratch heb kunnen opbouwen in een technologie die zelf nog niet af
                    is</mark
                  >, met relatief weinig hulp. Ik zette onder andere de projectstructuur, de
                  templates, de meertaligheid en een account flow zonder de Commerce-plugin op. Ik
                  maakte ook een setup-command dat nieuwe projecten klaarzet. Nog niet alles werkt,
                  omdat we op bepaalde plugins wachten, maar er staat een basis waar ik of de
                  collega’s meteen op verder kunnen bouwen wanneer er updates beschikbaar zijn.
                </p>
              </div>
            </section>
            <section
              id="meenemen-wpl3"
              class="chapter"
              :hidden.attr="hiddenUnless('meenemen-wpl3')"
              @beforematch="find('meenemen-wpl3')"
            >
              <p v-if="partOf('meenemen-wpl3')" class="part">{{ partOf("meenemen-wpl3") }}</p>
              <h3 tabindex="-1">Wat neem ik mee naar volgende WPL</h3>
              <TabPanels :items="kernkwadranten" label="Kernkwadranten" v-slot="{ item }">
                <div class="quadrant-row">
                  <template v-if="item.id === 1"
                    ><dl class="quadrant">
                      <div>
                        <dt>Kernkwaliteit: zelfstandigheid</dt>
                        <dd>
                          Ik pak een opdracht zelf vast en zoek eerst zelf naar een oplossing.
                        </dd>
                      </div>
                      <div>
                        <dt>Valkuil: te veel op mezelf werken</dt>
                        <dd>Anderen weten niet altijd hoever ik sta of welke keuzes ik maak.</dd>
                      </div>
                      <div>
                        <dt>Allergie: afhankelijkheid</dt>
                        <dd>Bij elke stap wachten tot iemand anders zegt wat er moet gebeuren.</dd>
                      </div>
                      <div>
                        <dt>Uitdaging: afstemmen</dt>
                        <dd>Op vaste momenten laten zien wat ik doe en op tijd feedback vragen.</dd>
                      </div>
                    </dl>
                    <div class="prose">
                      <p>
                        Zelfstandigheid is
                        <mark>de kwaliteit die ik tijdens deze stage het meest heb gebruikt</mark>.
                        Ik leerde Craft via een online cursus en gaf zelf aan wanneer ik klaar was
                        voor de volgende stap. Daarna bouwde ik de boilerplate grotendeels alleen
                        op, met mijn eigen tickets en planning in Linear. Ik zou die zelfstandigheid
                        nog meer kunnen inzetten om zelf taken voor te stellen, in plaats van alleen
                        de taken uit te voeren die ik krijg.
                      </p>
                      <p>
                        De keerzijde is dat mijn begeleiders
                        <mark>niet altijd goed zicht hadden op mijn werk</mark>. Dat kwam ook terug
                        in mijn laatste ontwikkelingsgesprek voor de vakantie. Als ik goed bezig
                        ben, ga ik gewoon door naar het volgende ticket en sta ik er niet bij stil
                        dat iemand anders wil weten wat er klaar is.
                      </p>
                      <p>
                        Mijn uitdaging is dus om <mark>sneller af te stemmen</mark>. We spraken
                        concreet af dat ik Robin of Tristan verwittig als een ticket of hoofdticket
                        klaar is, en dat we dan kort samen syncen. Dat dit werkt, merkte ik dezelfde
                        dag nog: Robin bekeek mijn setup-command, gaf feedback en ik kon die meteen
                        verwerken. Inhoudelijk wil ik verder groeien in Laravel en een eigen plugin
                        voor Craft 6 bouwen.
                      </p>
                    </div></template
                  >
                  <template v-else
                    ><dl class="quadrant">
                      <div>
                        <dt>Kernkwaliteit: leergierigheid</dt>
                        <dd>Ik leer graag nieuwe dingen en wil begrijpen waarom iets werkt.</dd>
                      </div>
                      <div>
                        <dt>Valkuil: te veel tegelijk willen</dt>
                        <dd>Ik neem zoveel nieuws op dat het overweldigend wordt.</dd>
                      </div>
                      <div>
                        <dt>Allergie: onverschilligheid</dt>
                        <dd>Blijven doen wat je al kent, zonder interesse in iets nieuws.</dd>
                      </div>
                      <div>
                        <dt>Uitdaging: focus</dt>
                        <dd>Kiezen wat nu belangrijk is en de rest bewust voor later houden.</dd>
                      </div>
                    </dl>
                    <div class="prose">
                      <p>
                        <mark>Iets nieuws kunnen leren was voor mij het fijnste aan deze stage</mark
                        >. Mijn leergierigheid hielp mij om in enkele weken van een eerste
                        kennismaking met Craft naar een eigen boilerplate in Craft 6 te gaan. Ik
                        zette niet alleen bestanden over, maar zocht ook uit waarom iets in Laravel
                        anders werkt dan in Yii. Die verschillen bundelde ik in een differences.md.
                        Mijn creatieve kant, uit mijn opleiding schilderen en decoratie en uit de
                        ontwerpvakken, kan ik op stage nog meer inzetten.
                      </p>
                      <p>
                        Mijn valkuil is dat <mark>alles tegelijk op mij afkomt</mark>. Dat voelde ik
                        deze periode duidelijk, omdat bijna elk onderdeel van de opdracht nieuw was.
                        Daarnaast liepen ook de andere vakken door, met onder meer Laravel en D3.
                        Dan is het moeilijk om te bepalen wat ik eerst grondig moet kennen en wat
                        nog even kan wachten.
                      </p>
                      <p>
                        Mijn uitdaging is om <mark>meer te focussen</mark>. Mijn werkplekcoaches
                        kunnen mij helpen door aan te geven wat ik echt moet beheersen en wat ik
                        gewoon mag opzoeken. Volgende periode wil ik ook meer ervaring opdoen met
                        design en datavisualisatie.
                      </p>
                    </div></template
                  >
                </div></TabPanels
              >
            </section>
            <section
              id="x-factor-wpl3"
              class="chapter"
              :hidden.attr="hiddenUnless('x-factor-wpl3')"
              @beforematch="find('x-factor-wpl3')"
            >
              <p v-if="partOf('x-factor-wpl3')" class="part">{{ partOf("x-factor-wpl3") }}</p>
              <h3 tabindex="-1">Reflectie over X-factor</h3>
              <SwatchFan :items="xFactorWpl3" />
            </section>
            <section
              id="stagelogboek"
              class="chapter"
              :hidden.attr="hiddenUnless('stagelogboek')"
              @beforematch="find('stagelogboek')"
            >
              <p v-if="partOf('stagelogboek')" class="part">{{ partOf("stagelogboek") }}</p>
              <h3 tabindex="-1">Stagelogboek</h3>
              <StageLogbook
                v-model:date="logDate"
                :days="stagelogboek"
                :talk-dates="talkDates"
                @open-talk="openTalk"
              />
            </section>
            <section
              id="ontwikkelingsgesprekken"
              class="chapter"
              :hidden.attr="hiddenUnless('ontwikkelingsgesprekken')"
              @beforematch="find('ontwikkelingsgesprekken')"
            >
              <p v-if="partOf('ontwikkelingsgesprekken')" class="part">
                {{ partOf("ontwikkelingsgesprekken") }}
              </p>
              <h3 tabindex="-1">Overzicht ontwikkelingsgesprekken</h3>
              <TabPanels
                v-model="talkIndex"
                :items="ontwikkelgesprekken"
                label="Ontwikkelingsgesprekken"
                v-slot="{ item }"
              >
                <p v-if="item.note" class="prose">{{ item.note }}</p>
                <div v-else class="talk">
                  <div>
                    <h4>Besproken topics</h4>
                    <ul>
                      <li v-for="topic in item.topics" :key="topic">{{ topic }}</li>
                    </ul>
                  </div>
                  <div class="growth">
                    <h4>Persoonlijke groei</h4>
                    <p>{{ item.growth }}</p>
                  </div>
                  <RouterLink
                    class="to-log"
                    :to="{ hash: '#stagelogboek' }"
                    @click="logDate = item.datum"
                    >Bekijk deze dag in het stagelogboek
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 12h16M14 6l6 6-6 6" /></svg
                  ></RouterLink></div
              ></TabPanels>
            </section>
            <section
              id="beoordelingsdocumenten"
              class="chapter"
              :hidden.attr="hiddenUnless('beoordelingsdocumenten')"
              @beforematch="find('beoordelingsdocumenten')"
            >
              <p v-if="partOf('beoordelingsdocumenten')" class="part">
                {{ partOf("beoordelingsdocumenten") }}
              </p>
              <h3 tabindex="-1">Beoordelingsdocumenten driehoeksgesprekken</h3>
              <DocumentSheets :documents="beoordelingen" />
            </section>
            <section
              id="intervisieopdrachten"
              class="chapter"
              :hidden.attr="hiddenUnless('intervisieopdrachten')"
              @beforematch="find('intervisieopdrachten')"
            >
              <p v-if="partOf('intervisieopdrachten')" class="part">
                {{ partOf("intervisieopdrachten") }}
              </p>
              <h3 tabindex="-1">Intervisieopdrachten</h3>
              <DocumentSheets :documents="intervisies" />
            </section>
            <section
              id="case"
              class="chapter"
              :hidden.attr="hiddenUnless('case')"
              @beforematch="find('case')"
            >
              <p v-if="partOf('case')" class="part">{{ partOf("case") }}</p>
              <h3 tabindex="-1">Casebeschrijving</h3>
              <div class="prose flow">
                <p>
                  Voor de WPL2-case werkte ik mee aan de ontwikkeling van de Red Bull Gaming Hub
                  website, een platform gericht op de gaming community rond Red Bull. Het doel van
                  deze case was om <mark>een moderne, interactieve website te creëren</mark> waar
                  teams, spelers en content overzichtelijk gepresenteerd worden.
                </p>
                <p>
                  De website is opgebouwd met een sterke focus op
                  <mark>gebruiksvriendelijkheid, visuele hiërarchie en performance</mark>. Er werd
                  gewerkt aan verschillende onderdelen zoals teamoverzichten, dynamische
                  contentweergave en interactieve elementen die de beleving van de gebruiker
                  versterken. Daarnaast lag de nadruk op een consistente stijl die aansluit bij de
                  branding van Red Bull Gaming.
                </p>
                <p>
                  Tijdens de ontwikkeling werd er rekening gehouden met responsiviteit, zodat de
                  website op verschillende schermgroottes optimaal functioneert. De structuur van de
                  applicatie werd opgezet op een manier die schaalbaar is, zodat toekomstige
                  uitbreidingen eenvoudig kunnen worden toegevoegd.
                </p>
                <p>
                  Deze case gaf een realistische kijk op hoe
                  <mark>een grotere webapplicatie in teamverband</mark> wordt opgebouwd, met
                  aandacht voor design, development en samenwerking.
                </p>
              </div>
              <ul class="shots">
                <li v-for="shot in shots" :key="shot.src">
                  <img :src="shot.src" :alt="shot.alt" width="400" height="190" />
                </li>
              </ul>
            </section>
            <section
              id="learnings"
              class="chapter"
              :hidden.attr="hiddenUnless('learnings')"
              @beforematch="find('learnings')"
            >
              <p v-if="partOf('learnings')" class="part">{{ partOf("learnings") }}</p>
              <h3 tabindex="-1">Mijn aandeel en learnings</h3>
              <div class="prose">
                <p>
                  Binnen dit project was ik
                  <mark>verantwoordelijk voor de frontendontwikkeling</mark> en het uitwerken van
                  verschillende onderdelen van de gebruikersinterface. Ik werkte aan het bouwen van
                  pagina's en componenten, waarbij ik instond voor de structuur, styling en
                  interactieve elementen. Daarnaast vertaalde ik het design naar werkende code, met
                  aandacht voor herbruikbare componenten en een consistente UI.
                </p>
                <p>
                  Ik hielp ook mee met het oplossen van bugs en het optimaliseren van bestaande
                  onderdelen om de gebruikerservaring vlot en stabiel te houden. Doorheen het
                  project stemde ik regelmatig af met het team om ervoor te zorgen dat de
                  implementatie overeenkwam met het design en de verwachtingen.
                </p>
                <p>
                  Uit deze case heb ik vooral geleerd hoe belangrijk
                  <mark>duidelijke communicatie en structuur</mark> zijn binnen een teamproject.
                  Technisch heb ik mijn kennis van frontend development verder verdiept, vooral in
                  component-based werken, responsive design en het bouwen van schaalbare interfaces.
                  Ook ben ik bewuster gaan nadenken over codekwaliteit, herbruikbaarheid en het
                  ontwikkelen binnen een professionele workflow.
                </p>
              </div>
            </section>
            <section
              id="aim-wpl2"
              class="chapter"
              :hidden.attr="hiddenUnless('aim-wpl2')"
              @beforematch="find('aim-wpl2')"
            >
              <p v-if="partOf('aim-wpl2')" class="part">{{ partOf("aim-wpl2") }}</p>
              <h3 tabindex="-1">AIM reflectie</h3>
              <div class="prose opening flow">
                <p>
                  Tijdens Werkplekleren 2 heb ik gedurende een semester in team gewerkt aan een
                  project rond de Red Bull Gaming Hub. In deze periode lag de focus niet alleen op
                  het ontwikkelen van technische vaardigheden, maar ook op
                  <mark
                    >samenwerken, communiceren en het omgaan met verschillende
                    persoonlijkheden</mark
                  >
                  binnen een groep. Het was een leerrijke periode waarin ik zowel positieve
                  ervaringen als uitdagingen heb meegemaakt, die mij geholpen hebben om te groeien
                  op zowel persoonlijk als professioneel vlak.
                </p>
                <p>
                  Een bijzonder positief element van Werkplekleren 2 vond ik de samenwerking met
                  mijn groepsgenoten. Ondanks dat het onderwerp mij in het begin minder aansprak,
                  omdat ik mij niet echt verbonden voel met de gaming community,
                  <mark>werd ik positief verrast door hoe goed de samenwerking verliep</mark>. Ik
                  heb nieuwe mensen leren kennen met wie ik anders nooit in contact zou komen. We
                  hebben niet alleen goed samengewerkt, maar ook gelachen en een aangename sfeer
                  gecreëerd. Die combinatie van productief werken en een goede groepsdynamiek maakte
                  de ervaring voor mij echt waardevol.
                </p>
                <p>
                  Tegelijk waren er ook minder aangename aspecten. Ik heb een zware periode
                  doorgemaakt, wat het soms moeilijk maakte om alles te combineren. De strakke
                  deadlines in combinatie met andere vakken zorgden voor extra druk. Daarnaast waren
                  er momenten waarop sommige groepsleden minder betrokken waren of hun taken niet
                  opnamen, wat leidde tot frustraties en een onevenwichtige werkverdeling. Dit waren
                  moeilijkheden die ik niet volledig had verwacht en waar ik soms tegenaan ben
                  gebotst tijdens het project.
                </p>
                <p>
                  Wat ik vooral heb meegenomen uit deze ervaring, is het inzicht dat iedereen met
                  een andere motivatie en werkstijl aan de opleiding deelneemt. Dit heeft mij doen
                  beseffen hoe belangrijk het is om
                  <mark>duidelijke afspraken te maken en realistisch te plannen</mark>. Ik heb
                  geleerd dat het niet altijd efficiënt is om zelf alles snel te willen doen, maar
                  dat samenwerken en taken verdelen op maat van ieders tempo en capaciteiten betere
                  resultaten oplevert. In de toekomst wil ik hier bewuster mee omgaan en meer
                  aandacht besteden aan communicatie en planning binnen een team.
                </p>
                <p>
                  Een persoonlijk succes kan ik moeilijk individueel benoemen, omdat we als groep
                  sterk hebben samengewerkt en onze resultaten samen hebben bereikt. Toch ben ik
                  trots op hoe we als team, ondanks onze verschillende karakters en interesses, goed
                  hebben kunnen samenwerken. Wat mij ook het meest is bijgebleven, is
                  <mark>hoe sterk onze groepsdynamiek was</mark> en hoe we elkaar konden
                  ondersteunen, zeker in moeilijkere momenten. Dat heeft indruk op mij gemaakt en is
                  iets wat ik zeker meeneem naar toekomstige projecten.
                </p>
                <div class="aside-buttons single">
                  <TheButton
                    text="Download eindreflectie"
                    color="#2b4334"
                    path="/downloads/Opdracht-eindreflectie%20WPL2_Chidiac_Nour.pdf"
                    download="Opdracht-eindreflectie WPL2_Chidiac_Nour.pdf"
                  />
                </div>
              </div>
            </section>
            <section
              id="meenemen-wpl2"
              class="chapter"
              :hidden.attr="hiddenUnless('meenemen-wpl2')"
              @beforematch="find('meenemen-wpl2')"
            >
              <p v-if="partOf('meenemen-wpl2')" class="part">{{ partOf("meenemen-wpl2") }}</p>
              <h3 tabindex="-1">Wat ik meeneem naar volgend jaar</h3>
              <div class="columns">
                <div class="prose">
                  <p>
                    Tijdens Werkplekleren 2 heb ik gemerkt
                    <mark>dat verantwoordelijkheid één van mijn sterkste kernkwaliteiten is</mark>.
                    Ik neem mijn taken serieus en zorg ervoor dat wat mij wordt toevertrouwd ook
                    effectief wordt afgewerkt. Binnen het project heb ik deze kwaliteit kunnen
                    inzetten door actief bij te dragen aan het groepswerk en mee te zorgen voor de
                    vooruitgang van het project. Ik probeer betrouwbaar te zijn voor mijn
                    teamgenoten en mijn afspraken na te komen. Een talent dat ik in de toekomst nog
                    meer zou kunnen inzetten, is het opnemen van een meer sturende rol binnen het
                    team, bijvoorbeeld door mee te helpen bij het structureren van het werk of het
                    bewaken van deadlines.
                  </p>
                  <p>
                    Tegelijk merk ik dat mijn valkuil hier duidelijk aanwezig is:
                    <mark>ik neem vaak te veel hooi op mijn vork</mark>. Dit komt deels doordat ik
                    dingen graag goed wil doen en niet afhankelijk wil zijn van anderen. Hierdoor
                    heb ik soms de neiging om extra taken op mij te nemen, wat op termijn voor
                    stress kan zorgen.
                  </p>
                  <p>
                    Mijn uitdaging ligt erin om
                    <mark>beter aan te geven wanneer het mij te veel wordt</mark> en om niet
                    automatisch alles zelf te willen oplossen. Concreet wil ik hieraan werken door
                    bewuster mijn grenzen te bewaken en sneller te communiceren met mijn team
                    wanneer iets niet haalbaar is. Hulp van lectoren of coaches kan hierin bestaan
                    uit het geven van feedback op mijn taakverdeling en mij aanmoedigen om taken los
                    te laten. Tijdens de volgende periode van werkplekleren wil ik mij verder
                    ontwikkelen in teamwork en communicatie, zodat ik verantwoordelijkheid blijf
                    opnemen zonder mezelf te overbelasten.
                  </p>
                </div>
                <div class="prose">
                  <p>
                    Daarnaast heb ik
                    <mark>ook mijn leerbereidheid sterk kunnen inzetten</mark> tijdens Werkplekleren
                    2. Ik sta open om nieuwe dingen te leren en probeer mezelf voortdurend uit te
                    dagen om beter te worden. Tijdens het project heb ik actief geprobeerd om mijn
                    kennis uit te breiden en nieuwe vaardigheden op te doen. In de toekomst wil ik
                    deze kwaliteit nog verder benutten door gerichter te leren en bewuster stil te
                    staan bij wat ik al beheers.
                  </p>
                  <p>
                    Mijn valkuil hierbij is dat ik soms te ver wil gaan en
                    <mark>dingen onnodig complex maak voor mezelf</mark>. Ik heb de neiging om snel
                    vooruit te willen en mezelf meteen in moeilijkere materie te storten, terwijl de
                    basis nog niet volledig onder de knie is. Dit kan ervoor zorgen dat ik overzicht
                    verlies of gefrustreerd raak.
                  </p>
                  <p>
                    Mijn uitdaging is om
                    <mark>een beter evenwicht te vinden tussen uitdaging en beheersing</mark>.
                    Concreet wil ik dit aanpakken door eerst voldoende tijd te nemen om de basis te
                    begrijpen en pas daarna verder te bouwen. Ik kan hierbij hulp vragen aan
                    lectoren of coaches door gerichte feedback te vragen over mijn leerproces en
                    door samen te bekijken waar mijn prioriteiten best liggen. Wat ik in de volgende
                    periode van werkplekleren nog wil bijleren, is hoe ik efficiënter kan leren en
                    mijn leerproces beter kan structureren, zodat ik mezelf blijf uitdagen zonder
                    mezelf te overvragen.
                  </p>
                </div>
              </div>
            </section>
            <section
              id="x-factor-wpl2"
              class="chapter"
              :hidden.attr="hiddenUnless('x-factor-wpl2')"
              @beforematch="find('x-factor-wpl2')"
            >
              <p v-if="partOf('x-factor-wpl2')" class="part">{{ partOf("x-factor-wpl2") }}</p>
              <h3 tabindex="-1">X-factor-reflectie</h3>
              <p class="prose intro">
                Tijdens Werkplekleren en mijn andere opleidingsonderdelen heb ik op verschillende
                manieren aan deze onderdelen gewerkt.
              </p>
              <SwatchFan :items="xFactorWpl2" />
            </section>
            <section
              id="portfolio-wpl1"
              class="chapter"
              :hidden.attr="hiddenUnless('portfolio-wpl1')"
              @beforematch="find('portfolio-wpl1')"
            >
              <p v-if="partOf('portfolio-wpl1')" class="part">{{ partOf("portfolio-wpl1") }}</p>
              <h3 tabindex="-1">Portfolio website</h3>
              <div class="stacked">
                <EditorWindow :tree="portfolioTree" />
                <div class="columns">
                  <div class="prose">
                    <h4>Opdracht in één zin</h4>
                    <p>
                      Bouw een volledig functioneel, responsive portfolio met alleen HTML, CSS en
                      plain JavaScript – en wees vooral creatief.
                    </p>
                    <h4>Mijn aanpak & keuzes</h4>
                    <p>
                      portfolio = <mark>open VS Code-venster</mark> (sidebar, tabs, statusbar,
                      syntax highlighting)
                    </p>
                    <p>Ik wil niet alleen ontwerpen – ik wil laten zien dat ik kan bouwen.</p>
                  </div>
                  <div class="prose">
                    <h4>Geleerd & trots op</h4>
                    <ul class="strokes">
                      <li>pure HTML, CSS & JS</li>
                      <li>responsive zonder frameworks</li>
                      <li>VS Code look & feel namaken</li>
                      <li>clean commits & README</li>
                    </ul>
                    <div class="aside-buttons">
                      <TheButton
                        text="Download WPL 1 opdrachten"
                        color="#4e765d"
                        path="/downloads/WPL1-WPL2_opdrachten.zip"
                        download="WPL1-WPL2_opdrachten.zip"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section
              id="dashboard-cv"
              class="chapter"
              :hidden.attr="hiddenUnless('dashboard-cv')"
              @beforematch="find('dashboard-cv')"
            >
              <p v-if="partOf('dashboard-cv')" class="part">{{ partOf("dashboard-cv") }}</p>
              <h3 tabindex="-1">Dashboard CV</h3>
              <TabPanels :items="dashboardIteraties" label="Iteraties" v-slot="{ item }"
                ><div class="iteration">
                  <div class="prose">
                    <template v-for="block in item.blocks" :key="block.title ?? block"
                      ><p v-if="typeof block === 'string'">{{ block }}</p>
                      <template v-else
                        ><h4>{{ block.title }}</h4>
                        <ul class="strokes">
                          <li v-for="text in block.items" :key="text">{{ text }}</li>
                        </ul></template
                      ></template
                    >
                  </div>
                  <div class="iteration-images">
                    <ZoomImage
                      v-for="image in item.images"
                      :key="image.src"
                      :src="image.src"
                      :alt="image.alt"
                    />
                  </div></div
              ></TabPanels>
            </section>
            <section
              id="situering-wpl1"
              class="chapter"
              :hidden.attr="hiddenUnless('situering-wpl1')"
              @beforematch="find('situering-wpl1')"
            >
              <p v-if="partOf('situering-wpl1')" class="part">{{ partOf("situering-wpl1") }}</p>
              <h3 tabindex="-1">Situering binnen Profiel DVO</h3>
              <p class="prose intro">Overzicht van de 12 leerdoelen</p>
              <SwatchFan :items="rollenWpl1" />
            </section>
            <section
              id="aim-wpl1"
              class="chapter"
              :hidden.attr="hiddenUnless('aim-wpl1')"
              @beforematch="find('aim-wpl1')"
            >
              <p v-if="partOf('aim-wpl1')" class="part">{{ partOf("aim-wpl1") }}</p>
              <h3 tabindex="-1">AIM-reflectie op de voorbije periode</h3>
              <div class="prose opening">
                <p>
                  Werkplekleren 1 was een periode waarin ik veel heb bijgeleerd, maar waarin ik ook
                  <mark>mezelf beter heb leren kennen</mark> als student digitale vormgeving. Het
                  was niet altijd gemakkelijk, maar het gaf mij wel een duidelijker beeld van wat de
                  opleiding inhoudt en wat er van mij verwacht wordt.
                </p>
                <p>
                  Wat ik vooral positief vond, was
                  <mark>het werken aan concrete en realistische projecten</mark>. Het opbouwen van
                  mijn publieke website gaf mij veel motivatie, omdat ik daar mijn eigen vooruitgang
                  duidelijk kon zien. De feedbackmomenten hielpen mij om gerichter te werken en mijn
                  ontwerpen stap voor stap te verbeteren.
                </p>
                <p>
                  Tegelijk waren er ook momenten die ik moeilijk vond. Vooral de technische
                  onderdelen zorgden soms voor frustratie, zeker wanneer iets niet werkte en ik niet
                  meteen wist wat er fout ging. Ook het combineren van verschillende opdrachten en
                  deadlines zorgde af en toe voor stress en twijfel.
                </p>
                <p>
                  Door deze ervaringen heb ik belangrijke inzichten gekregen. Ik heb geleerd
                  <mark>dat fouten maken erbij hoort</mark> en dat ik niet alles meteen perfect moet
                  kunnen. Door sneller hulp te vragen en feedback te gebruiken, geraakte ik meestal
                  verder. Ik probeer nu meer stap voor stap te werken en mezelf minder te
                  vergelijken met anderen.
                </p>
                <h4>Persoonlijk succes</h4>
                <p>
                  Een persoonlijk succes voor mij is dat ik
                  <mark>gegroeid ben in zelfvertrouwen</mark>. In het begin vond ik het moeilijk om
                  mijn werk te tonen of mijn keuzes uit te leggen. Nu durf ik dit meer en ben ik
                  trots op de projecten die ik heb uitgewerkt en gedeeld op mijn website, ook al zie
                  ik zelf nog ruimte om verder te groeien.
                </p>
                <div class="aside-buttons single">
                  <TheButton
                    text="Download eindreflectie"
                    color="#2b4334"
                    path="/downloads/Eindreflectie-WPL1_Chidiac_Nour.pdf"
                    download="Eindreflectie-WPL1_Chidiac_Nour.pdf"
                  />
                </div>
              </div>
            </section>
            <section
              id="vooruitblik-wpl1"
              class="chapter"
              :hidden.attr="hiddenUnless('vooruitblik-wpl1')"
              @beforematch="find('vooruitblik-wpl1')"
            >
              <p v-if="partOf('vooruitblik-wpl1')" class="part">{{ partOf("vooruitblik-wpl1") }}</p>
              <h3 tabindex="-1">Vooruitblik: Wat neem ik mee naar WPL2?</h3>
              <div class="stacked">
                <div class="columns quadrants">
                  <div v-for="item in kwadrantenWpl1" :key="item.title">
                    <h4>{{ item.title }}</h4>
                    <dl class="quadrant">
                      <div v-for="(text, name) in item.cells" :key="name">
                        <dt>{{ name }}</dt>
                        <dd>{{ text }}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div class="prose flow">
                  <p>
                    Tijdens WPL1 heb ik vooral mijn
                    <mark>creativiteit en doorzettingsvermogen</mark> kunnen inzetten. Wanneer iets
                    niet meteen lukte, probeerde ik toch verder te zoeken naar oplossingen. Creatief
                    nadenken hielp mij om ontwerpen uit te werken en ideeën te visualiseren, ook al
                    twijfelde ik soms aan mijn eigen keuzes.
                  </p>
                  <p>
                    Mijn grootste valkuilen liggen bij <mark>planning en zelfvertrouwen</mark>. Ik
                    merkte dat ik soms te lang blijf twijfelen, waardoor ik minder efficiënt werk.
                    Dit zorgde er af en toe voor dat ik stress ervaarde wanneer deadlines dichterbij
                    kwamen.
                  </p>
                  <p>
                    Voor WPL2 wil ik hier bewuster aan werken door mijn taken beter te plannen en
                    <mark>sneller beslissingen te durven nemen</mark>. Daarnaast wil ik vaker
                    feedback vragen, zodat ik meer vertrouwen krijg in mijn eigen werk. Ook wil ik
                    mij verder ontwikkelen op technisch vlak (front-end) om zelfstandiger te worden
                    in toekomstige projecten.
                  </p>
                </div>
              </div>
            </section>
            <section
              id="x-factor-wpl1"
              class="chapter"
              :hidden.attr="hiddenUnless('x-factor-wpl1')"
              @beforematch="find('x-factor-wpl1')"
            >
              <p v-if="partOf('x-factor-wpl1')" class="part">{{ partOf("x-factor-wpl1") }}</p>
              <h3 tabindex="-1">Reflectie over de X-factor</h3>
              <dl class="quadrant wide">
                <div v-for="(text, name) in xFactorWpl1" :key="name">
                  <dt>{{ name }}</dt>
                  <dd>{{ text }}</dd>
                </div>
              </dl>
            </section>
          </div>

          <div class="next-row">
            <RouterLink v-if="next" class="next" :to="{ hash: `#${next.id}` }">
              {{ next.title }}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </main>
  <footer>
    <TheFooter />
  </footer>
</template>

<style scoped>
main {
  /* Rand van een droge kwast, gebruikt als masker en als markering. */
  --brush: url("@/assets/wpl/brush.svg");
  --brush-light: url("@/assets/wpl/brush-light.svg");
  /* Kaft van de map: zachter dan het zwart van header en footer. */
  --folder: #2b4334;

  width: 100%;
  max-width: 1360px;
  margin: 60px auto 90px;
  padding: 0 40px;
  box-sizing: border-box;
}

/* De map: tabbladen bovenaan, zwarte kaft, wit blad. */
.folder-tabs {
  display: flex;
  align-items: flex-end;
  /* Vast, zodat de pagina niet meebeweegt met de animatie van de tabbladen. */
  height: 81px;
  gap: 6px;
}

.folder-tab {
  padding: 14px 32px 10px;
  color: var(--white);
  font-family: var(--title-font);
  font-size: 32px;
  line-height: 110%;
  text-decoration: none;
  text-transform: uppercase;
  background-color: var(--accent-color);
  border-radius: 20px 0 0 0;
  transition: padding 0.25s ease;
}

.folder-tab:not(.open):hover {
  padding-bottom: 18px;
}

.folder-tab.open {
  padding: 18px 40px 14px;
  font-size: 44px;
  background-color: var(--folder);
}

.cover {
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr);
  gap: 32px;
  padding: 36px 44px 48px 36px;
  background-color: var(--folder);
  border-radius: 0 0 30px 0;
  /* Houdt de tabbladen in beeld. */
  scroll-margin-top: 90px;
}

.contents {
  position: sticky;
  top: 36px;
  align-self: start;
}

.contents ul {
  display: flex;
  flex-direction: column;
  gap: 6px;
  list-style: none;
}

.contents a,
.contents-part {
  display: block;
  padding: 10px 14px;
  color: var(--white);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 18px;
  line-height: 115%;
  text-decoration: none;
  hyphens: manual;
  overflow-wrap: break-word;
}

.nested a {
  padding-left: 30px;
  font-weight: 400;
}

.nested + li:not(.nested),
li + .contents-part {
  margin-top: 10px;
}

.contents a {
  position: relative;
}

.contents a span {
  position: relative;
}

.contents a::before {
  content: "";
  position: absolute;
  inset: 0 -6px 0 0;
  background-color: #cfdfd4;
  mask: var(--brush) center / 100% 100% no-repeat;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.nested a::before {
  left: 16px;
}

.contents a[aria-current] {
  color: var(--secondary-color);
}

.contents a[aria-current]::before {
  transform: scaleX(1);
}

.contents a:not([aria-current]):hover {
  color: #cfdfd4;
}

/* Losse bladen onder het open blad, zoals bij het visitekaartje. */
.sheet {
  position: relative;
  isolation: isolate;
  scroll-margin-top: 12px;
}

.sheet::before,
.sheet::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: var(--border-radius-large);
}

.sheet::before {
  background-color: var(--accent-color);
  transform: translate(12px, 14px);
}

.sheet::after {
  background-color: #a9c0b0;
  transform: translate(6px, 7px);
}

.page {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 600px;
  padding: 48px 48px 32px;
  background-color: var(--white);
  border-radius: var(--border-radius-large);
  box-sizing: border-box;
}

.chapters {
  display: grid;
  flex: 1;
}

.chapter {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.chapter > :last-child {
  flex: 1;
}

/* Alle bladen delen één rastercel: een verborgen blad mag geen klikken opvangen. */
.chapter[hidden] {
  align-self: start;
  pointer-events: none;
}

/* Naast de inhoudstafel liggen alle bladen onzichtbaar op elkaar: zo is de map
   altijd even groot als het langste blad en verspringt de footer niet. */
@media (min-width: 1240px) {
  .chapter[hidden] {
    content-visibility: visible;
    visibility: hidden;
  }
}

.chapter:not([hidden]) {
  animation: page-in 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes page-in {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
}

.part {
  margin-bottom: 6px;
  color: #595959;
  font-family: var(--subtitle-font);
  font-size: 20px;
  line-height: 110%;
}

h3 {
  margin-bottom: 32px;
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 40px;
  line-height: 105%;
  text-wrap: balance;
}

h3:focus {
  outline: none;
}

.prose {
  max-width: 680px;
  font-family: var(--body-font);
  font-size: 16px;
  line-height: 165%;
}

.prose p + p {
  margin-top: 18px;
}

.intro {
  margin-bottom: 28px;
}

.opening > p:first-child::first-letter {
  float: left;
  margin: 6px 6px 0 0;
  color: var(--accent-color);
  font-family: var(--title-font);
  font-size: 88px;
  line-height: 70px;
}

.prose mark {
  padding: 2px 5px;
  margin: 0 -5px;
  color: inherit;
  background: var(--brush-light) center / 100% 100% no-repeat;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

/* Kernkwadrant als vier verfvlakken. */
.quadrant-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.quadrant {
  display: grid;
  grid-template: 1fr 1fr / 1fr 1fr;
  overflow: hidden;
  font-family: var(--body-font);
  font-size: 15px;
  line-height: 140%;
  border-radius: var(--border-radius-large);
}

.quadrant div {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  min-width: 0;
  padding: 22px 20px;
  background-color: #d5e1d8;
}

.quadrant div:nth-child(1) {
  color: var(--white);
  background-color: var(--accent-color);
}

.quadrant div:nth-child(2) {
  color: var(--white);
  background-color: var(--folder);
}

.quadrant div:nth-child(4) {
  background-color: #a9c0b0;
}

.quadrant dt {
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 19px;
  line-height: 115%;
}

.talk {
  display: grid;
  align-content: start;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  font-family: var(--body-font);
  font-size: 16px;
  line-height: 160%;
}

.talk h4 {
  margin-bottom: 14px;
  color: var(--accent-strong);
  font-family: var(--subtitle-font);
  font-size: 20px;
  line-height: 110%;
}

.talk ul,
.strokes {
  display: flex;
  flex-direction: column;
  gap: 12px;
  list-style: none;
}

.talk li,
.strokes li {
  position: relative;
  padding-left: 30px;
  line-height: 145%;
}

.talk li::before,
.strokes li::before {
  content: "";
  position: absolute;
  top: 7px;
  left: 0;
  width: 18px;
  height: 9px;
  background-color: var(--accent-color);
  mask: var(--brush) center / 100% 100% no-repeat;
}

.growth {
  align-self: start;
  padding: 28px;
  background-color: #e6eee8;
  border-radius: var(--border-radius-large);
}

.prose h4,
.quadrants h4 {
  margin: 24px 0 12px;
  color: var(--accent-strong);
  font-family: var(--subtitle-font);
  font-size: 20px;
  line-height: 110%;
}

.prose h4:first-child,
.quadrants h4 {
  margin-top: 0;
}

.strokes + p {
  margin-top: 18px;
}

/* Onderdelen onder elkaar, zonder uit te rekken tot de hoogte van het blad. */
.stacked {
  display: flex;
  flex-direction: column;
  gap: 36px;
}

.quadrants .quadrant {
  min-height: 300px;
  font-size: 16px;
}

.quadrant.wide {
  font-size: 17px;
  line-height: 160%;
}

.quadrant.wide div {
  justify-content: flex-start;
  padding: 36px;
}

.quadrant.wide dt {
  font-size: 26px;
}

.iteration {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-content: start;
  gap: 40px;
}

.iteration-images {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.to-log {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-self: start;
  gap: 10px;
  color: var(--accent-strong);
  font-weight: 700;
  text-underline-offset: 5px;
}

.to-log svg {
  flex-shrink: 0;
  width: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.to-log:hover {
  color: var(--secondary-color);
}

.flow {
  max-width: none;
  columns: 2;
  column-gap: 44px;
}

.aside-buttons {
  display: flex;
  gap: 12px;
  margin-top: 28px;
  break-inside: avoid;
}

.aside-buttons button {
  flex: 1;
  width: auto;
}

.aside-buttons.single button {
  flex: none;
  width: 210px;
}

.shots {
  display: grid;
  align-content: start;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 40px;
  list-style: none;
}

.shots img {
  display: block;
  width: 100%;
  height: auto;
}

.columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.next-row {
  display: flex;
  justify-content: flex-end;
  min-height: 62px;
  padding-top: 32px;
}

.next {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--accent-strong);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 20px;
  line-height: 110%;
  text-decoration: none;
}

.next svg {
  flex-shrink: 0;
  width: 26px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.25s ease;
}

.next:hover svg {
  transform: translateX(6px);
}

@container (max-width: 640px) {
  h3 {
    margin-bottom: 24px;
    font-size: clamp(22px, 8.4cqw, 28px);
  }

  .part {
    font-size: 17px;
  }

  .quadrant-row,
  .iteration,
  .talk,
  .columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .columns {
    gap: 18px;
  }

  .quadrant.wide {
    grid-template: none / minmax(0, 1fr);
    font-size: 16px;
  }

  .quadrant div,
  .quadrant.wide div {
    padding: 18px 14px;
  }

  .quadrant dt {
    font-size: 17px;
  }

  .growth {
    padding: 22px 20px;
  }

  .flow {
    columns: 1;
  }

  .aside-buttons {
    flex-direction: column;
  }

  .aside-buttons button {
    flex: none;
    height: 50px;
  }

  .shots {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 28px;
  }

  .next {
    font-size: 18px;
  }
}

@media (max-width: 1239px) {
  main {
    margin: 40px auto 60px;
    padding: 0 32px;
  }

  .cover {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding: 24px 36px 40px 24px;
  }

  .contents {
    position: static;
  }

  .contents ul {
    gap: 2px;
  }

  /* Minstens een schermhoogte, zodat de footer niet in beeld springt. */
  .page {
    min-height: calc(100svh - 24px);
  }
}

@media (max-width: 640px) {
  main {
    margin-top: 28px;
    padding: 0 12px;
  }

  .folder-tabs {
    height: 53px;
    gap: 4px;
  }

  .folder-tab,
  .folder-tab:not(.open):hover {
    padding: 10px 14px 8px;
    font-size: 22px;
  }

  .folder-tab.open {
    padding: 12px 18px 10px;
    font-size: 28px;
  }

  .cover {
    gap: 20px;
    padding: 16px 18px 28px 8px;
  }

  .contents a,
  .contents-part {
    padding: 9px 12px;
    font-size: 16px;
  }

  .nested a {
    padding-left: 26px;
  }

  .page {
    padding: 32px 18px 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chapter:not([hidden]) {
    animation: none;
  }

  .contents a::before,
  .next svg,
  .folder-tab {
    transition: none;
  }
}
</style>
