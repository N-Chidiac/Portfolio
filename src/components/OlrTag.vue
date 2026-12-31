<script setup>
import { computed, nextTick, onBeforeUnmount, ref, useId, useTemplateRef } from "vue";
import { olrs } from "@/assets/wpl/olr";

const props = defineProps({
  // Bijvoorbeeld "OLR6"
  code: {
    type: String,
    required: true,
  },
});

const MARGIN = 12;

const id = useId();
const olr = computed(() => olrs[props.code]);
const visible = ref(false);
// Vastgezet met een klik: blijft open tot je ergens anders klikt.
const pinned = ref(false);
const position = ref({});
const button = useTemplateRef("button");
const card = useTemplateRef("card");
let openedAt = 0;

async function show() {
  if (visible.value) return;
  visible.value = true;
  openedAt = button.value.getBoundingClientRect().top;
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("keydown", closeOnEscape);
  // Ook scrollen binnen het logboek (scroll-events bubbelen niet).
  document.addEventListener("scroll", closeWhenMoved, { capture: true, passive: true });
  await nextTick();
  place();
}

function close() {
  visible.value = false;
  pinned.value = false;
  document.removeEventListener("pointerdown", closeOutside);
  document.removeEventListener("keydown", closeOnEscape);
  document.removeEventListener("scroll", closeWhenMoved, { capture: true });
}

// Boven het label, of eronder als daar geen plaats is; altijd binnen het scherm.
function place() {
  if (!button.value || !card.value) return;
  const tag = button.value.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = card.value;
  const above = tag.top - height - MARGIN;
  const maxLeft = document.documentElement.clientWidth - width - MARGIN;
  position.value = {
    top: `${above >= MARGIN ? above : tag.bottom + MARGIN}px`,
    left: `${Math.max(MARGIN, Math.min(tag.right - width, maxLeft))}px`,
  };
}

function toggle() {
  if (pinned.value) return close();
  pinned.value = true;
  show();
}

// Enkel voor de muis: op een aanraakscherm volgt er meteen ook een klik.
function hover(event) {
  if (event.pointerType === "mouse") show();
}

function leave() {
  if (!pinned.value) close();
}

function closeOutside(event) {
  if (!button.value.contains(event.target) && !card.value?.contains(event.target)) close();
}

function closeOnEscape(event) {
  if (event.key === "Escape") close();
}

// Een scroll-event kan nakomen van een sprong van voor het openen: dan staat het label nog stil.
function closeWhenMoved() {
  if (Math.abs(button.value.getBoundingClientRect().top - openedAt) > 2) close();
}

onBeforeUnmount(close);
</script>

<template>
  <button
    ref="button"
    type="button"
    class="olr"
    :aria-expanded="visible"
    :aria-describedby="visible ? id : null"
    @click="toggle"
    @pointerenter="hover"
    @pointerleave="leave"
    @focus="show"
    @blur="close"
  >
    {{ code }}
  </button>
  <!-- In de body, zodat het kaartje niet wordt afgesneden door het scrollende logboek. -->
  <Teleport to="body">
    <div v-if="visible" :id="id" ref="card" class="olr-card" role="tooltip" :style="position">
      <strong>{{ code }}: {{ olr.role }}</strong>
      <p>{{ olr.text }}</p>
    </div>
  </Teleport>
</template>

<style scoped>
.olr {
  align-self: start;
  justify-self: end;
  /* Groter klikvlak zonder de regel hoger te maken. */
  margin: -6px 0;
  padding: 6px 0;
  color: var(--accent-strong);
  font-family: inherit;
  font-weight: 700;
  font-size: 14px;
  line-height: inherit;
  text-decoration: underline dotted;
  text-underline-offset: 4px;
  background: none;
  border: none;
  cursor: help;
}

.olr:hover,
.olr[aria-expanded="true"] {
  color: var(--secondary-color);
  text-decoration-style: solid;
}

.olr-card {
  position: fixed;
  z-index: 100;
  width: min(340px, calc(100vw - 24px));
  padding: 20px 22px;
  color: var(--white);
  font-family: var(--body-font);
  font-size: 15px;
  line-height: 150%;
  background-color: #2b4334;
  border-radius: var(--border-radius-small);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
}

strong {
  display: block;
  margin-bottom: 8px;
  color: #cfdfd4;
  font-family: var(--subtitle-font);
  font-size: 17px;
  line-height: 120%;
}
</style>
