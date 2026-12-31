<script setup>
import { computed, ref } from "vue";
import ZoomImage from "@/components/ZoomImage.vue";

// Venster in de stijl van VS Code: kies links een bestand, rechts de screenshot.
const props = defineProps({
  // [{ folder, files: [{ name, src, alt }] }]
  tree: {
    type: Array,
    required: true,
  },
});

const files = computed(() => props.tree.flatMap(({ files }) => files));
const name = ref(files.value[0].name);
const file = computed(() => files.value.find((item) => item.name === name.value));
</script>

<template>
  <div class="editor">
    <ul class="explorer">
      <li v-for="group in tree" :key="group.folder">
        <span class="folder">{{ group.folder }}</span>
        <ul>
          <li v-for="item in group.files" :key="item.name">
            <button type="button" :aria-pressed="item.name === name" @click="name = item.name">
              {{ item.name }}
            </button>
          </li>
        </ul>
      </li>
    </ul>
    <div class="pane">
      <p class="tab" aria-live="polite">{{ name }}</p>
      <ZoomImage :key="name" :src="file.src" :alt="file.alt" />
    </div>
  </div>
</template>

<style scoped>
.editor {
  display: grid;
  grid-template-columns: 208px minmax(0, 1fr);
  align-self: start;
  overflow: hidden;
  color: #cccccc;
  font-family: Consolas, "Courier New", monospace;
  font-size: 13px;
  background-color: #252526;
  border-radius: var(--border-radius-large);
}

ul {
  list-style: none;
}

.explorer {
  padding: 16px 0;
}

.folder {
  display: block;
  padding: 6px 16px 4px;
  color: #a0a0a0;
}

button {
  width: 100%;
  padding: 5px 8px 5px 28px;
  color: inherit;
  font: inherit;
  text-align: left;
  background: none;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #2f3331;
}

button[aria-pressed="true"] {
  color: var(--white);
  background-color: var(--accent-strong);
}

button:focus-visible {
  outline-color: var(--white);
  outline-offset: -2px;
}

.pane {
  background-color: #1e1e1e;
}

.tab {
  display: inline-block;
  padding: 10px 18px;
  color: var(--white);
  background-color: #1e1e1e;
}

.pane::before {
  content: "";
  display: block;
  height: 3px;
  background-color: var(--accent-color);
}

.pane :deep(.zoom) {
  aspect-ratio: 1400 / 752;
  border-radius: 0;
}

@container (max-width: 640px) {
  .editor {
    grid-template-columns: minmax(0, 1fr);
  }

  .explorer {
    padding: 10px 0;
  }

  .explorer ul {
    display: flex;
    flex-wrap: wrap;
    padding: 0 8px;
  }

  button {
    width: auto;
    padding: 8px;
  }
}
</style>
