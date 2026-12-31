<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function close() {
  if (router.previousRoute) {
    router.push(router.previousRoute);
  } else {
    router.push("/home");
  }
}
</script>
<template>
  <div class="wrapper">
    <h1 class="sr-only">Menu</h1>
    <div class="logo" data-wireframe="skip"></div>

    <button type="button" class="close" aria-label="Menu sluiten" @click="close">
      <svg class="close-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <line x1="0" y1="0" x2="24" y2="24" stroke="currentColor" stroke-width="2" />
        <line x1="24" y1="0" x2="0" y2="24" stroke="currentColor" stroke-width="2" />
      </svg>
    </button>

    <div class="sidebar">
      <h4 class="menu-label">MENU</h4>
      <div class="nav-and-socials">
        <nav class="links">
          <RouterLink to="/home"><span class="link-text">HOME</span></RouterLink>
          <RouterLink to="/about"><span class="link-text">ABOUT</span></RouterLink>
          <RouterLink to="/facts"><span class="link-text">FUN FACTS</span></RouterLink>
          <RouterLink to="/projects"><span class="link-text">PROJECTS</span></RouterLink>
          <RouterLink to="/wpl"><span class="link-text">WPL</span></RouterLink>
          <RouterLink to="/contact"><span class="link-text">CONTACT</span></RouterLink>
        </nav>
        <div class="socials">
          <a href="https://github.com/N-Chidiac" target="_blank">
            <img src="../assets/menu/github.png" alt="GitHub logo" />
          </a>
          <a href="https://www.linkedin.com/in/nour-chidiac-41632a387/" target="_blank">
            <img src="../assets/menu/linkedin.png" alt="LinkedIn logo" />
          </a>
          <RouterLink to="/contact">
            <img src="../assets/menu/contact.png" alt="Email logo" />
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wrapper {
  background-color: var(--secondary-color);
  width: 100vw;
  height: 100vh;
  color: var(--white);
  position: relative;
  overflow: hidden;
}

.logo {
  background-image: url("../assets/menu/Logo-grijs.png");
  background-size: contain;
  background-repeat: no-repeat;
  width: 950px;
  height: 640px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 0;
}

.close {
  position: absolute;
  top: 50px;
  right: 60px;
  width: 68px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: var(--white);
  transition: color 0.2s ease;
}

.close-icon {
  width: 24px;
  height: 24px;
}

.close:hover {
  color: var(--accent-color);
}

.sidebar {
  position: absolute;
  top: calc(50% - 320px);
  left: 50%;
  transform: translateX(-50%);
  width: 950px;
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: flex-start;
}

.nav-and-socials {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.menu-label {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  color: var(--white);
  font-size: 24px;
  align-self: flex-start;
  margin-right: 1rem;
}

h4 {
  font-family: var(--subtitle-font);
  font-weight: 500;
  font-style: medium;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: 0%;
}

.links {
  display: flex;
  flex-direction: column;
}

.links a {
  text-decoration: none;
  color: var(--white);

  :hover {
    color: var(--accent-color);
    transform: scale(1.02);
  }
}

.links .link-text {
  display: block;
  margin: 0;
  line-height: 100%;
  font-size: 64px;
  font-family: var(--subtitle-font);
  font-weight: 700;
  font-style: bold;
  letter-spacing: 0%;
}

.socials {
  display: flex;
  gap: 35px;
}

.socials img:hover {
  filter: invert(50%) sepia(1) saturate(1) hue-rotate(100deg);
}
@media (max-width: 1024px) {
  .logo {
    width: 700px;
    height: 500px;
  }

  .sidebar {
    width: 700px;
    top: calc(50% - 250px);
    left: 48%;
    transform: translateX(-50%);
  }
  .links .link-text {
    font-size: 56px;
  }

  .close {
    top: 35px;
    right: 40px;
  }
}
@media (max-width: 768px) {
  .logo {
    width: 324px;
    height: 218px;
    top: 376px;
    left: 50%;
    transform: translateX(-50%);
  }

  .sidebar {
    width: auto;
    left: 24px;
    right: 24px;
    top: 50%;
    transform: translateY(-50%);
  }

  .menu-label {
    font-size: 24px;
    top: 0;
    left: -2rem;
  }

  .links .link-text {
    font-size: 40px;
    line-height: 1;
  }

  .links {
    gap: 14px;
  }

  .nav-and-socials {
    gap: 24px;
  }
}

@media (max-width: 640px) {
  .close {
    top: 24px;
    right: 24px;
    width: 33px;
    height: 28px;
  }
}

@media (max-width: 400px) {
  .links .link-text {
    font-size: 34px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .sidebar {
    top: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
