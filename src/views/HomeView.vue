<script setup>
import { computed } from "vue";
import TheButton from "@/components/TheButton.vue";
import TheFooter from "@/components/TheFooter.vue";
import TheHeader from "@/components/TheHeader.vue";
import TheProjectCard from "@/components/TheProjectCard.vue";
import TheSkill from "@/components/TheSkill.vue";
import TheImage from "@/components/TheImage.vue";
import { projects } from "@/assets/projects/projects";
import { getProjectImage, sortByDateDesc } from "@/utils/projects";
import { skillGroups } from "@/utils/skills";

import profileImage from "@/assets/Homepage/about-me-homepage.webp";

// Toon de drie recentste projecten. Op tabletbreedte (769–1024px) verbergt de
// CSS de derde kaart, zodat de rij netjes blijft zonder een resize-listener.
const recentProjects = computed(() => sortByDateDesc(projects).slice(0, 3));

const JOB_TYPE = "Student job project";
const jobProjectCount = projects.filter((project) => project.type === JOB_TYPE).length;
</script>

<template>
  <header>
    <TheHeader>
      <template #title>NOUR CHIDIAC</template>
      <template #subtitle>WEB-DEVELOPER</template>
    </TheHeader>
  </header>
  <main>
    <div class="about-me">
      <div class="profile-image">
        <TheImage
          :src="profileImage"
          alt="profile image"
          ratio="298/399"
          loading="eager"
          fetchpriority="high"
          class="profile-image-media"
        />
      </div>
      <div class="right-content">
        <div class="content-box">
          <div class="title">
            <h2>From decorative painter to developer</h2>
          </div>
          <p>
            Na mijn opleiding in schilder- en decoratietechnieken deed ik ervaring op in een
            administratieve functie, waar ik mijn oog voor detail, structuur en organisatie verder
            ontwikkelde. Mijn interesse in technologie bleef groeien, dus schoolde ik mij om tot
            junior developer. Vandaag combineer ik creativiteit met logisch denken om ideeën om te
            zetten in gebruiksvriendelijke en visueel sterke digitale oplossingen.
          </p>
          <p>
            Mijn penselen heb ik nog, maar tegenwoordig bouw ik vooral met code. Tijdens mijn
            studentenjob maakte ik al
            <RouterLink :to="{ path: '/projects', query: { type: JOB_TYPE } }"
              >{{ jobProjectCount }} applicaties</RouterLink
            >
            voor een logistiek bedrijf, vaak ter vervanging van papierwerk en handwerk in Excel.
          </p>
          <div class="buttons">
            <TheButton text="Fun Facts" color="#000000" path="/facts" />
            <TheButton text="About" color="#4e765d" path="/about" />
          </div>
        </div>
      </div>
    </div>
    <section class="skills">
      <div class="title">
        <h2>My skills</h2>
      </div>
      <div class="skill-groups">
        <div v-for="group in skillGroups" :key="group.title" class="skill-group">
          <h3>{{ group.title }}</h3>
          <ul class="skill-list">
            <li v-for="skill in group.skills" :key="skill.key">
              <TheSkill :image="skill.image" alt="" :text="skill.name" />
            </li>
          </ul>
        </div>
      </div>
    </section>
    <section class="recent-projects">
      <div class="recent-projects-content">
        <div class="title">
          <h2>Recent Projects</h2>
        </div>
        <div class="projects-grid">
          <TheProjectCard
            v-for="(project, index) in recentProjects"
            :key="project.id"
            :id="project.id"
            :title="project.name"
            :subtitle="project.type"
            :description="project.description[0]"
            :image="getProjectImage(project.image)"
            :class="['project-card', { 'is-tablet-hidden': index === 2 }]"
          />
        </div>
      </div>
    </section>
    <div class="btns">
      <TheButton text="All projects" color="#000000" path="/projects" />
      <TheButton text="Contact me" color="#4e765d" path="/contact" />
    </div>
  </main>
  <footer>
    <TheFooter />
  </footer>
</template>

<style scoped>
main {
  padding: 110px;
  display: flex;
  flex-direction: column;
  gap: 80px;
}

.about-me {
  display: flex;
  gap: 40px;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

/* Vaste breedte: zo staat de plaats van de foto al vast voor ze geladen is. */
.profile-image {
  flex: none;
  width: 298px;
  max-width: 100%;
}

.right-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
  flex: 1;
}

.content-box h2 {
  max-width: 720px;
  text-wrap: balance;
  margin-bottom: 20px;
  line-height: 110%;
}

.content-box p {
  max-width: 720px;
}

.content-box p + p {
  margin-top: 24px;
}

.content-box p a {
  color: var(--accent-strong);
  font-weight: 700;
  text-underline-offset: 3px;
}

.skills {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.skill-groups {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  margin-top: 32px;
}

.skill-group h3 {
  margin-bottom: 10px;
  color: var(--accent-strong);
  font-family: var(--subtitle-font);
  font-weight: 600;
  font-size: 18px;
  line-height: 100%;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
}

.buttons {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

.btns {
  display: flex;
  gap: 12px;
  margin-top: 16px;
  margin-bottom: 110px;
  justify-content: center;
}

p {
  font-family: var(--body-font);
  font-weight: 400;
  font-size: 16px;
  line-height: 100%;
  letter-spacing: 0%;
}

.title {
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-style: bold;
  font-size: 32px;
  line-height: 100%;
  letter-spacing: 0%;
  color: var(--accent-color);
}

.recent-projects {
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.recent-projects-content {
  width: fit-content;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 50px;
}

.projects-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 60px;
  justify-content: center;
}

@media (max-width: 1024px) {
  main {
    padding: 72px 48px;
    gap: 64px;
  }

  .about-me {
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }

  .right-content {
    max-width: 100%;
    width: 100%;
  }

  .skill-groups {
    grid-template-columns: repeat(2, 1fr);
  }

  .recent-projects-content {
    width: 100%;
    max-width: 780px;
    gap: 36px;
  }

  .projects-grid {
    gap: 32px;
  }
}

@media (max-width: 768px) {
  main {
    padding: 40px 20px;
    gap: 48px;
  }

  .title {
    font-size: 28px;
  }

  .buttons,
  .btns {
    flex-wrap: wrap;
    justify-content: center;
  }

  .btns {
    margin-top: 0;
    margin-bottom: 56px;
  }

  .profile-image {
    width: 240px;
  }

  .skill-groups {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 24px;
  }

  .recent-projects {
    gap: 32px;
  }

  .recent-projects-content {
    max-width: 100%;
    gap: 24px;
  }

  .projects-grid {
    gap: 24px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .recent-projects :deep(.project-card) {
    width: 330px;
    height: 422px;
  }

  .recent-projects :deep(.is-tablet-hidden) {
    display: none;
  }
}
</style>
