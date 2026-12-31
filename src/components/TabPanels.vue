<script setup>
import { useId, useTemplateRef } from "vue";

// Tabbladen met een titel als "Titel" of "Kleine regel: grote regel". Alle panelen
// liggen op elkaar, zodat het blok altijd even hoog blijft.
const props = defineProps({
  // [{ title, ... }]; het volledige item gaat naar de slot.
  items: {
    type: Array,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
});

const id = useId();
const selected = defineModel({ type: Number, default: 0 });
const tabs = useTemplateRef("tabs");

function move(step) {
  selected.value = (selected.value + step + props.items.length) % props.items.length;
  tabs.value[selected.value].focus();
}
</script>

<template>
  <div class="tab-panels">
    <div
      class="tabs"
      role="tablist"
      :aria-label="label"
      @keydown.left.prevent="move(-1)"
      @keydown.right.prevent="move(1)"
    >
      <button
        v-for="(item, index) in items"
        :id="`${id}-tab-${index}`"
        :key="item.title"
        ref="tabs"
        type="button"
        role="tab"
        :aria-selected="index === selected"
        :aria-controls="`${id}-panel-${index}`"
        :tabindex="index === selected ? 0 : -1"
        @click="selected = index"
      >
        <span v-if="item.title.includes(': ')" class="first"
          >{{ item.title.split(": ")[0] }}:
        </span>
        <span class="second">{{ item.title.split(": ").at(-1) }}</span>
      </button>
    </div>
    <div class="stack">
      <div
        v-for="(item, index) in items"
        :id="`${id}-panel-${index}`"
        :key="item.title"
        class="panel"
        :class="{ current: index === selected }"
        role="tabpanel"
        :aria-labelledby="`${id}-tab-${index}`"
      >
        <slot :item="item" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-panels {
  display: flex;
  flex-direction: column;
}

.tabs {
  display: flex;
  border-bottom: 2px solid #d5e1d8;
}

button {
  position: relative;
  flex: 1;
  padding: 0 12px 18px 0;
  color: #595959;
  font-family: var(--body-font);
  font-size: 14px;
  line-height: 130%;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
}

.first,
.second {
  display: block;
}

.second {
  margin-top: 4px;
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 20px;
  line-height: 110%;
}

.second::first-letter {
  text-transform: uppercase;
}

button:hover,
button[aria-selected="true"] {
  color: var(--accent-strong);
}

/* Verfstreek onder het gekozen tabblad. */
button::after {
  content: "";
  position: absolute;
  left: -4px;
  right: 12px;
  bottom: -7px;
  height: 12px;
  background: var(--accent-color);
  mask: var(--brush) center / 100% 100% no-repeat;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

button[aria-selected="true"]::after {
  transform: scaleX(1);
}

.stack {
  flex: 1;
  display: grid;
  margin-top: 36px;
}

.panel {
  grid-area: 1 / 1;
  display: grid;
  min-width: 0;
}

.panel:not(.current) {
  visibility: hidden;
  opacity: 0;
}

.panel.current {
  transition: opacity 0.3s ease;
}

@container (max-width: 640px) {
  .tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    row-gap: 18px;
  }

  button {
    padding-right: 0;
    font-size: 12px;
  }

  .second {
    font-size: 17px;
  }

  .stack {
    margin-top: 28px;
  }
}

@media (prefers-reduced-motion: reduce) {
  button::after,
  .panel.current {
    transition: none;
  }
}
</style>
