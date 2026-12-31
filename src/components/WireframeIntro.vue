<script setup>
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

// Toont elke pagina eerst als wireframe en vult ze daarna stuk voor stuk in. De
// schets herkent zelf titels, tekst, knoppen, afbeeldingen en kaders, dus nieuwe
// inhoud doet vanzelf mee. Bijsturen kan met data-wireframe op een element:
//   "whole" = in één keer invullen (bv. een kaart die draait)
//   "image" = een afbeelding
//   "skip"  = niet tekenen (bv. de achterkant van een kaart)
const props = defineProps({
  // Hoger = sneller. Standaard een vlotte overgang van ongeveer een seconde; een
  // pagina kan bij het eerste bezoek afwijken met meta.introSpeed in de router (home).
  speed: {
    type: Number,
    default: 2.5,
  },
});

const DRAW = 750; // het tekenen van de schets
const HOLD = 350; // de schets even laten staan
const FILL = 520; // het invullen van één stuk
const STAGGER = 110; // tijd tussen twee stukken
const MAX_SPREAD = 900; // tijd tussen het eerste en het laatste stuk, ook bij veel stukken
const FONT_TIMEOUT = 1000;
const FONTS = ["League Gothic", "League Spartan", "Roboto"];
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

const PIECE = "h1, h2, h3, h4, h5, h6, p, li, dt, dd, a, button, input, img, svg";
const IMAGE = "img, svg, [data-wireframe='image']";

// Een masker in plaats van clip-path: zo kan je alles al aanklikken voor het ingevuld is.
const MASK = {
  maskImage: "linear-gradient(90deg, #000 50%, transparent 50%)",
  maskSize: "200% 100%",
};
const FILL_IN = [
  { ...MASK, maskPosition: "100% 0" },
  { ...MASK, maskPosition: "0% 0" },
];
const WIPE_OUT = [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }];

const pieces = ref([]);
const active = ref(false);
const root = useTemplateRef("root");
const sketches = useTemplateRef("sketches");

