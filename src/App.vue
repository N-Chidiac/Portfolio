<script setup>
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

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
</template>
