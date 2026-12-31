<script setup>
// Documenten als blaadjes papier. Zonder "file" bestaat het document nog niet.
defineProps({
  // [{ title, file, preview }]
  documents: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <ul class="sheets">
    <li v-for="doc in documents" :key="doc.title">
      <a v-if="doc.file" class="document" :href="`/downloads/${doc.file}`" :download="doc.file">
        <span class="paper"><img :src="doc.preview" alt="" loading="lazy" /></span>
        <span class="name">
          {{ doc.title }}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v12M6 11l6 6 6-6M5 21h14" />
          </svg>
        </span>
      </a>
      <div v-else class="document pending">
        <span class="paper"></span>
        <span class="name">{{ doc.title }}</span>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.sheets {
  display: grid;
  grid-auto-rows: minmax(170px, 1fr);
  gap: 20px;
  list-style: none;
}

li {
  display: grid;
}

/* Naam links, het blad papier steekt rechts uit de map. */
.document {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  overflow: hidden;
  color: var(--white);
  text-decoration: none;
  background-color: #d5e1d8;
  border-radius: var(--border-radius-large);
}

.paper {
  order: 1;
  /* De afbeelding bepaalt de hoogte niet: ze wordt onderaan afgesneden. */
  height: 0;
  min-height: calc(100% - 28px);
  margin: 28px 48px 0;
  overflow: hidden;
  background-color: var(--white);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.paper img {
  display: block;
  width: 100%;
}

a.document:hover .paper,
a.document:focus-visible .paper {
  transform: translateY(-8px) rotate(-1deg);
}

.name {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  padding: 28px;
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 24px;
  line-height: 110%;
  background-color: #2b4334;
}

li:nth-child(2) .name {
  background-color: var(--accent-color);
}

li:nth-child(3) .name {
  color: var(--secondary-color);
  background-color: #a9c0b0;
}

.name svg {
  flex-shrink: 0;
  width: 30px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pending {
  grid-template-columns: 1fr;
  background: none;
  outline: 2px dashed #a9c0b0;
  outline-offset: -2px;
}

.pending .paper {
  display: none;
}

.sheets .pending .name {
  color: #595959;
  background: none;
}

@container (max-width: 640px) {
  .sheets {
    grid-auto-rows: auto;
    align-content: start;
    gap: 16px;
  }

  .document {
    grid-template-columns: minmax(0, 1fr);
  }

  .paper {
    order: 0;
    height: 130px;
    min-height: 0;
    margin: 28px 28px 0;
  }

  .name {
    flex-direction: row;
    align-items: center;
    padding: 18px 20px;
    font-size: 18px;
  }

  .name svg {
    width: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .paper {
    transition: none;
  }
}
</style>
