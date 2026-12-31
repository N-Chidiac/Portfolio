<script setup>
import StageLogbook from "@/components/StageLogbook.vue";
import TheButton from "@/components/TheButton.vue";
import TheFooter from "@/components/TheFooter.vue";
import TheHeader from "@/components/TheHeader.vue";
import { ontwikkelgesprekken } from "@/assets/wpl/ontwikkelgesprekken";
import { stagelogboek } from "@/assets/wpl/stagelogboek";
</script>

<template>
  <header>
    <TheHeader>
      <template #title>WPL</template>
      <template #subtitle>WPL1, WPL2 & WPL3</template>
    </TheHeader>
  </header>
  <main>
    <section class="section-wrapper">
      <div class="title">
        <h2>WPL 3</h2>
      </div>
      <div class="reflection-text">
        <h2>Eindreflectie</h2>
        <h3>AIM-reflectie op voorbije periode</h3>
        <p>
          Sinds 18 november 2026 loop ik van woensdag tot vrijdag stage bij Alpine Digital in
          Hasselt, in het team dat websites bouwt met Craft CMS. De eerste weken leerde ik Craft
          kennen via CraftQuest en eigen oefenprojecten. Daarna kreeg ik mijn hoofdopdracht: de
          boilerplate waarmee het bedrijf nieuwe websites opstart, opnieuw opbouwen in Craft 6. Die
          versie zit nog in bèta en draait op Laravel in plaats van Yii.
        </p>
        <p>
          Wat ik vooral fijn vond, is dat ik iets nieuws kon leren en dat ik voor de verandering
          opnieuw in een echte werkomgeving zat. Ik kreeg veel vrijheid: ik maakte zelf mijn tickets
          aan in Linear en mocht kiezen hoe groot of klein ik ze maakte. Tegelijk hoorde ik echt bij
          het team, met elke dag een standup en geregeld een dev guild, waarin we bespreken hoe de
          interne werking beter kan. Ook de klantpagina die ik mocht samenstellen was een leuke
          afwisseling. Ik vulde de sections met teksten, foto’s en iconen en koos per blok een
          kleurcombinatie uit het vaste palet.
        </p>
        <p>
          Het moeilijkste vond ik dat ik zoveel nieuwe technologieën tegelijk moest leren, want elk
          onderdeel was op zich al pittig. Craft, Twig, DDEV, GitLab, Linear en de overstap van Yii
          naar Laravel kwamen in een paar weken samen. De bèta maakte het niet eenvoudiger. Veel
          plugins bestaan nog niet voor Craft 6, en de update naar bèta 4 gaf foutmeldingen,
          waardoor ik ze moest terugdraaien. Bij een fout was het dus niet altijd duidelijk of die
          aan mijn code lag of aan Craft zelf.
        </p>
        <p>
          Mijn belangrijkste inzicht kwam uit een ontwikkelingsgesprek waarin ik moest nadenken over
          waarom de boilerplate bestaat. Ze bespaart tijd bij elk nieuw project, waardoor de klant
          minder betaalt. Sindsdien zie ik ze niet meer als een puur technische opdracht. Ik leerde
          ook dat wachten soms een betere keuze is dan een omweg bouwen: voor veel ontbrekende
          plugins besloten we geen alternatief te zoeken. Wat nog niet werkt, krijgt een duidelijke
          TODO in de code. Die manier van werken neem ik mee naar het vervolg van mijn stage: eerst
          weten waarom ik iets bouw, en goed bijhouden wat nog open staat.
        </p>
        <p>
          Ik ben het meest trots dat ik de boilerplate from scratch heb kunnen opbouwen in een
          technologie die zelf nog niet af is, met relatief weinig hulp. Ik zette onder andere de
          projectstructuur, de templates, de meertaligheid en een account flow zonder de
          Commerce-plugin op. Ik maakte ook een setup-command dat nieuwe projecten klaarzet. Nog
          niet alles werkt, omdat we op bepaalde plugins wachten, maar er staat een basis waar ik of
          de collega’s meteen op verder kunnen bouwen wanneer er updates beschikbaar zijn.
        </p>
        <h3>Wat neem ik mee naar volgende WPL</h3>
        <div class="kwadrant-row">
          <table class="kernkwadrant">
            <caption>
              Kernkwadrant 1: zelfstandigheid
            </caption>
            <tbody>
              <tr>
                <td>
                  <strong>Kernkwaliteit: zelfstandigheid</strong>
                  <p>Ik pak een opdracht zelf vast en zoek eerst zelf naar een oplossing.</p>
                </td>
                <td>
                  <strong>Valkuil: te veel op mezelf werken</strong>
                  <p>Anderen weten niet altijd hoever ik sta of welke keuzes ik maak.</p>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Allergie: afhankelijkheid</strong>
                  <p>Bij elke stap wachten tot iemand anders zegt wat er moet gebeuren.</p>
                </td>
                <td>
                  <strong>Uitdaging: afstemmen</strong>
                  <p>Op vaste momenten laten zien wat ik doe en op tijd feedback vragen.</p>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="kwadrant-text">
            <p>
              Zelfstandigheid is de kwaliteit die ik tijdens deze stage het meest heb gebruikt. Ik
              leerde Craft via een online cursus en gaf zelf aan wanneer ik klaar was voor de
              volgende stap. Daarna bouwde ik de boilerplate grotendeels alleen op, met mijn eigen
              tickets en planning in Linear. Ik zou die zelfstandigheid nog meer kunnen inzetten om
              zelf taken voor te stellen, in plaats van alleen de taken uit te voeren die ik krijg.
            </p>
            <p>
              De keerzijde is dat mijn begeleiders niet altijd goed zicht hadden op mijn werk. Dat
              kwam ook terug in mijn laatste ontwikkelingsgesprek voor de vakantie. Als ik goed
              bezig ben, ga ik gewoon door naar het volgende ticket en sta ik er niet bij stil dat
              iemand anders wil weten wat er klaar is.
            </p>
            <p>
              Mijn uitdaging is dus om sneller af te stemmen. We spraken concreet af dat ik Robin of
              Tristan verwittig als een ticket of hoofdticket klaar is, en dat we dan kort samen
              syncen. Dat dit werkt, merkte ik dezelfde dag nog: Robin bekeek mijn setup-command,
              gaf feedback en ik kon die meteen verwerken. Inhoudelijk wil ik verder groeien in
              Laravel en een eigen plugin voor Craft 6 bouwen.
            </p>
          </div>
        </div>

        <div class="kwadrant-row">
          <table class="kernkwadrant">
            <caption>
              Kernkwadrant 2: leergierigheid
            </caption>
            <tbody>
              <tr>
                <td>
                  <strong>Kernkwaliteit: leergierigheid</strong>
                  <p>Ik leer graag nieuwe dingen en wil begrijpen waarom iets werkt.</p>
                </td>
                <td>
                  <strong>Valkuil: te veel tegelijk willen</strong>
                  <p>Ik neem zoveel nieuws op dat het overweldigend wordt.</p>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Allergie: onverschilligheid</strong>
                  <p>Blijven doen wat je al kent, zonder interesse in iets nieuws.</p>
                </td>
                <td>
                  <strong>Uitdaging: focus</strong>
                  <p>Kiezen wat nu belangrijk is en de rest bewust voor later houden.</p>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="kwadrant-text">
            <p>
              Iets nieuws kunnen leren was voor mij het fijnste aan deze stage. Mijn leergierigheid
              hielp mij om in enkele weken van een eerste kennismaking met Craft naar een eigen
              boilerplate in Craft 6 te gaan. Ik zette niet alleen bestanden over, maar zocht ook
              uit waarom iets in Laravel anders werkt dan in Yii. Die verschillen bundelde ik in een
              differences.md. Mijn creatieve kant, uit mijn opleiding schilderen en decoratie en uit
              de ontwerpvakken, kan ik op stage nog meer inzetten.
            </p>
            <p>
              Mijn valkuil is dat alles tegelijk op mij afkomt. Dat voelde ik deze periode
              duidelijk, omdat bijna elk onderdeel van de opdracht nieuw was. Daarnaast liepen ook
              de andere vakken door, met onder meer Laravel en D3. Dan is het moeilijk om te bepalen
              wat ik eerst grondig moet kennen en wat nog even kan wachten.
            </p>
            <p>
              Mijn uitdaging is om meer te focussen. Mijn werkplekcoaches kunnen mij helpen door aan
              te geven wat ik echt moet beheersen en wat ik gewoon mag opzoeken. Volgende periode
              wil ik ook meer ervaring opdoen met design en datavisualisatie.
            </p>
          </div>
        </div>

        <h3>Reflectie over X-factor</h3>
        <h4>(Em)passie</h4>
        <p>
          Mijn passie zit in het bouwen en in het bijleren. Op stage wilde ik niet alleen dat de
          boilerplate werkte, maar ook begrijpen waarom ze zo is opgebouwd. Empathie kwam terug in
          toegankelijkheid. Ik loste een bug op waardoor mensen met een schermlezer de verkeerde
          taal hoorden, en zorgde dat de toegankelijkheidsteksten in elke taal klopten. Bij UX
          Design 2 vertrokken we voor de case Ay Ho Silver, een AR-app bij een piratenbordspel, ook
          vanuit de gebruiker: we stelden onderzoeksvragen op en werkten met een prototype, een
          testplan en gebruikerstests.
        </p>

        <h4>Ondernemend en innovatief</h4>
        <p>
          Ik werkte met een versie van Craft die nog in bèta zit, dus voor veel problemen bestond
          nog geen kant-en-klare oplossing. Zo bouwde ik een account flow zonder de Commerce-plugin,
          omdat die nog niet beschikbaar is voor Craft 6. Ik maakte ook een setup-command dat nieuwe
          projecten klaarzet, zodat het team bij de start van een project tijd wint.
        </p>
        <h4>(Internationaal) samen(net)werken</h4>
        <p>
          Bij Alpine Digital werkte ik elke stagedag samen met het team via de daily standup, en
          dacht ik in de dev guild mee over betere interne processen. Ik hield mijn tickets in
          Linear bij, zodat iemand anders mijn werk zou kunnen overnemen indien nodig. Op school
          werkte ik voor UX Design 2 samen in groep, en in groep aan het projectplan voor de case
          SAMapp. Internationaal samenwerken deed ik dit semester niet rechtstreeks. Ik werkte wel
          aan een meertalige boilerplate, met een Franse en een Engelse site naast de standaardtaal.
        </p>
        <h4>Multi- en disciplinariteit</h4>
        <p>
          Binnen mijn eigen vakgebied, webontwikkeling, werkte ik aan zowel de frontend als de
          backend van de boilerplate. Ik zette bijvoorbeeld de templates en de zoekfunctie over en
          herschreef controllers van Yii naar Laravel. Daarnaast kwam ik in contact met andere
          disciplines. Met een van mijn begeleiders overliep ik de designprocessen en bestaande
          designs, en wisselden we ideeën uit. Voor een klantpagina werkte ik dan weer met content:
          ik vulde de sections met teksten, foto’s en iconen en zorgde voor variatie binnen het
          vaste kleurenpalet. Zo zag ik hoe design, development en content samenkomen in één
          website. Ook mijn vakken sluiten daarbij aan. Bij Web Expert 1 bouw ik een
          receptenplatform in Laravel, waar ook Craft 6 op draait. Bij Motion Design werk ik met
          Blender en After Effects, en bij Data Visualisation met D3.
        </p>
        <h4>Duurzaam</h4>
        <p>
          Duurzaam werken betekent voor mij dat iets ook later nog bruikbaar is. De nieuwe
          boilerplate is bedoeld om bij veel projecten opnieuw gebruikt te worden, in plaats van
          telkens van nul te beginnen. Daarom besteedde ik ook tijd aan documentatie, zoals het
          bestand met de verschillen tussen Craft 5 en Craft 6. Voor de vakantie rondde ik alles
          netjes af, zodat ik in januari geen half afgewerkte code moet oppakken.
        </p>

        <h2>Stagelogboek</h2>
        <StageLogbook :days="stagelogboek" />

        <h2>Overzicht ontwikkelingsgesprekken</h2>
        <article v-for="gesprek in ontwikkelgesprekken" :key="gesprek.title" class="gesprek">
          <h3>{{ gesprek.title }}</h3>
          <p v-if="gesprek.note">{{ gesprek.note }}</p>
          <div v-else class="gesprek-columns">
            <div class="topics">
              <h4>Besproken topics</h4>
              <ul>
                <li v-for="topic in gesprek.topics" :key="topic">{{ topic }}</li>
              </ul>
            </div>
            <div class="growth">
              <h4>Persoonlijke groei</h4>
              <p>{{ gesprek.growth }}</p>
            </div>
          </div>
        </article>

        <h2>Beoordelingsdocumenten driehoeksgesprekken</h2>
        <div class="documents">
          <TheButton
            text="Planningsgesprek"
            color="#000"
            path="/downloads/Beoordeling-Planningsgesprek.pdf"
            download="Beoordeling-Planningsgesprek.pdf"
          />
          <TheButton
            text="Functioneringsgesprek"
            color="#4e765d"
            path="/downloads/Beoordeling-Functioneringsgesprek.pdf"
            download="Beoordeling-Functioneringsgesprek.pdf"
          />
          <!-- Zet de pdf in public/downloads/ en haal "disabled" en "(volgt nog)" weg. -->
          <TheButton
            text="Evaluatiegesprek (volgt nog)"
            color="#000"
            path="/downloads/Beoordeling-Evaluatiegesprek.pdf"
            download="Beoordeling-Evaluatiegesprek.pdf"
            disabled
          />
        </div>

        <h2>Intervisieopdrachten</h2>
        <div class="documents">
          <TheButton
            text="Probleemsituaties"
            color="#000"
            path="/downloads/Opdracht_probleemsituaties_Chidiac_Nour.pdf"
            download="Opdracht_probleemsituaties_Chidiac_Nour.pdf"
          />
          <TheButton
            text="Pitch"
            color="#4e765d"
            path="/downloads/Pitch-Chidiac_Nour.pdf"
            download="Pitch-Chidiac_Nour.pdf"
          />
          <TheButton
            text="Kernkwaliteiten & POP"
            color="#000"
            path="/downloads/Reflectieopdracht_kernkwaliteiten_POP_Chidiac_Nour.pdf"
            download="Reflectieopdracht_kernkwaliteiten_POP_Chidiac_Nour.pdf"
          />
        </div>
      </div>
    </section>

    <div class="section-wrapper">
      <div class="title">
        <h2>WPL 2 Case</h2>
      </div>
      <div class="case">
        <div class="img-left">
          <img src="../assets/wpl/rbgh-small.png" alt="image of gaming console" />
        </div>
        <div class="text">
          <h2>Casebeschrijving</h2>
          <p>
            Voor de WPL2-case werkte ik mee aan de ontwikkeling van de Red Bull Gaming Hub website,
            een platform gericht op de gaming community rond Red Bull. Het doel van deze case was om
            een moderne, interactieve website te creëren waar teams, spelers en content
            overzichtelijk gepresenteerd worden.
          </p>
          <p>
            De website is opgebouwd met een sterke focus op gebruiksvriendelijkheid, visuele
            hiërarchie en performance. Er werd gewerkt aan verschillende onderdelen zoals
            teamoverzichten, dynamische contentweergave en interactieve elementen die de beleving
            van de gebruiker versterken. Daarnaast lag de nadruk op een consistente stijl die
            aansluit bij de branding van Red Bull Gaming.
          </p>
          <p>
            Tijdens de ontwikkeling werd er rekening gehouden met responsiviteit, zodat de website
            op verschillende schermgroottes optimaal functioneert. De structuur van de applicatie
            werd opgezet op een manier die schaalbaar is, zodat toekomstige uitbreidingen eenvoudig
            kunnen worden toegevoegd.
          </p>
          <p>
            Deze case gaf een realistische kijk op hoe een grotere webapplicatie in teamverband
            wordt opgebouwd, met aandacht voor design, development en samenwerking.
          </p>
        </div>
      </div>
    </div>
    <div class="case-imgs">
      <div class="row">
        <img src="../assets/wpl/rbgh1.png" alt="Image of red bull gaming hub homepage" />
        <img
          src="../assets/wpl/rbgh2.png"
          alt="Image of streams section on redbull gaming hub homepage"
        />
      </div>
      <div class="row">
        <img src="../assets/wpl/rbgh3.png" alt="imga of contactpage of red bull gaming hub" />
        <img
          src="../assets/wpl/rbgh4.png"
          alt="Image of healthy gaming ttips page on red bull gaming hub website"
        />
      </div>
      <div class="row">
        <img
          src="../assets/wpl/rbgh5.png"
          alt="Image of contactpage of red bull gaming hub wesbite"
        />
        <img
          src="../assets/wpl/rbgh6.png"
          alt="Image of events section on teampage on redbull gemaing hub website."
        />
      </div>
    </div>

    <div class="learnings">
      <div class="text">
        <h2>Mijn aandeel en learnings</h2>
        <p>
          Binnen dit project was ik verantwoordelijk voor de frontendontwikkeling en het uitwerken
          van verschillende onderdelen van de gebruikersinterface. Ik werkte aan het bouwen van
          pagina's en componenten, waarbij ik instond voor de structuur, styling en interactieve
          elementen. Daarnaast vertaalde ik het design naar werkende code, met aandacht voor
          herbruikbare componenten en een consistente UI.
        </p>
        <p>
          Ik hielp ook mee met het oplossen van bugs en het optimaliseren van bestaande onderdelen
          om de gebruikerservaring vlot en stabiel te houden. Doorheen het project stemde ik
          regelmatig af met het team om ervoor te zorgen dat de implementatie overeenkwam met het
          design en de verwachtingen.
        </p>
        <p>
          Uit deze case heb ik vooral geleerd hoe belangrijk duidelijke communicatie en structuur
          zijn binnen een teamproject. Technisch heb ik mijn kennis van frontend development verder
          verdiept, vooral in component-based werken, responsive design en het bouwen van schaalbare
          interfaces. Ook ben ik bewuster gaan nadenken over codekwaliteit, herbruikbaarheid en het
          ontwikkelen binnen een professionele workflow.
        </p>
      </div>
      <div class="img-right">
        <img src="../assets/wpl/learnings.png" alt="image of school books" />
      </div>
    </div>

    <div class="section-wrapper">
      <div class="title">
        <h2>WPL 1 & WPL 2</h2>
      </div>
      <div class="reflection">
        <div class="img-left">
          <img src="../assets/wpl/reflectie.png" alt="image of mirror reflecting" />
          <div class="btns">
            <TheButton
              text="Download eindreflectie"
              color="#000"
              path="/downloads/Opdracht-eindreflectie%20WPL2_Chidiac_Nour.pdf"
              download="Opdracht-eindreflectie WPL2_Chidiac_Nour.pdf"
            />
            <TheButton
              text="Download WPL 1 opdrachten"
              color="#4e765d"
              path="/downloads/WPL1-WPL2_opdrachten.zip"
              download="WPL1-WPL2_opdrachten.zip"
            />
          </div>
        </div>
        <div class="text">
          <h2>AIM reflectie</h2>
          <p>
            Tijdens Werkplekleren 2 heb ik gedurende een semester in team gewerkt aan een project
            rond de Red Bull Gaming Hub. In deze periode lag de focus niet alleen op het ontwikkelen
            van technische vaardigheden, maar ook op samenwerken, communiceren en het omgaan met
            verschillende persoonlijkheden binnen een groep. Het was een leerrijke periode waarin ik
            zowel positieve ervaringen als uitdagingen heb meegemaakt, die mij geholpen hebben om te
            groeien op zowel persoonlijk als professioneel vlak.
          </p>
          <p>
            Een bijzonder positief element van Werkplekleren 2 vond ik de samenwerking met mijn
            groepsgenoten. Ondanks dat het onderwerp mij in het begin minder aansprak, omdat ik mij
            niet echt verbonden voel met de gaming community, werd ik positief verrast door hoe goed
            de samenwerking verliep. Ik heb nieuwe mensen leren kennen met wie ik anders nooit in
            contact zou komen. We hebben niet alleen goed samengewerkt, maar ook gelachen en een
            aangename sfeer gecreëerd. Die combinatie van productief werken en een goede
            groepsdynamiek maakte de ervaring voor mij echt waardevol.
          </p>
          <p>
            Tegelijk waren er ook minder aangename aspecten. Ik heb een zware periode doorgemaakt,
            wat het soms moeilijk maakte om alles te combineren. De strakke deadlines in combinatie
            met andere vakken zorgden voor extra druk. Daarnaast waren er momenten waarop sommige
            groepsleden minder betrokken waren of hun taken niet opnamen, wat leidde tot frustraties
            en een onevenwichtige werkverdeling. Dit waren moeilijkheden die ik niet volledig had
            verwacht en waar ik soms tegenaan ben gebotst tijdens het project.
          </p>
          <p>
            Wat ik vooral heb meegenomen uit deze ervaring, is het inzicht dat iedereen met een
            andere motivatie en werkstijl aan de opleiding deelneemt. Dit heeft mij doen beseffen
            hoe belangrijk het is om duidelijke afspraken te maken en realistisch te plannen. Ik heb
            geleerd dat het niet altijd efficiënt is om zelf alles snel te willen doen, maar dat
            samenwerken en taken verdelen op maat van ieders tempo en capaciteiten betere resultaten
            oplevert. In de toekomst wil ik hier bewuster mee omgaan en meer aandacht besteden aan
            communicatie en planning binnen een team.
          </p>
          <p>
            Een persoonlijk succes kan ik moeilijk individueel benoemen, omdat we als groep sterk
            hebben samengewerkt en onze resultaten samen hebben bereikt. Toch ben ik trots op hoe we
            als team, ondanks onze verschillende karakters en interestes, goed hebben kunnen
            samenwerken. Wat mij ook het meest is bijgebleven, is hoe sterk onze groepsdynamiek was
            en hoe we elkaar konden ondersteunen, zeker in moeilijkere momenten. Dat heeft indruk op
            mij gemaakt en is iets wat ik zeker meeneem naar toekomstige projecten.
          </p>
        </div>
      </div>

      <div class="reflection-text">
        <h2>Wat ik meeneem naar volgend jaar</h2>
        <p>
          Tijdens Werkplekleren 2 heb ik gemerkt dat verantwoordelijkheid één van mijn sterkste
          kernkwaliteiten is. Ik neem mijn taken serieus en zorg ervoor dat wat mij wordt
          toevertrouwd ook effectief wordt afgewerkt. Binnen het project heb ik deze kwaliteit
          kunnen inzetten door actief bij te dragen aan het groepswerk en mee te zorgen voor de
          vooruitgang van het project. Ik probeer betrouwbaar te zijn voor mijn teamgenoten en mijn
          afspraken na te komen. Een talent dat ik in de toekomst nog meer zou kunnen inzetten, is
          het opnemen van een meer sturende rol binnen het team, bijvoorbeeld door mee te helpen bij
          het structureren van het werk of het bewaken van deadlines. Tegelijk merk ik dat mijn
          valkuil hier duidelijk aanwezig is: ik neem vaak te veel hooi op mijn vork. Dit komt deels
          doordat ik dingen graag goed wil doen en niet afhankelijk wil zijn van anderen. Hierdoor
          heb ik soms de neiging om extra taken op mij te nemen, wat op termijn voor stress kan
          zorgen. Mijn uitdaging ligt erin om beter aan te geven wanneer het mij te veel wordt en om
          niet automatisch alles zelf te willen oplossen. Concreet wil ik hieraan werken door
          bewuster mijn grenzen te bewaken en sneller te communiceren met mijn team wanneer iets
          niet haalbaar is. Hulp van lectoren of coaches kan hierin bestaan uit het geven van
          feedback op mijn taakverdeling en mij aanmoedigen om taken los te laten. Tijdens de
          volgende periode van werkplekleren wil ik mij verder ontwikkelen in teamwork en
          communicatie, zodat ik verantwoordelijkheid blijf opnemen zonder mezelf te overbelasten.
        </p>
        <p>
          Daarnaast heb ik ook mijn leerbereidheid sterk kunnen inzetten tijdens Werkplekleren 2. Ik
          sta open om nieuwe dingen te leren en probeer mezelf voortdurend uit te dagen om beter te
          worden. Tijdens het project heb ik actief geprobeerd om mijn kennis uit te breiden en
          nieuwe vaardigheden op te doen. In de toekomst wil ik deze kwaliteit nog verder benutten
          door gerichter te leren en bewuster stil te staan bij wat ik al beheers. Mijn valkuil
          hierbij is dat ik soms te ver wil gaan en dingen onnodig complex maak voor mezelf. Ik heb
          de neiging om snel vooruit te willen en mezelf meteen in moeilijkere materie te storten,
          terwijl de basis nog niet volledig onder de knie is. Dit kan ervoor zorgen dat ik
          overzicht verlies of gefrustreerd raak. Mijn uitdaging is om een beter evenwicht te vinden
          tussen uitdaging en beheersing. Concreet wil ik dit aanpakken door eerst voldoende tijd te
          nemen om de basis te begrijpen en pas daarna verder te bouwen. Ik kan hierbij hulp vragen
          aan lectoren of coaches door gerichte feedback te vragen over mijn leerproces en door
          samen te bekijken waar mijn prioriteiten best liggen. Wat ik in de volgende periode van
          werkplekleren nog wil bijleren, is hoe ik efficiënter kan leren en mijn leerproces beter
          kan structureren, zodat ik mezelf blijf uitdagen zonder mezelf te overvragen.
        </p>

        <h2>X-factor-reflectie</h2>
        <p>
          Tijdens Werkplekleren en mijn andere opleidingsonderdelen heb ik op verschillende manieren
          aan deze onderdelen gewerkt.
        </p>
        <h3>(Em)passie</h3>
        <p>
          Tijdens het project rond de Red Bull Gaming Hub merkte ik dat mijn motivatie niet meteen
          voortkwam uit het onderwerp zelf, aangezien ik niet sterk betrokken ben bij de gaming
          community. Toch heb ik mij blijven inzetten en verantwoordelijkheid opgenomen binnen het
          team. Dit toont dat mijn passie eerder ligt in het creëren en ontwikkelen (zoals
          bijvoorbeeld bij Web Advanced en Backend), en dat ik die drive ook kan toepassen op minder
          interessante onderwerpen. Daarnaast heb ik tijdens andere vakken, zoals
          programmeeropdrachten, wel sterk mijn interesse en motivatie kunnen tonen door actief bij
          te leren en mezelf uit te dagen. Ook mijn empathie kwam naar voren in het samenwerken,
          waarbij ik rekening hield met de situatie en het tempo van mijn groepsgenoten.
        </p>
        <h3>Ondernemend en innovatief handelen</h3>
        <p>
          Binnen WPL2 heb ik initiatief genomen door taken op mij te nemen en actief mee te denken
          over oplossingen binnen het project. Wanneer er problemen opdoken, probeerde ik niet af te
          wachten maar zelf mee naar oplossingen te zoeken. In andere opleidingsonderdelen, zoals
          Backend en Data Essentials, heb ik mezelf uitgedaagd om nieuwe technologieën en concepten
          te leren, ook wanneer deze moeilijk waren. Mijn leerbereidheid speelde hier een grote rol.
          Tegelijk heb ik geleerd dat ondernemend zijn ook betekent dat je realistisch moet blijven
          en niet alles tegelijk moet willen doen, omdat dit anders kan leiden tot overbelasting.
        </p>
        <h3>Multidisciplinariteit</h3>
        <p>
          Tijdens Werkplekleren heb ik samengewerkt met studenten met verschillende achtergronden en
          vaardigheden. Iedereen had zijn eigen expertise, wat ervoor zorgde dat we het project
          vanuit verschillende invalshoeken konden bekijken. Ik heb geleerd om niet alleen vanuit
          mijn eigen technische kijk te denken, maar ook rekening te houden met andere aspecten
          zoals communicatie, planning en conceptontwikkeling. Ook in andere vakken zie ik dat
          technische kennis vaak gecombineerd moet worden met andere vaardigheden, zoals logisch
          nadenken en probleemoplossend werken.
        </p>
        <h3>(Internationaal) samenwerken</h3>
        <p>
          Samenwerken was een centraal onderdeel van WPL. Ik heb geleerd om te functioneren in een
          team waar niet iedereen dezelfde werkhouding of motivatie heeft. Dit bracht uitdagingen
          met zich mee, zoals een ongelijke taakverdeling of miscommunicatie, maar heeft mij ook
          geleerd hoe belangrijk duidelijke afspraken en communicatie zijn. Ondanks de moeilijkheden
          ben ik trots op hoe we als groep zijn blijven samenwerken en tot een eindresultaat zijn
          gekomen. Daarnaast heb ik geleerd om rekening te houden met anderen en flexibel te zijn
          binnen een teamcontext, wat essentieel is in een professionele omgeving.
        </p>
      </div>
    </div>
  </main>
  <footer>
    <TheFooter />
  </footer>
