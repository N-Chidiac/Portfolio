<script setup>
import { useTemplateRef } from "vue";

// Afbeelding die je kan aanklikken om ze groot te bekijken.
defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    required: true,
  },
});

const dialog = useTemplateRef("dialog");
</script>

<template>
  <button type="button" class="zoom" :aria-label="`${alt} (vergroten)`" @click="dialog.showModal()">
    <img :src="src" :alt="alt" loading="lazy" />
  </button>
  <!-- Sluit met Escape of door ergens te klikken. -->
  <dialog ref="dialog" :aria-label="alt" @click="dialog.close()">
    <img :src="src" :alt="alt" loading="lazy" />
    <button type="button" class="close" aria-label="Sluiten">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
    </button>
  </dialog>
</template>

<style scoped>
.zoom {
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  background: none;
  border: none;
  border-radius: var(--border-radius-small);
  cursor: zoom-in;
}

.zoom img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.zoom:hover img {
  transform: scale(1.03);
}

dialog {
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  background: none;
  border: none;
  cursor: zoom-out;
}

/* De pagina eronder scrollt niet mee; de plaats van de scrollbalk blijft vrij, zodat niets verspringt. */
:global(html:has(dialog:modal)) {
  overflow: hidden;
  scrollbar-gutter: stable;
}

dialog::backdrop {
  background-color: rgba(20, 32, 25, 0.88);
}

dialog img {
  display: block;
  width: min(1400px, 94vw);
  max-height: 88vh;
  object-fit: contain;
}

.close {
  position: fixed;
  top: 16px;
  right: 16px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  color: var(--secondary-color);
  background-color: var(--white);
  border: none;
  border-radius: 14px 0 14px 0;
  cursor: pointer;
}

.close svg {
  width: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
}

@media (prefers-reduced-motion: reduce) {
  .zoom img {
    transition: none;
  }
}
</style>
