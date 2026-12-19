<script setup lang="ts">
import { products } from '#shared/site'
import { socialLinks, education, skills } from '~/data/portfolio'

useSeoMeta({ title: 'Full stack developer a Trento' })
const consoleOpen = ref(false)
const night = ref(false)
const secret = ref(false)
const feedback = useTimeoutFn(
  () => {
    secret.value = false
  },
  3500,
  { immediate: false }
)
function nightShortcut() {
  night.value = !night.value
  secret.value = true
  feedback.start()
}
const commandInput = ref<HTMLInputElement>()
const command = ref('')
const output = ref('Digita help per i comandi.')
let sequence = ''
useEventListener('keydown', (event: KeyboardEvent) => {
  if (
    event.ctrlKey ||
    event.altKey ||
    event.metaKey ||
    event.repeat ||
    (event.target instanceof HTMLElement &&
      event.target.closest('input, textarea, [contenteditable], dialog, [role="dialog"]'))
  )
    return
  const key = event.key.toLowerCase()
  if ((event.code === 'Backquote' || key === '~') && !consoleOpen.value) {
    event.preventDefault()
    consoleOpen.value = true
    nextTick(() => commandInput.value?.focus())
  }
  if (key === 'escape') night.value = false
  sequence = (sequence + key.replace('arrow', '')).slice(-40)
  if (sequence.endsWith('upupdowndownleftrightleftrightba') || sequence.endsWith('miao')) {
    nightShortcut()
    sequence = ''
  }
})
function runCommand() {
  const cmd = command.value.trim().toLowerCase()
  command.value = ''
  if (cmd === 'exit') {
    consoleOpen.value = false
    return
  }
  if (cmd === 'miao') {
    nightShortcut()
    consoleOpen.value = false
    return
  }
  const answers: Record<string, string> = {
    help: 'whoami   stack   ls   miao   exit',
    whoami: 'mirko@trento • Full stack developer, Daze e Rhaeticon',
    stack: 'Vue / Nuxt / React / TypeScript / .NET / PostgreSQL',
    ls: products.map((p) => p.slug).join('   '),
    'sudo miao': '[sudo] password for gatto: ********   permission denyaed.',
    '42': 'La risposta è giusta. Ora manca la domanda.'
  }
  output.value = Object.hasOwn(answers, cmd) ? answers[cmd]! : 'Comando sconosciuto. Prova help.'
}
</script>

<template>
  <div>
    <section class="intro shell" aria-labelledby="name">
      <h1 id="name">
        Mirko <em>Bosetti</em>
        <svg class="underline-ink" viewBox="0 0 460 33" fill="none" aria-hidden="true">
          <path
            d="M6 28Q137 2 446 8 236 9 76 31"
            stroke="currentColor"
            stroke-width="5.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            pathLength="1"
          />
        </svg>
        <svg
          class="emphasis"
          viewBox="0 0 80 74"
          fill="none"
          stroke="currentColor"
          stroke-width="6"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M10 41 22 6m7 44 31-26M41 66l30-6" />
        </svg>
      </h1>
      <div class="intro-body">
        <div>
          <h2>Full stack developer</h2>
          <p>
            A Trento sviluppo gestionali, siti e landing page per aziende e professionisti. Lavoro
            in Daze e sono cofondatore di Rhaeticon.
          </p>
          <div class="social">
            <a href="/cv.pdf" class="text-link" target="_blank" rel="noopener"
              >Curriculum <Icon name="lucide:arrow-up-right"
            /></a>
            <a class="text-link" :href="socialLinks.github" target="_blank" rel="noopener"
              >GitHub <Icon name="lucide:arrow-up-right"
            /></a>
            <a class="text-link" :href="socialLinks.linkedin" target="_blank" rel="noopener"
              >LinkedIn <Icon name="lucide:arrow-up-right"
            /></a>
          </div>
        </div>
        <StudioCat class="desk" />
      </div>
    </section>
    <section id="projects" class="products shell" aria-labelledby="chosen">
      <div class="product-index eyebrow">
        <h2 id="chosen">Progetti scelti</h2>
        <span>Settore</span>
      </div>
      <NuxtLink
        v-for="(product, i) in products"
        :key="product.slug"
        :to="'/projects/' + product.slug"
        class="project-line"
      >
        <span class="eyebrow">0{{ i + 1 }}</span>
        <ProductMark :slug="product.slug" />
        <h3>{{ product.title }}</h3>
        <span class="sector">{{ product.category }}</span>
        <Icon name="lucide:arrow-up-right" class="out" />
      </NuxtLink>
    </section>
    <CareerRide :night="night" @night="night = !night" />
    <section id="about" class="shell about">
      <div>
        <h2 class="book-title">Dietro il <em>codice.</em></h2>
        <p>
          Mi piace seguire un prodotto dall’interfaccia alle API. Lavoro soprattutto con Vue, Nuxt,
          React e .NET. Con Rhaeticon seguo anche la progettazione e la messa online dei siti.
        </p>
        <p>
          Quando stacco, mi trovi in palestra, ai fornelli o alle prese con un nuovo pezzo di
          hardware.
        </p>
      </div>
      <div id="skills">
        <details
          v-for="(label, key) in { frontend: 'Frontend', backend: 'Backend', tools: 'Strumenti' }"
          :key="key"
        >
          <summary>{{ label }}</summary>
          <p>{{ skills[key].join(' · ') }}</p>
        </details>
        <details id="education">
          <summary>Formazione</summary>
          <p>
            Diploma in Informatica e Telecomunicazioni, {{ education.degree.institution }} ({{
              education.degree.period
            }}).
          </p>
          <p>{{ education.certifications.join(' · ') }}</p>
        </details>
      </div>
    </section>
    <ProjectConsole />
    <NotesBoard id="notes" class="shell" />
    <NuxtLink v-if="secret" class="secret" role="status" to="/#experience" @click="secret = false"
      >{{ night ? 'Corsa notturna' : 'Corsa diurna' }} ↗</NuxtLink
    >
    <UiModal v-model:open="consoleOpen" title="mirko@trento">
      <form class="terminal" @submit.prevent="runCommand">
        <p role="status">{{ output }}</p>
        <label
          >$
          <input
            ref="commandInput"
            v-model="command"
            aria-label="Comando"
            autocomplete="off"
            spellcheck="false"
            maxlength="60"
        /></label>
      </form>
    </UiModal>
  </div>