</template>

<style scoped>
*,
*::before,
*::after {
  box-sizing: border-box;
}
main {
  max-width: 1200px;
  width: 100%;
  margin: 60px auto;
  padding: 0 40px;
}

.section-wrapper {
  display: flex;
  flex-direction: column;
}

.title {
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-style: bold;
  font-size: 32px;
  letter-spacing: 0%;
  line-height: 100%;
  margin-top: 40px;
}

.section-wrapper + .section-wrapper {
  margin-top: 90px;
}

.case,
.learnings,
.reflection {
  margin-top: 60px;
  display: flex;
  gap: 120px;
}

.case h2,
.learnings h2,
.reflection h2,
.reflection-text h2 {
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-style: bold;
  font-size: 32px;
  line-height: 100%;
  letter-spacing: 0%;
  margin-top: 40px;
}

.case h3,
.learnings h3,
.reflection h3,
.reflection-text h3 {
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-style: bold;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 0%;
  margin-top: 32px;
}

.reflection-text h4 {
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 20px;
  line-height: 100%;
  margin-top: 28px;
}

.case p,
.learnings p,
.reflection p,
.reflection-text p {
  font-family: var(--body-font);
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
  margin-top: 20px;
}

.case p,
.learnings p,
.reflection p {
  max-width: 720px;
}

