<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import TheHeader from "@/components/TheHeader.vue";
import TheProjectCard from "@/components/TheProjectCard.vue";
import { projects } from "@/assets/projects/projects";
import { getProjectImage, sortByDateDesc } from "@/utils/projects";
import { skillsByKey } from "@/utils/skills";
import TheButton from "@/components/TheButton.vue";
import TheFooter from "@/components/TheFooter.vue";

const sortedProjects = computed(() => sortByDateDesc(projects));

const filters = [
  { key: "all", label: "Alles" },
  { key: "Student job project", label: "Student job project" },
  { key: "School project", label: "School project" },
  { key: "Personal project", label: "Personal project" },
];

// Technieken die in bijna elk project zitten (HTML, CSS, ...) filteren niets weg
// en krijgen daarom geen knop.
const MAX_SHARE = 0.8;
const techFilters = Object.values(skillsByKey).filter(({ key }) => {
  const count = projects.filter((project) => project.tech.includes(key)).length;
  return count > 0 && count / projects.length < MAX_SHARE;
});

// De filters staan in de URL: zo blijven ze behouden wanneer je terugkeert van
// een project, en kan je naar een gefilterd overzicht linken.
const route = useRoute();
const router = useRouter();

const activeType = computed(() =>
  filters.some((filter) => filter.key === route.query.type) ? route.query.type : "all",
);
const activeTech = computed(() =>
  techFilters.some((skill) => skill.key === route.query.tech) ? route.query.tech : null,
);

function setFilters({ type = activeType.value, tech = activeTech.value }) {
  const query = {};
  if (type !== "all") query.type = type;
  if (tech) query.tech = tech;
  router.replace({ path: route.path, query });
}

function toggleTech(key) {
  setFilters({ tech: activeTech.value === key ? null : key });
}

const projectsOfType = computed(() =>
  activeType.value === "all"
    ? sortedProjects.value
    : sortedProjects.value.filter((project) => project.type === activeType.value),
);

const filteredProjects = computed(() =>
  activeTech.value
    ? projectsOfType.value.filter((project) => project.tech.includes(activeTech.value))
    : projectsOfType.value,
);

const hasFilters = computed(() => activeType.value !== "all" || activeTech.value !== null);

function countWithTech(key) {
  return projectsOfType.value.filter((project) => project.tech.includes(key)).length;
}

const showScrollTop = ref(false);

function handleScroll() {
  showScrollTop.value = window.scrollY > 400;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const techFiltersEl = ref(null);

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Op mobiel is dit een veegbare rij: breng een filter uit de URL in beeld.
  const row = techFiltersEl.value;
  const activeChip = row.querySelector(".active");
  if (activeChip) {
    row.scrollLeft = activeChip.offsetLeft - (row.clientWidth - activeChip.offsetWidth) / 2;
  }
});
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<template>
  <header>
    <TheHeader>
      <template #title>MY PROJECTS</template>
      <template #subtitle>MADE WITH LOVE</template>
    </TheHeader>
  </header>
  <main>
    <div class="filters" role="group" aria-label="Filter projecten op type">
      <button
        v-for="filter in filters"
        :key="filter.key"
        type="button"
        class="filter-chip"
        :class="{ active: activeType === filter.key }"
        :aria-pressed="activeType === filter.key"
        @click="setFilters({ type: filter.key })"
      >
        {{ filter.label }}
      </button>
    </div>
    <div
      ref="techFiltersEl"
      class="tech-filters"
      role="group"
      aria-label="Filter projecten op techniek"
    >
      <button
        v-for="skill in techFilters"
        :key="skill.key"
        type="button"
        class="tech-chip"
        :class="{ active: activeTech === skill.key }"
        :aria-pressed="activeTech === skill.key"
        :disabled="activeTech !== skill.key && countWithTech(skill.key) === 0"
        @click="toggleTech(skill.key)"
      >
        <img :src="skill.image" alt="" />
        {{ skill.name }}
      </button>
    </div>
    <div class="result-bar">
      <p class="result-count" role="status">
        {{ filteredProjects.length }}
        {{ filteredProjects.length === 1 ? "project" : "projecten" }}
      </p>
      <button
        v-if="hasFilters"
        type="button"
        class="clear-filters"
        @click="setFilters({ type: 'all', tech: null })"
      >
        Wis filters
      </button>
    </div>
    <div class="projects-grid">
      <TheProjectCard
        v-for="project in filteredProjects"
        :key="project.id"
        :id="project.id"
        :title="project.name"
        :subtitle="project.type"
        :description="project.description[0]"
        :image="getProjectImage(project.image)"
        class="project-card"
      />
    </div>
    <div class="btn">
      <TheButton text="Contact me" color="#4e765d" path="/contact" />
    </div>
  </main>
  <footer>
    <TheFooter />
  </footer>
  <Transition name="fade">
    <button
      v-if="showScrollTop"
      type="button"
      class="scroll-top"
      aria-label="Scroll naar boven"
      @click="scrollToTop"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </button>
  </Transition>