</template>

<style scoped>
.intro {
  container-type: inline-size;
  padding-block: clamp(2rem, 4.15vw, 4.5rem) clamp(2.5rem, 5vw, 5rem);
}
h1 {
  font: 400 19.25cqw/0.9 var(--font-book);
  letter-spacing: -0.069em;
  position: relative;
  margin-left: -0.045em;
  white-space: nowrap;
}
h1 em {
  font-weight: 400;
  letter-spacing: -0.065em;
}
.underline-ink,
.emphasis {
  position: absolute;
  color: var(--color-accent);
  overflow: visible;
}
.underline-ink {
  width: 43%;
  top: 97%;
  left: 1%;
  transform: rotate(-1.7deg);
}
.underline-ink path {
  stroke-dasharray: 1;
  animation: draw 0.85s 0.08s cubic-bezier(0.42, 0, 0.32, 1) backwards;
}
@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
}
.emphasis {
  width: 6.4%;
  left: 92%;
  top: -2%;
}
.intro-body {
  display: grid;
  grid-template-columns: 1fr 0.95fr;
  align-items: center;
  margin-top: 5.7cqw;
  gap: 6%;
}
.intro-body h2 {
  font-size: clamp(1.7rem, 3.35cqw, 2.7rem);
  font-weight: 550;
  line-height: 1.04;
  letter-spacing: -0.055em;
}
.intro-body p,
.about p {
  max-width: 42ch;
  font-size: clamp(1.03rem, 1.72cqw, 1.35rem);
  line-height: 1.43;
  letter-spacing: -0.019em;
  margin-top: 0.85em;
  color: var(--color-muted);
  text-wrap: pretty;
}
.desk {
  width: 94%;
  justify-self: center;
  transform: rotate(1deg);
}
.social {
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2.3vw, 2.4rem);
  margin-top: 1.15rem;
  font-size: clamp(0.95rem, 1.15vw, 1.13rem);
}
.social a {
  gap: 0.15em;
}
.social :deep(.iconify) {
  color: var(--color-accent);
  font-size: 1.13em;
}
.products {
  padding-top: 1rem;
  margin-bottom: clamp(4rem, 9vw, 9rem);
}
.project-line,
.product-index {
  display: grid;
  grid-template-columns: 5% 11% 1fr 22% 4%;
  align-items: center;
}
.product-index {
  padding-bottom: 1rem;
  border-bottom: 1.5px solid;
}
.product-index h2 {
  grid-column: span 3;
  letter-spacing: inherit;
}
.project-line {
  border-bottom: 1px solid var(--color-border);
  padding-block: clamp(1rem, 1.6vw, 1.6rem);
}
.project-line h3 {
  font-weight: 500;
  letter-spacing: -0.055em;
  font-size: clamp(1.75rem, 3vw, 2.8rem);
  line-height: 1.06;
  max-width: 23ch;
  margin-right: 1em;
  transition: color 0.25s;
}
.sector {
  font-size: clamp(1rem, 1.35vw, 1.26rem);
  letter-spacing: -0.03em;
}
.project-line svg {
  width: 77%;
  transition: transform 0.4s cubic-bezier(0.3, 1.55, 0.45, 1);
}
.out {
  justify-self: end;
  font-size: clamp(1.7rem, 3vw, 2.8rem);
  transition:
    transform 0.3s,
    color 0.3s;
}
.project-line:is(:hover, :focus-visible) h3,
.project-line:is(:hover, :focus-visible) .out {
  color: var(--color-accent);
}
.project-line:hover .out {
  transform: translate(3px, -3px);
}
.project-line:hover svg {
  transform: scale(1.14) rotate(-7deg);
}
.about {
  display: grid;
  grid-template-columns: 1fr 0.84fr;
  padding-block: clamp(5rem, 10vw, 11rem);
  gap: 8%;
  align-items: center;
}
.about h2 {
  font-size: clamp(3rem, 5.6vw, 5.3rem);
}
.about p {
  font-size: clamp(1.04rem, 1.38vw, 1.25rem);
  max-width: 48ch;
}
details {
  border-block-start: 1px solid var(--color-border);
}
details:last-child {
  border-block-end: 1px solid var(--color-border);
}
summary {
  display: flex;
  justify-content: space-between;
  font-size: clamp(1.25rem, 2vw, 2rem);
  letter-spacing: -0.045em;
  align-items: center;
  padding-block: 0.85em;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: '+';
  color: var(--color-accent);
}
details[open] summary::after {
  content: '−';
}
details p {
  margin: 0 0 1.5rem;
  font-size: 1rem;
}
.secret {
  position: fixed;
  bottom: 1.75rem;
  right: 1.75rem;
  padding: 0.75em 1.1em;
  background: var(--color-accent);
  color: white;
  z-index: 6;
  border-radius: 2rem;
  font-family: var(--font-mono);
}
.terminal {
  font-family: var(--font-mono);
  background: #202420;
  color: #b8fe9e;
  border-radius: 0.5rem;
  padding: 1rem;
}
.terminal label {
  display: flex;
  gap: 0.6em;
  margin-top: 1rem;
}
.terminal input {
  flex: 1;
  min-width: 0;
}
@media (max-width: 760px) {
  .intro {
    padding-top: 2rem;
  }
  .intro-body {
    grid-template-columns: 1fr;
    gap: 14px;
    margin-top: 9cqw;
  }
  .intro-body p {
    max-width: 38ch;
  }
  .social {
    margin-top: 0.7rem;
    gap: 1.25rem;
  }
  .desk {
    width: min(77%, 335px);
    margin-top: 6px;
  }
  .project-line {
    grid-template-columns: 0 23% 1fr 10%;
    grid-template-rows: auto auto;
    row-gap: 0.44rem;
    padding-block: 1.25rem;
  }
  .project-line .eyebrow,
  .product-index span {
    display: none;
  }
  .project-line h3 {
    grid-column: 3;
    align-self: end;
    font-size: clamp(1.45rem, 5.65vw, 2rem);
    margin-right: 0.15em;
  }
  .project-line svg {
    grid-column: 2;
    grid-row: span 2;
    width: 84%;
  }
  .sector {
    grid-column: 3;
    align-self: start;
    font-size: 0.94rem;
    color: var(--color-muted);
  }
  .out {
    grid-column: 4;
    grid-row: 1/3;
  }
  .about {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
@media (max-width: 525px) {
  h1 {
    font-size: 29cqw;
    line-height: 0.77;
  }
  h1 em {
    display: block;
    margin-left: 0.5em;
  }
  .emphasis {
    left: 58%;
    width: 11%;
    top: -6%;
  }
  .underline-ink {
    top: 102%;
    width: 66%;
    left: 17%;
  }
  .intro-body {
    margin-top: 14cqw;
  }
}
@media (max-width: 360px) {
  .social {
    gap: 0.8rem;
    font-size: 0.875rem;
  }
}
</style>
