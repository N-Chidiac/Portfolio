<script setup>
import TheFooter from "@/components/TheFooter.vue";
import TheHeader from "@/components/TheHeader.vue";
import TheButton from "@/components/TheButton.vue";
import BusinessCard from "@/components/BusinessCard.vue";

const EMAIL = "nour.chidiac@hotmail.com";
// Onderwerp en aanhef voorinvullen: makkelijker triëren en een lagere drempel
// dan een leeg mailvenster.
const mailtoHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Contact via portfolio",
)}&body=${encodeURIComponent("Hallo Nour,\n\n")}`;
</script>

<template>
  <header>
    <TheHeader>
      <template #title>CONTACT ME</template>
      <template #subtitle>SAY HELLO TO ME</template>
    </TheHeader>
  </header>

  <main>
    <div class="text-container">
      <h2 class="title">Let's team up</h2>
      <p>
        Heb je een vraag, een idee of zin om samen aan een project te werken? Neem gerust mijn
        kaartje mee. Mail je me, dan antwoord ik meestal binnen 24 uur.
      </p>
      <div class="btns">
        <TheButton text="All projects" color="#000000" path="/projects" />
        <TheButton text="About me" color="#4e765d" path="/about" />
      </div>
    </div>
    <BusinessCard class="card">
      <div class="details">
        <div>
          <p class="name">NOUR CHIDIAC</p>
          <p class="role">WEB-DEVELOPER</p>
        </div>
        <ul>
          <li>
            <a :href="mailtoHref">{{ EMAIL }}</a>
          </li>
          <li><a href="tel:+32472501231">0472 / 50.12.31</a></li>
          <li>
            <a
              href="https://www.linkedin.com/in/nour-chidiac-41632a387/"
              target="_blank"
              rel="noopener"
              >LinkedIn</a
            >
          </li>
        </ul>
      </div>
    </BusinessCard>
  </main>

  <footer>
    <TheFooter />
  </footer>
</template>

<style scoped>
main {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 100px;
  align-items: center;
  width: 100%;
  max-width: 1420px;
  margin: 0 auto;
  padding: 130px 110px;
}

.title {
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-size: 32px;
  line-height: 100%;
  color: var(--accent-color);
  margin-bottom: 20px;
}

.text-container > p {
  font-family: var(--body-font);
  font-size: 16px;
  line-height: 130%;
}

.btns {
  display: flex;
  gap: 12px;
  margin-top: 32px;
}

/* Maten in cqw: de tekst schaalt mee met de breedte van het kaartje. */
.details {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 7cqw 8cqw;
}

.name {
  color: var(--secondary-color);
  font-family: var(--title-font);
  font-size: 11cqw;
  line-height: 100%;
}

.role {
  color: var(--accent-strong);
  font-family: var(--subtitle-font);
  font-size: 3.6cqw;
  letter-spacing: 0.36em;
  line-height: 120%;
}

.details ul {
  list-style: none;
}

.details a {
  display: inline-block;
  padding: 0.6cqw 0;
  color: var(--secondary-color);
  font-family: var(--body-font);
  font-size: clamp(15px, 3.1cqw, 20px);
  line-height: 140%;
  text-decoration: none;
}

.details a:hover {
  color: var(--accent-strong);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

@media (max-width: 1024px) {
  main {
    grid-template-columns: 1fr;
    gap: 72px;
    padding: 72px 48px 96px;
  }

  .title {
    font-size: 28px;
  }

  .card {
    width: 100%;
    max-width: 640px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  main {
    gap: 48px;
    padding: 40px 28px 64px;
  }

  .title {
    font-size: 24px;
  }

  .text-container > p {
    font-size: 15px;
  }

  .btns {
    flex-wrap: wrap;
  }

  .btns :deep(button) {
    flex: 1 1 130px;
    width: auto;
  }
}
</style>