</template>
<style scoped>
main {
  padding: 110px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 36px;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding-bottom: 16px;
}

.filter-chip {
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--secondary-color);
  background: none;
  border: none;
  padding: 0 0 6px 0;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.filter-chip:hover {
  color: var(--accent-strong);
}

.filter-chip.active {
  color: var(--accent-strong);
  border-bottom-color: var(--accent-color);
}

.tech-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  max-width: 1000px;
  margin: 0 auto;
}

.tech-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 8px 14px;
  color: var(--secondary-color);
  background-color: var(--white);
  border: 2px solid var(--white);
  border-radius: 10px 0 10px 0;
  font-family: var(--body-font);
  font-size: 15px;
  line-height: 100%;
  cursor: pointer;
  transition:
    opacity 0.2s ease,
    border-color 0.2s ease;
}

.tech-chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.tech-chip:hover,
.tech-chip.active {
  border-color: var(--accent-color);
}

.tech-chip.active {
  color: var(--accent-strong);
  font-weight: 700;
}

.tech-chip:disabled {
  opacity: 0.4;
  border-color: var(--white);
  cursor: default;
}

.result-bar {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 16px;
  min-height: 20px;
  margin: 24px 0 40px;
  font-family: var(--body-font);
  font-size: 15px;
}

.clear-filters {
  color: var(--accent-strong);
  background: none;
  border: none;
  font: inherit;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.projects-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 60px;
  justify-content: center;
}

.btn {
  display: flex;
  justify-content: center;
  margin-top: 80px;
}

.scroll-top {
  position: fixed;
  right: 32px;
  bottom: 32px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 50%;
  background: var(--accent-color);
  color: var(--white);
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 20;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.scroll-top svg {
  width: 22px;
  height: 22px;
}

.scroll-top:hover {
  transform: translateY(-3px);
  box-shadow: var(--hover-shadow);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 1024px) {
  main {
    padding: 72px 48px;
  }

  .projects-grid {
    justify-content: center;
    gap: 32px;
  }

  .btn {
    margin-top: 56px;
  }
}

@media (max-width: 768px) {
  main {
    padding: 40px 20px;
  }

  .filters {
    flex-direction: column;
    align-items: center;
    gap: 10px;
    margin-bottom: 20px;
    padding-bottom: 12px;
  }

  /* Eén rij die je opzij veegt, zodat de filters de kaarten niet wegduwen. */
  .tech-filters {
    flex-wrap: nowrap;
    justify-content: flex-start;
    margin-inline: -20px;
    padding: 4px 20px 10px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .tech-filters::-webkit-scrollbar {
    display: none;
  }

  .result-bar {
    margin: 14px 0 24px;
  }

  .filter-chip {
    font-size: 12px;
  }

  .scroll-top {
    right: 20px;
    bottom: 20px;
    width: 46px;
    height: 46px;
  }

  .scroll-top svg {
    width: 20px;
    height: 20px;
  }

  .projects-grid {
    gap: 24px;
  }

  .btn {
    margin-top: 40px;
  }
}

/* Op pc-schermen altijd drie kaarten per rij: max. 360px breed op grote
   schermen, en op kleinere schermen krimpen ze mee. */
@media (min-width: 1025px) {
  main {
    padding-inline: clamp(48px, 8vw, 110px);
  }

  .projects-grid {
    --card-gap: clamp(32px, 4vw, 60px);
    gap: var(--card-gap);
    max-width: 1200px;
    margin-inline: auto;
  }

  .projects-grid > .project-card {
    width: calc((100% - 2 * var(--card-gap)) / 3);
  }

  .projects-grid > .project-card :deep(.project-card) {
    width: 100%;
    height: auto;
    aspect-ratio: 360 / 460;
  }
}
</style>