.reflection-text {
  margin-top: 60px;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.kwadrant-row {
  display: flex;
  align-items: flex-start;
  gap: 60px;
  margin-top: 40px;
}

.kwadrant-text {
  flex: 1;
  /* Hoogte van de tabeltitel: zo start de tekst gelijk met de tegels. */
  padding-top: 34px;
}

.kwadrant-text p:first-child {
  margin-top: 0;
}

.kernkwadrant {
  flex-shrink: 0;
  width: 500px;
  table-layout: fixed;
  border-spacing: 10px;
  /* Laat de tegels gelijklopen met de rand van de tekst. */
  margin: 0 -10px -10px;
  font-family: var(--body-font);
  font-size: 15px;
  line-height: 130%;
}

.kernkwadrant caption {
  padding: 0 10px 4px;
  color: var(--accent-color);
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 20px;
  line-height: 100%;
  text-align: left;
}

.kernkwadrant td {
  padding: 20px;
  vertical-align: top;
  background-color: var(--white);
  border-radius: var(--border-radius-small);
}

.kernkwadrant strong {
  color: var(--accent-strong);
}

.kernkwadrant p {
  margin-top: 8px;
  font-size: inherit;
  line-height: inherit;
}

/* De kernkwaliteit is het vertrekpunt van het kwadrant. */
.kernkwadrant tr:first-child td:first-child {
  background-color: var(--accent-color);
  color: var(--white);
}

.kernkwadrant tr:first-child td:first-child strong {
  color: inherit;
}

.gesprek {
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
}

.gesprek:last-of-type {
  padding-bottom: 0;
  border-bottom: none;
}

.gesprek-columns {
  display: flex;
  gap: 60px;
  margin-top: 20px;
}

.topics {
  flex-shrink: 0;
  width: 480px;
}

.growth {
  flex: 1;
}

.gesprek h4 {
  margin-top: 0;
  color: var(--accent-strong);
  font-family: var(--body-font);
  font-weight: 700;
  font-size: 16px;
  line-height: 100%;
}

.gesprek-columns p,
.gesprek ul {
  margin-top: 12px;
}

.gesprek ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-left: 18px;
  font-family: var(--body-font);
  font-size: 16px;
  line-height: 100%;
}

