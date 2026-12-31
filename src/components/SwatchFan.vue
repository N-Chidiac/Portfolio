<script setup>
import { ref } from "vue";

// Kleurenwaaier: stroken naast elkaar (op mobiel onder elkaar), één tegelijk open.
defineProps({
  // [{ title, text }]
  items: {
    type: Array,
    required: true,
  },
});

const open = ref(0);
</script>

<template>
  <div class="fan-frame">
    <div class="fan" :style="{ '--closed': items.length - 1 }">
      <div
        v-for="(item, index) in items"
        :key="item.title"
        class="swatch"
        :class="{ open: index === open }"
      >
        <h4>
          <button type="button" :aria-expanded="index === open" @click="open = index">
            {{ item.title }}
          </button>
        </h4>
        <p>{{ item.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fan-frame {
  container-type: inline-size;
  display: grid;
}

.fan {
  --strip: 64px;

  display: flex;
  min-height: 440px;
  overflow: hidden;
  border-radius: var(--border-radius-large);
}

.swatch {
  position: relative;
  flex: 0 0 var(--strip);
  overflow: hidden;
  color: var(--white);
  background-color: #24382b;
  transition: flex-basis 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.swatch.open {
  flex-basis: calc(100% - var(--closed) * var(--strip));
}

/* Van donker naar licht, zoals op een kleurenwaaier. */
.swatch:nth-child(2) {
  background-color: #36543f;
}

.swatch:nth-child(3) {
  background-color: var(--accent-color);
}

.swatch:nth-child(4) {
  color: var(--secondary-color);
  background-color: #a9c0b0;
}

.swatch:nth-child(5) {
  color: var(--secondary-color);
  background-color: #d5e1d8;
}

button {
  position: absolute;
  inset: 0;
  padding: 24px 0;
  color: inherit;
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 20px;
  line-height: var(--strip);
  text-align: left;
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  writing-mode: vertical-rl;
}

button:focus-visible {
  outline-color: currentColor;
  outline-offset: -6px;
}

.swatch:not(.open):hover button {
  text-decoration: underline;
  text-underline-offset: 6px;
}

.open button {
  position: static;
  padding: 40px 40px 0;
  font-size: 28px;
  line-height: 115%;
  white-space: normal;
  cursor: default;
  writing-mode: horizontal-tb;
}

/* Vaste breedte: de tekst herschikt niet terwijl de strook openschuift en de
   langste tekst bepaalt altijd de hoogte. */
p {
  width: calc(100cqw - var(--closed) * var(--strip));
  max-width: 680px;
  padding: 20px 40px 40px;
  font-family: var(--body-font);
  font-size: 17px;
  line-height: 165%;
  /* Lege regels in de tekst zijn nieuwe alinea's. */
  white-space: pre-line;
}

.swatch:not(.open) p {
  padding-top: 92px;
  visibility: hidden;
}

.open p {
  animation: appear 0.4s 0.15s ease both;
}

@keyframes appear {
  from {
    opacity: 0;
  }
}

@container (max-width: 640px) {
  .fan {
    flex-direction: column;
    align-self: start;
    min-height: 0;
  }

  .swatch,
  .swatch.open {
    flex: none;
  }

  button,
  .open button {
    position: static;
    width: 100%;
    padding: 18px 20px;
    font-size: 18px;
    line-height: 120%;
    white-space: normal;
    writing-mode: horizontal-tb;
  }

  .open button {
    padding-bottom: 0;
    font-size: 20px;
  }

  p {
    width: 100%;
    padding: 14px 20px 24px;
    font-size: 16px;
  }

  .swatch:not(.open) p {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .swatch {
    transition: none;
  }

  .open p {
    animation: none;
  }
}
</style>
