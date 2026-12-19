<script setup lang="ts">
import { socialLinks } from '~/data/portfolio'
</script>
<template>
  <footer id="contact" class="shell">
    <span class="eyebrow">Contatti</span>
    <div class="foot-top">
      <h2 class="book-title">Ci <em>sentiamo?</em></h2>
      <a :href="'mailto:' + socialLinks.email" class="email text-link">
        <span>{{ socialLinks.email }}</span>
        <Icon name="lucide:arrow-up-right" />
      </a>
    </div>
    <div class="foot-base">
      <span>© {{ new Date().getFullYear() }} Mirko Bosetti</span>
      <a class="text-link" :href="socialLinks.github" target="_blank" rel="noopener">GitHub</a>
      <a class="text-link" :href="socialLinks.linkedin" target="_blank" rel="noopener">LinkedIn</a>
      <a class="text-link" href="/cv.pdf" target="_blank" rel="noopener">CV</a>
      <a href="#top" class="text-link" aria-label="Torna in cima"
        ><Icon name="lucide:arrow-up" class="text-xl"
      /></a>
    </div>
  </footer>
</template>
<style scoped>
footer {
  border-top: 1px solid var(--color-text);
  padding-block: clamp(2rem, 5vw, 5rem) 2rem;
}
.foot-top,
.foot-base {
  display: flex;
  align-items: baseline;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.foot-top {
  justify-content: space-between;
  margin-block: 1.5rem clamp(3rem, 7vw, 7rem);
  gap: 10px;
}
.email {
  font-size: clamp(1rem, 2.1vw, 1.9rem);
  color: var(--color-accent);
  letter-spacing: -0.04em;
}
.email:hover {
  text-decoration: underline;
  text-underline-offset: 0.18em;
}
.foot-base {
  font-size: 0.93rem;
  align-items: center;
}
.foot-base > span {
  margin-right: auto;
}
@media (max-width: 640px) {
  .foot-base > span {
    flex-basis: 100%;
  }
  .foot-base {
    gap: 0.65rem 1.5rem;
  }
}
</style>
