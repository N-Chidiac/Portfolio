<script setup>
defineProps({
  image: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    default: undefined,
  },
});
</script>

<template>
  <div class="skill">
    <img :src="image" :alt="alt" />
    <p v-if="text">{{ text }}</p>
  </div>
</template>
<style scoped>
.skill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background-color: var(--white);
  border-radius: 10px 0 10px 0;

  font-family: var(--body-font);
  font-weight: 400;
  font-size: 15px;
  line-height: 100%;

  img {
    width: 22px;
    height: 22px;
    object-fit: contain;
  }
}

@media (max-width: 768px) {
  .skill {
    padding: 7px 11px;
    font-size: 14px;
  }

  .skill img {
    width: 20px;
    height: 20px;
  }
}
</style>