.gesprek li::marker {
  color: var(--accent-color);
}

.case-imgs {
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-top: 130px;
  margin-bottom: 130px;
}
.row {
  display: flex;
  gap: 40px;
}

.row img {
  width: calc(50% - 5px);
  height: auto;
}
.documents {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 28px;
}

.documents button {
  width: 210px;
}

.btns {
  display: flex;
  gap: 15px;
  justify-content: center;
  margin-top: 40px;
}

@media (max-width: 1024px) {
  main {
    margin: 40px auto;
    padding: 0 32px;
  }

  .case,
  .learnings,
  .reflection {
    gap: 60px;
  }

  .kwadrant-row {
    flex-direction: column;
    gap: 40px;
  }

  .kwadrant-text {
    padding-top: 0;
  }

  .gesprek-columns {
    flex-direction: column;
    gap: 24px;
  }

  .topics {
    width: 100%;
  }

  .kernkwadrant {
    width: calc(100% + 20px);
  }

  .row {
    flex-wrap: wrap;
  }

  .row img {
    width: calc(50% - 20px);
    height: auto;
  }
}

@media (max-width: 768px) {
  main {
    margin: 40px auto;
    padding: 0 24px;
  }

  .case,
  .learnings,
  .reflection {
    flex-direction: column;
    gap: 32px;
    margin-top: 40px;
  }

  .learnings {
    flex-direction: column-reverse;
  }

  .img-left img,
  .img-right img {
    width: 100%;
    height: auto;
  }

  .case p,
  .learnings p,
  .reflection p {
    max-width: 100%;
  }

  .reflection-text {
    max-width: 100%;
    margin-top: 40px;
  }

  .btns,
  .documents {
    flex-direction: column;
    align-items: center;
  }

  .documents button {
    width: 300px;
    max-width: 100%;
  }

  .row img {
    width: 100%;
  }

  .title,
  .case h2,
  .learnings h2,
  .reflection h2,
  .reflection-text h2 {
    font-size: 24px;
    margin-top: 30px;
  }
}

@media (max-width: 480px) {
  .kernkwadrant tbody,
  .kernkwadrant tr,
  .kernkwadrant td {
    display: block;
  }

  .kernkwadrant caption,
  .reflection-text h4 {
    font-size: 18px;
  }

  .gesprek h4,
  .gesprek ul {
    font-size: 15px;
  }

  .kernkwadrant td {
    margin: 10px 0;
  }

  main {
    margin: 24px auto;
    padding: 0 20px;
  }

  .title,
  .case h2,
  .learnings h2,
  .reflection h2,
  .reflection-text h2 {
    font-size: 24px;
    margin-top: 30px;
  }

  .case h3,
  .learnings h3,
  .reflection h3,
  .reflection-text h3 {
    font-size: 20px;
  }

  .case p,
  .learnings p,
  .reflection p,
  .reflection-text p {
    font-size: 15px;
  }

  .row img {
    width: 100%;
  }
}
</style>