let targets = [];
let animations = [];
let observer = null;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// document.fonts.ready volstaat niet: dat is al klaar zolang de fontlijst zelf nog laadt.
async function fontsLoaded() {
  const isReady = () => {
    const fonts = [...(document.fonts ?? [])];
    const families = fonts.map((font) => font.family.replace(/["']/g, ""));
    return (
      FONTS.every((family) => families.includes(family)) &&
      !fonts.some((font) => font.status === "loading")
    );
  };
  const deadline = performance.now() + FONT_TIMEOUT;
  do await wait(30);
  while (active.value && !isReady() && performance.now() < deadline);
}

// --- De pagina lezen ---

function isShown(element) {
  if (element.hidden || element.hasAttribute("hidden")) return false;
  if (element.dataset.wireframe === "skip") return false;
  const { width, height } = element.getBoundingClientRect();
  // Een element zonder eigen hoogte kan nog altijd zichtbare inhoud hebben.
  if (width <= 1 && height <= 1) return false;
  return getComputedStyle(element).visibility !== "hidden";
}

const isText = (node) => node.nodeType === Node.TEXT_NODE && node.data.trim() !== "";

// Heeft het element zelf een zichtbaar vlak of kader? Markeringen in de tekst tellen niet mee.
function isPainted(element) {
  const style = getComputedStyle(element);
  if (style.display === "inline") return false;
  const alpha = style.backgroundColor.match(/^rgba\(.*, ([\d.]+)\)$/)?.[1] ?? 1;
  return (
    Number(alpha) > 0 ||
    style.backgroundImage !== "none" ||
    (parseFloat(style.borderTopWidth) > 0 && parseFloat(style.borderLeftWidth) > 0)
  );
}

function findPieces(element) {
  if (!isShown(element)) return [];
  const isPiece =
    element.dataset.wireframe ||
    element.matches(PIECE) ||
    [...element.childNodes].some(isText) ||
    isPainted(element);
  return isPiece ? [element] : [...element.children].flatMap(findPieces);
}

// --- De schets tekenen ---

// De hoeken van het element, of van het kader dat het precies afsnijdt.
function cornersOf(element) {
  const { width, height } = element.getBoundingClientRect();
  for (let el = element; el; el = el.parentElement) {
    const box = el.getBoundingClientRect();
    if (Math.abs(box.width - width) > 2 || Math.abs(box.height - height) > 2) break;
    const style = getComputedStyle(el);
    const corners = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map((corner) => {
      const value = style[`border${corner}Radius`];
      const size = parseFloat(value) || 0;
      const px = value.includes("%") ? (size / 100) * Math.min(width, height) : size;
      return Math.min(px, width / 2, height / 2);
    });
    if (corners.some(Boolean)) return corners;
  }
  return [0, 0, 0, 0];
}

function outlinePath({ x, y, w, h }, [tl, tr, br, bl]) {
  const [left, top, right, bottom] = [x + 1, y + 1, x + w - 1, y + h - 1];
  return (
    `M${left + tl} ${top}H${right - tr}Q${right} ${top} ${right} ${top + tr}` +
    `V${bottom - br}Q${right} ${bottom} ${right - br} ${bottom}` +
    `H${left + bl}Q${left} ${bottom} ${left} ${bottom - bl}` +
    `V${top + tl}Q${left} ${top} ${left + tl} ${top}Z`
  );
}

// De diagonalen stoppen op de afgeronde hoeken in plaats van erbuiten.
function crossPath({ x, y, w, h }, corners) {
  const [tl, tr, br, bl] = corners.map((r) => r * 0.25);
  return (
    `M${x + tl} ${y + tl}L${x + w - br} ${y + h - br}` +
    `M${x + w - tr} ${y + tr}L${x + bl} ${y + h - bl}`
  );
}

// Eén balk per tekstregel; stukken die op elkaar volgen (zoals een link) horen samen.
function addText(node, place, lines) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const fontSize = parseFloat(getComputedStyle(node.parentElement).fontSize);
  for (const rect of range.getClientRects()) {
    // Een grote beginletter is veel hoger dan de tekst zelf: die krijgt geen balk.
    if (rect.width < 2 || (rect.height > fontSize * 1.8 && rect.width < rect.height)) continue;
    const { x, y, w, h } = place(rect);
    const middle = y + h / 2;
    const line = lines.find(
      (l) => Math.abs(l.y + l.h / 2 - middle) < 4 && x - (l.x + l.w) < 12 && l.x - (x + w) < 12,
    );
    if (line) {
      const right = Math.max(line.x + line.w, x + w);
      line.x = Math.min(line.x, x);
      line.w = right - line.x;
    } else {
      lines.push({ x, y: middle - h / 4, w, h: h / 2 });
    }
  }
}

function labelOf(element) {
  if (element.matches("header")) return "<header>";
  if (element.matches(".footer")) return "<footer>";
  if (element.matches(IMAGE) && element.offsetWidth > 120) return "<img>";
  return null;
}

function sketch(target, index) {
  const box = target.getBoundingClientRect();
  const place = (r) => ({ x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height });
  const paths = [];
  const lines = [];
  let title = null;

  (function draw(element) {
    if (!isShown(element)) return;
    const rect = place(element.getBoundingClientRect());
    if (element.matches("h1")) {
      title = {
        text: element.textContent.trim(),
        style: {
          left: `${rect.x}px`,
          top: `${rect.y}px`,
          width: `${rect.w}px`,
          fontSize: getComputedStyle(element).fontSize,
        },
      };
      return;
    }
    if (element.matches(IMAGE)) {
      const corners = cornersOf(element);
      paths.push(outlinePath(rect, corners), crossPath(rect, corners));
      return;
    }
    if (isPainted(element)) paths.push(outlinePath(rect, cornersOf(element)));
    for (const node of element.childNodes) {
      if (isText(node)) addText(node, place, lines);
      else if (node.nodeType === Node.ELEMENT_NODE) draw(node);
    }
  })(target);

  return {
    index,
    label: labelOf(target),
    title,
    paths,
    lines,
    style: {
      left: `${box.left + window.scrollX}px`,
      top: `${box.top + window.scrollY}px`,
      width: `${box.width}px`,
      height: `${box.height}px`,
      "--delay": `${Math.min(index * 45, 300) / props.speed}ms`,
    },
  };
}

// Ook opnieuw als het schermformaat of de inhoud verandert terwijl de intro loopt.
function measure() {
  pieces.value = targets.map(sketch);
}

// --- Afspelen ---

// Wat in beeld staat, komt één voor één; de rest volgt samen op het einde.
function delays() {
  const inView = targets.map((element) => {
    const { top, bottom, left } = element.getBoundingClientRect();
    return bottom > 0 && top < window.innerHeight && left < window.innerWidth;
  });
  const step = Math.min(STAGGER, MAX_SPREAD / Math.max(inView.filter(Boolean).length, 1));
  let turn = 0;
  return inView.map((visible) => DRAW + HOLD + (visible ? turn++ * step : MAX_SPREAD));
}

const timing = (delay) => ({
  delay: delay / props.speed,
  duration: FILL / props.speed,
  easing: EASING,
  fill: "both",
});

function stop() {
  window.removeEventListener("resize", measure);
  observer?.disconnect();
  animations.forEach((animation) => animation.cancel());
  animations = [];
  active.value = false;
  pieces.value = [];
}

onMounted(async () => {
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !Element.prototype.animate) return;

  const page = [...root.value.parentElement.children].filter((element) => element !== root.value);
  targets = page.flatMap(findPieces);
  if (!targets.length) return;

  // Eigen intro's van de pagina zouden de metingen verschuiven.
  document
    .getAnimations()
    .filter((animation) => animation.effect.getComputedTiming().endTime !== Infinity)
    .forEach((animation) => animation.finish());

  // Meteen verbergen, nog voor de eerste keer dat de pagina getekend wordt.
  const fills = targets.map((element) => {
    const animation = element.animate(FILL_IN, timing(DRAW));
    animation.pause();
    return animation;
  });
  animations = fills;
  active.value = true;

  // Pas meten als de lettertypes er zijn, anders klopt de schets niet met de tekst.
  await fontsLoaded();
  if (!active.value) return;

  measure();
  window.addEventListener("resize", measure);
  observer = new MutationObserver(measure);
  page.forEach((element) =>
    observer.observe(element, { childList: true, subtree: true, attributeFilter: ["hidden"] }),
  );
  await wait(0);
  if (!active.value) return;

  // De schets verdwijnt precies waar het echte stuk verschijnt.
  const starts = delays();
  const wipes = sketches.value.map((element, i) => element.animate(WIPE_OUT, timing(starts[i])));
  animations = [...fills, ...wipes];
  fills.forEach((animation, i) => {
    animation.effect.updateTiming(timing(starts[i]));
    animation.play();
  });

  // Afgebroken door stop() of door weg te navigeren: dan is er niets meer te doen.
  await Promise.all(animations.map((animation) => animation.finished)).then(stop, () => {});
});

onBeforeUnmount(stop);
</script>

<template>
  <div ref="root" class="wireframe-intro" aria-hidden="true" :style="{ '--speed': speed }">
    <Transition name="paper">
      <div v-if="active" class="intro-paper"></div>
    </Transition>
    <div v-if="pieces.length" class="intro-sketch">
      <div
        v-for="piece in pieces"
        :key="piece.index"
        ref="sketches"
        class="piece"
        :style="piece.style"
      >
        <svg width="100%" height="100%">
          <path v-for="(d, i) in piece.paths" :key="i" :d="d" pathLength="1" />
          <rect
            v-for="(line, i) in piece.lines"
            :key="`line-${i}`"
            :x="line.x"
            :y="line.y"
            :width="line.w"
            :height="line.h"
            :rx="Math.min(line.h / 2, 5)"
          />
        </svg>
        <span v-if="piece.title" class="title" :style="piece.title.style">{{
          piece.title.text
        }}</span>
        <code v-if="piece.label">{{ piece.label }}</code>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Achter de pagina, zodat elk ingevuld stuk er meteen bovenop ligt. */
.intro-paper {
  position: fixed;
  inset: 0;
  z-index: -1;
  background: radial-gradient(circle, #b9c4bc 1.2px, transparent 1.6px) 0 0 / 24px 24px #f4f6f4;
}

.paper-leave-active {
  transition: opacity calc(0.5s / var(--speed)) ease;
}

.paper-leave-to {
  opacity: 0;
}

/* Ligt op de pagina zelf en scrolt dus mee. */
.intro-sketch {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow-x: clip;
  z-index: 10;
  pointer-events: none;
}

.piece {
  position: absolute;
}

svg {
  display: block;
}

path {
  fill: none;
  stroke: var(--accent-color);
  stroke-width: 1.5;
  stroke-dasharray: 1;
  animation: draw calc(0.6s / var(--speed)) var(--delay) ease-out backwards;
}

rect {
  fill: #b4c6ba;
  transform-box: fill-box;
  transform-origin: left;
  animation: grow calc(0.45s / var(--speed)) calc(var(--delay) + 100ms / var(--speed)) ease-out
    backwards;
}

.title {
  position: absolute;
  color: #f4f6f4;
  font-family: var(--title-font);
  line-height: 100%;
  text-align: center;
  -webkit-text-stroke: 3px var(--accent-color);
  paint-order: stroke fill;
  animation: show calc(0.5s / var(--speed)) calc(0.2s / var(--speed)) ease-out backwards;
}

code {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 3px 7px;
  color: var(--white);
  background-color: var(--accent-strong);
  font-size: 12px;
  animation: show calc(0.3s / var(--speed)) calc(0.45s / var(--speed)) ease-out backwards;
}

@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
}

@keyframes grow {
  from {
    transform: scaleX(0);
  }
}

@keyframes show {
  from {
    opacity: 0;
  }
}
</style>
