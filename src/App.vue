<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import WireframeIntro from "@/components/WireframeIntro.vue";

const route = useRoute();
const router = useRouter();

// meta.introSpeed geldt enkel voor het eerste bezoek aan een pagina; daarna speelt
// de intro in het gewone tempo. Na het vernieuwen begint dat opnieuw.
const introSpeed = ref();
const visited = new Set();

router.afterEach((to, from, failure) => {
  if (failure || to.path === from.path) return;
  introSpeed.value = visited.has(to.path) ? undefined : to.meta.introSpeed;
  visited.add(to.path);
});

// Ctrl + Alt + T opent overal de terminal, net zoals op Ubuntu.
function openTerminal(event) {
  if (!event.ctrlKey || !event.altKey || event.code !== "KeyT") return;
  event.preventDefault();
  router.push("/terminal");
}

onMounted(() => window.addEventListener("keydown", openTerminal));
onUnmounted(() => window.removeEventListener("keydown", openTerminal));
</script>

<template>
  <RouterView />
  <!-- Per pagina opnieuw; niet bij filters (?type=) of hoofdstukken (#...). -->
  <WireframeIntro :key="route.path" :speed="introSpeed" />
</template>
