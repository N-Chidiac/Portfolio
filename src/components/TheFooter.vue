<template>
  <div class="footer">
    <div class="links">
      <div class="col1">
        <RouterLink to="/home">HOME</RouterLink>
        <RouterLink to="/projects">PROJECTS</RouterLink>
        <RouterLink to="/about">ABOUT</RouterLink>
        <RouterLink to="/contact">CONTACT</RouterLink>
      </div>
      <div class="col2">
        <RouterLink to="/facts">FUN FACTS </RouterLink>
        <RouterLink to="/wpl">WPL</RouterLink>
        <RouterLink to="/privacy">PRIVACY POLICY</RouterLink>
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
    <div class="logo">
      <img src="../assets/Header/Logo-wit-header.png" alt="" />
    </div>
    <RouterLink to="/terminal" class="terminal-link">
      <span class="command"
        ><span aria-hidden="true">~ $ </span>open terminal<span
          class="cursor"
          aria-hidden="true"
        ></span
      ></span>
      <span class="shortcut">of druk op Ctrl + Alt + T</span>
    </RouterLink>
  </div>
</template>
<style scoped>
.footer {
  position: relative;
  background-color: var(--secondary-color);
  max-width: 100vw;
  height: 400px;

  display: flex;
  justify-content: space-between;

  padding: 80px;
  align-items: center;
}

.links {
  display: flex;
  flex-direction: row;
  gap: 62px;
}

.col1,
.col2 {
  display: flex;
  flex-direction: column;
  gap: 15px;
  a {
    text-decoration: none;
    color: var(--white);
    font-family: var(--body-font);
    font-weight: 700;
    font-style: bold;
    font-size: 16px;
    line-height: 100%;
    letter-spacing: 0%;
  }
}

.socials {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

/* Knipoog naar de terminal: oogt als een prompt die op een commando wacht. */
.terminal-link {
  position: absolute;
  left: 80px;
  bottom: 28px;
  display: flex;
  align-items: center;
  gap: 16px;
  color: #9a9a9a;
  font-family: "Courier New", ui-monospace, monospace;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s ease;
}

.terminal-link:hover,
.terminal-link:focus-visible {
  color: var(--white);
}

.cursor {
  display: inline-block;
  width: 8px;
  height: 15px;
  margin-left: 6px;
  vertical-align: -2px;
  background-color: var(--accent-color);
  animation: blink 1.2s steps(1) infinite;
}

.shortcut {
  opacity: 0;
  transition: opacity 0.2s ease;
}

.terminal-link:hover .shortcut,
.terminal-link:focus-visible .shortcut {
  opacity: 1;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cursor {
    animation: none;
  }
}

@media (max-width: 1024px) {
  .footer {
    min-width: 100%;
    height: auto;
    padding: 56px 40px 88px;
    gap: 40px;
    align-items: flex-start;
  }

  .terminal-link {
    left: 40px;
  }

  .links {
    gap: 40px;
  }

  .logo img {
    width: 180px;
    height: auto;
  }
}

@media (max-width: 768px) {
  .footer {
    flex-direction: column;
    justify-content: flex-start;
    padding: 40px 20px;
    gap: 32px;
  }

  .terminal-link {
    position: static;
  }

  .shortcut {
    display: none;
  }

  .links {
    width: 100%;
    flex-direction: column;
    gap: 24px;
  }

  .col1,
  .col2 {
    gap: 12px;
  }

  .socials {
    justify-content: flex-start;
    gap: 16px;
  }

  .logo img {
    width: 150px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .footer {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .links {
    flex-direction: row;
  }
}
</style>
