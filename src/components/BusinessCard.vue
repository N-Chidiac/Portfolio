<script setup>
// Visitekaartje: logo op de voorkant, gegevens (slot) op de achterkant. Kantelt
// mee met de muis en draait om bij een klik. Wie niets doet, krijgt de
// achterkant na even vanzelf te zien, zodat niemand de gegevens mist.
import { onBeforeUnmount, onMounted, ref } from "vue";

const AUTO_FLIP_MS = 1800;
const MAX_TILT = 8; // graden

const flipped = ref(false);
const tilt = ref({ x: 0, y: 0, lightX: 50, lightY: 0 });
let timer = 0;

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function cancelAutoFlip() {
  clearTimeout(timer);
}

function flip() {
  cancelAutoFlip();
  flipped.value = !flipped.value;
}

function onCardClick(event) {
  if (!event.target.closest("a")) flip();
}

function onPointerMove(event) {
  if (event.pointerType !== "mouse" || reducedMotion()) return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  tilt.value = {
    x: (0.5 - y) * 2 * MAX_TILT,
    y: (x - 0.5) * 2 * MAX_TILT,
    lightX: x * 100,
    lightY: y * 100,
  };
}

function resetTilt() {
  tilt.value = { x: 0, y: 0, lightX: 50, lightY: 0 };
}

onMounted(() => {
  if (reducedMotion()) flipped.value = true;
  else timer = setTimeout(flip, AUTO_FLIP_MS);
});

onBeforeUnmount(cancelAutoFlip);
</script>

<template>
  <div
    class="card-stack"
    data-wireframe="whole"
    @click="onCardClick"
    @pointerenter="cancelAutoFlip"
    @pointerdown="cancelAutoFlip"
    @pointermove="onPointerMove"
    @pointerleave="resetTilt"
  >
    <div class="under under-back" aria-hidden="true"></div>
    <div class="under under-front" aria-hidden="true"></div>
    <div class="tilt" :style="{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }">
      <div class="flip" :class="{ flipped }">
        <div class="face front" aria-hidden="true">
          <img src="../assets/menu/Logo-grijs.png" alt="" />
          <div
            class="light"
            :style="{
              background: `radial-gradient(circle at ${tilt.lightX}% ${tilt.lightY}%, rgba(255, 255, 255, 0.16), transparent 60%)`,
            }"
          ></div>
        </div>
        <div class="face back" data-wireframe="skip" :inert="flipped ? null : true">
          <slot></slot>
        </div>
      </div>
    </div>
    <button
      type="button"
      class="flip-button"
      aria-label="Draai het kaartje om"
      :aria-pressed="flipped"
      @click.stop="flip"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M17 2.1l4 4-4 4" />
        <path d="M3 12.6v-2a4 4 0 0 1 4-4h14" />
        <path d="M7 21.9l-4-4 4-4" />
        <path d="M21 11.4v2a4 4 0 0 1-4 4H3" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.card-stack {
  position: relative;
  aspect-ratio: 85 / 55;
  perspective: 1600px;
  container-type: inline-size;
  cursor: pointer;
}

.under,
.face {
  position: absolute;
  inset: 0;
  border-radius: var(--border-radius-large);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
}

.under-back {
  background-color: var(--accent-color);
  transform: rotate(-5deg);
}

.under-front {
  background-color: var(--white);
  transform: rotate(2.5deg);
}

.tilt,
.flip {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

.tilt {
  transition: transform 0.15s ease-out;
}

.flip {
  transition: transform 0.7s ease;
}

.flip.flipped {
  transform: rotateY(180deg);
}

.face {
  overflow: hidden;
  backface-visibility: hidden;
}

.front {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--secondary-color);
}

.front img {
  width: 34%;
  /* Het grote grijze logo is halfdoorzichtig: wit kleuren en dekkend maken. */
  filter: brightness(0) invert(1) drop-shadow(0 0 0 #fff) drop-shadow(0 0 0 #fff);
}

.light {
  position: absolute;
  inset: 0;
}

.back {
  background-color: var(--white);
  transform: rotateY(180deg);
}

.flip-button {
  position: absolute;
  right: 18px;
  bottom: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  color: var(--white);
  cursor: pointer;
}

.flip-button:hover {
  background: var(--accent-color);
}

.flip-button svg {
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  .under,
  .face {
    border-radius: var(--border-radius-small);
  }

  .flip-button {
    right: 12px;
    bottom: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tilt,
  .flip {
    transition: none;
  }
}
</style>
