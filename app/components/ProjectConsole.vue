<script setup lang="ts">
import { projects } from '~/data/portfolio'

const selected = useState('console-slot', () => 0)
const angle = ref(selected.value)
const current = computed(() => projects[selected.value]!)
const url = computed(() => '/projects/' + current.value.slug)
const viewer = ref<HTMLDialogElement>()
const number = (index: number) => String(index + 1).padStart(2, '0')
const counter = computed(() => number(selected.value) + ' / ' + number(projects.length - 1))

function change(step: number) {
  angle.value += step
  selected.value = ((angle.value % projects.length) + projects.length) % projects.length
}

// Clicking or dragging the dial both work. Don't step twice when releasing a drag.
let drag: { x: number; y: number } | null = null
let moved = false
function hold(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0) return
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  moved = false
  drag = { x: event.clientX, y: event.clientY }
}
function turn(event: PointerEvent) {
  if (!drag || !event.isPrimary) return
  const delta = event.clientX - drag.x + drag.y - event.clientY
  if (Math.abs(delta) < 22) return
  change(Math.sign(delta))
  drag = { x: event.clientX, y: event.clientY }
  moved = true
}
function clickDial(event: MouseEvent) {
  if (!moved || event.detail === 0) change(1)
}

// Keep vertical scrolling native. A horizontal swipe changes the selection without zooming.
let swipe: { x: number; y: number } | null = null
let swiped = false
function beginSwipe(event: PointerEvent) {
  if (!event.isPrimary || event.button !== 0) return
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  swiped = false
  swipe = { x: event.clientX, y: event.clientY }
}
function endSwipe(event: PointerEvent) {
  if (!swipe || !event.isPrimary) return
  const dx = event.clientX - swipe.x
  const dy = event.clientY - swipe.y
  swipe = null
  if (Math.abs(dx) < 38 || Math.abs(dx) < 1.5 * Math.abs(dy)) return
  swiped = true
  change(-Math.sign(dx))
}
function zoom(event: MouseEvent) {
  if (!swiped || event.detail === 0) viewer.value?.showModal()
}
</script>
<template>
  <section
    id="lab"
    class="lab"
    aria-label="Progetti personali"
    @keydown.left.prevent="change(-1)"
    @keydown.right.prevent="change(1)"
  >
    <div class="shell lab-grid">
      <div>
        <h2 class="book-title">Laboratorio<em>.</em></h2>
        <p>Esperimenti personali, giochi e piccoli strumenti. Scegline uno dalla console.</p>
        <div class="switches">
          <button
            v-for="(project, i) in projects"
            :key="project.slug"
            type="button"
            :aria-pressed="i === selected"
            @click="change(i - selected)"
          >
            <span>{{ number(i) }}</span> {{ project.title }}
          </button>
        </div>
      </div>
      <div class="device-frame" role="group" aria-label="Console dei progetti personali">
        <div class="mc-holder">
          <div
            class="mc-device"
            :style="{ '--mc-turn': (angle + 0.5) * (360 / projects.length) - 180 + 'deg' }"
          >
            <div class="mc-top">
              <b>MB<span>–</span>01</b><span class="mc-line"></span> <span class="mc-led"></span>
              <span>PERSONALI</span>
            </div>
            <div class="mc-panel">
              <div class="mc-screen">
                <button
                  type="button"
                  class="mc-preview"
                  :aria-label="'Ingrandisci anteprima di ' + current.title"
                  aria-haspopup="dialog"
                  @pointerdown="beginSwipe"
                  @pointerup="endSwipe"
                  @pointercancel="swipe = null"
                  @click="zoom"
                >
                  <img
                    v-for="(project, i) in projects"
                    :key="project.slug"
                    :src="project.image"
                    :data-project="project.slug"
                    :class="{ active: selected === i }"
                    alt=""
                    draggable="false"
                    loading="lazy"
                  />
                  <span class="mc-data" aria-hidden="true">
                    {{ counter }}
                    <span class="mc-run">
                      <i
                        v-for="(_, i) in projects"
                        :key="i"
                        :class="{ active: selected === i }"
                      ></i>
                    </span>
                  </span>
                  <span class="mc-zoom" aria-hidden="true"><Icon name="lucide:expand" /></span>
                </button>
                <NuxtLink class="mc-strip" :to="url">
                  <span class="mc-info" aria-live="polite" aria-atomic="true">
                    <b>{{ current.title }}</b>
                    <span>{{ current.description }}</span>
                  </span>
                  <span class="mc-pet" aria-hidden="true">
                    <svg
                      :key="current.slug"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      shape-rendering="crispEdges"
                    >
                      <path
                        d="M10 1h4v3h-4zM11 4h2v3h-2zM5 6h14v1H5zM4 7h2v2H4zm14 0h2v2h-2zM3 9h2v8H3zm16 0h2v8h-2zM5 17h14v2H5zM1 11h2v4H1zm20 0h2v4h-2zM7 19h2v2H7zm8 0h2v2h-2zM5 21h4v1H5zm10 0h4v1h-4z"
                      />

                      <path class="mc-eyes" d="M7 10h2v3H7zm8 0h2v3h-2z" />
                      <path v-if="selected % 2 === 0" d="M10 13h1v1h2v-1h1v2h-4z" />
                      <path v-else d="M10 14h4v2h-4z" />
                    </svg>
                  </span>
                </NuxtLink>
              </div>
              <div class="mc-dial">
                <button
                  type="button"
                  class="mc-wheel"
                  aria-label="Ruota la manopola per cambiare progetto"
                  @pointerdown="hold"
                  @pointermove="turn"
                  @lostpointercapture="drag = null"
                  @click="clickDial"
                >
                  <span></span>
                </button>
                <span>SELECT</span>
              </div>
            </div>
            <div class="mc-bottom">
              <span class="mc-speaker" aria-hidden="true"></span>
              <div class="mc-keys">
                <button type="button" aria-label="Progetto precedente" @click="change(-1)">
                  ◀
                </button>
                <button type="button" aria-label="Progetto successivo" @click="change(1)">▶</button>
                <NuxtLink class="mc-enter" :to="url" :aria-label="'Apri ' + current.title"
                  >APRI <span>↗</span></NuxtLink
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <dialog
      ref="viewer"
      class="viewer"
      aria-label="Anteprime del Laboratorio"
      @click.self="viewer?.close()"
    >
      <div class="viewer-shell">
        <div class="viewer-top">
          <span>{{ counter }}</span>
          <h3 aria-live="polite">{{ current.title }}</h3>
          <button type="button" aria-label="Chiudi anteprima" @click="viewer?.close()">
            <Icon name="lucide:x" />
          </button>
        </div>
        <img
          :key="current.slug"
          :src="current.image"
          :alt="'Anteprima di ' + current.title"
          draggable="false"
          loading="lazy"
          @pointerdown="beginSwipe"
          @pointerup="endSwipe"
          @pointercancel="swipe = null"
        />
        <div class="viewer-controls">
          <button type="button" aria-label="Progetto precedente" @click="change(-1)">
            <Icon name="lucide:arrow-left" />
          </button>
          <NuxtLink :to="url">Apri progetto <Icon name="lucide:arrow-up-right" /></NuxtLink>
          <button type="button" aria-label="Progetto successivo" @click="change(1)">
            <Icon name="lucide:arrow-right" />
          </button>
        </div>
      </div>
    </dialog>
  </section>
</template>
<style scoped>
.lab {
  --m-accent: #ff6532;
  --mc-abs: #e7e5d8;
  --mc-screen: #c3fd96;
  --mc-type: #272824;
  background: radial-gradient(ellipse at 68% 46%, #444641, transparent 58%), #202222;
  color: #faf8ed;
  padding-block: clamp(5rem, 9vw, 10rem);
}
.lab-grid {
  display: grid;
  grid-template-columns: 32% 1fr;
  align-items: center;
}
h2 {
  font-size: clamp(3rem, 5.2vw, 5rem);
}
h2 em {
  color: var(--m-accent);
}
p {
  font-size: clamp(1rem, 1.25vw, 1.2rem);
  line-height: 1.45;
  letter-spacing: -0.02em;
  color: #d4d5d0;
  margin-top: 1.2rem;
  max-width: 31ch;
}
.switches {
  margin-top: 2rem;
  display: grid;
  justify-items: start;
}
.switches button {
  line-height: 2.55;
  display: flex;
  align-items: center;
  gap: 1.3rem;
  letter-spacing: -0.025em;
  font-size: clamp(1rem, 1.26vw, 1.2rem);
  color: #c3c4c0;
  transition: color 0.2s;
}
.switches button span {
  font: 400 12px var(--font-mono);
  opacity: 0.88;
}
.switches button[aria-pressed='true'],
.switches button:hover {
  color: var(--mc-screen);
}
.switches button[aria-pressed='true']::after {
  content: '';
  width: 6px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
}
.device-frame {
  container-type: inline-size;
}
.mc-screen,
.mc-keys a,
.mc-keys button,
.mc-wheel {
  line-height: 1.2;
  font-family: inherit;
  text-align: left;
}
.mc-wheel {
  touch-action: none;
  cursor: grab;
}
.mc-wheel:active {
  cursor: grabbing;
}
.mc-pet svg {
  display: block;
  width: 100%;
}
.mc-keys a {
  font-weight: 700;
}
.lab :focus-visible {
  outline: 3px solid #6099ff;
}
.mc-holder {
  flex: 1;
  display: grid;
  place-items: center;
}
.mc-device {
  width: 72cqw;
  font-size: 1cqw;
  position: relative;
  isolation: isolate;
  transform: rotate(-3.5deg) translateY(-0.8em);
  padding: 2.75em 3.2em 3.3em;
  border-radius: 4.15em;
  color: var(--mc-type);
  background: linear-gradient(116deg, #f7f5e9 0%, var(--mc-abs) 32%, #dedbce 90%, #d1cebd 100%);
  box-shadow:
    inset 0.15em 0.22em 0.28em #fffffbd9,
    inset -0.17em -0.23em 0.23em #77726266,
    0 0.42em 0.05em #b8b5a7,
    0 0.65em 0.09em #8b887c,
    0 0.85em 0.11em #393837,
    0 1.13em 0.14em #868474,
    0 1.45em 0.2em #625f55,
    0.1em 1.7em 0.5em #0009,
    0.4em 2em 1.7em #0009,
    1.4em 3.3em 4.7em #0008;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.mc-device::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  opacity: 0.19;
  pointer-events: none;
  mix-blend-mode: soft-light;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='125' height='125'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect filter='url(%23n)' width='125' height='125' opacity='1'/%3E%3C/svg%3E");
}
.mc-top {
  display: flex;
  align-items: center;
  gap: 1em;
  font-size: max(1.35em, 10px);
  line-height: 1;
  letter-spacing: 0.04em;
  margin-bottom: 1.6em;
}
.mc-top b {
  font-size: 1.6em;
  font-weight: 800;
  letter-spacing: -0.065em;
  font-style: italic;
}
.mc-top b span {
  margin: 0 0.06em;
}
.mc-line {
  height: 1px;
  flex: 1;
  background: #35352955;
  box-shadow: 0 1px #fff9;
}
.mc-led {
  margin-right: -0.45em;
  width: 0.8em;
  height: 0.8em;
  background: #fa5024;
  border-radius: 100%;
  box-shadow:
    inset 0 0.11em 0.18em #ad2913,
    0 1px 2px white,
    0 0 0.6em #fd7b3b;
}
.mc-panel {
  display: flex;
  gap: 3em;
  align-items: center;
}
.mc-screen {
  width: 46em;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  isolation: isolate;
  letter-spacing: -0.03em;
  overflow: hidden;
  border: 0.9em solid #32342f;
  border-radius: 2.2em;
  color: var(--mc-screen);
  background: linear-gradient(155deg, #3b4e43 2%, #14231e 41%, #21352d 90%);
  box-shadow:
    0 -0.27em 0.26em #655f4e,
    0 0.33em 0.1em #fffdf7,
    inset 0.15em 0.4em 1.2em #090b09;
  text-shadow: 0 0 1.2em #a1ff7147;
}
/* A single pane of glass over the colour display and phosphor readout. */
.mc-screen::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: 1.25em;
  box-shadow: inset 0.1em 0.35em 0.85em #090b09bb;
  background:
    linear-gradient(#0000 55%, #090f0e14 55%) 0 0/100% 3px,
    linear-gradient(159deg, #ffffff12 26%, transparent 26.3%);
}
.mc-screen :focus-visible {
  outline-offset: -4px;
}
.mc-preview,
.viewer img {
  touch-action: pan-y pinch-zoom;
  user-select: none;
}
.mc-preview {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  overflow: hidden;
  padding: 1.25em;
  width: 100%;
  aspect-ratio: 1.8;
  cursor: zoom-in;
  background: #192824;
}
.mc-preview img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.18s;
  pointer-events: none;
}
.mc-preview img[data-project='pixellini-sbarazzini'] {
  object-position: 50% 59%;
}
.mc-preview img[data-project='carai'] {
  object-position: 50% 78%;
}
.mc-preview img[data-project='drinkando'] {
  object-fit: contain;
  background: #374151;
}
.mc-preview img.active {
  opacity: 1;
  animation: tune-in 0.27s ease-out;
}
@keyframes tune-in {
  from {
    transform: scale(1.05) translateY(-2%);
    filter: brightness(1.32);
  }
  to {
    transform: none;
    filter: none;
  }
}
.mc-data,
.mc-zoom {
  position: relative;
  background: #0e201bee;
  border-radius: 0.45em;
}
.mc-data {
  display: flex;
  align-items: center;
  gap: 0.8em;
  padding: 0.6em 0.8em;
  font: 500 max(1.28em, 10px)/1 var(--font-mono);
  letter-spacing: 0.01em;
}
.mc-zoom {
  display: grid;
  place-items: center;
  font-size: max(1.8em, 14px);
  width: 1.65em;
  height: 1.65em;
  transition:
    color 0.2s,
    background 0.2s;
}
.mc-preview:is(:hover, :focus-visible) .mc-zoom {
  color: #0e201b;
  background: var(--mc-screen);
}
.mc-run {
  display: flex;
  gap: 0.22em;
}
.mc-run i {
  background: currentColor;
  height: 0.8em;
  width: 0.28em;
  opacity: 0.3;
}
.mc-run .active {
  opacity: 1;
  box-shadow: 0 0 0.55em currentColor;
}
.mc-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 9.25em;
  padding: 1.4em 1.9em;
  border-top: 1px solid #c3fd9659;
}
.mc-info {
  display: flex;
  flex-direction: column;
  line-height: 1.12;
  gap: 0.45em;
}
.mc-info b {
  font-size: max(3.28em, 17px);
  font-weight: 500;
  letter-spacing: -0.05em;
}
.mc-info span {
  font-size: max(1.64em, 12px);
  letter-spacing: -0.02em;
  font-weight: 450;
  color: #dbf0d7;
}
.mc-pet {
  flex: 0 0 6em;
  filter: drop-shadow(0 0 4px #b5fb6d47);
  transition: transform 0.35s cubic-bezier(0.32, 1.8, 0.51, 1);
}
.mc-screen:hover .mc-pet {
  transform: translateY(-0.45em) rotate(6deg);
}
.mc-eyes {
  transform-origin: center;
  animation: blink 0.28s steps(2);
}
@keyframes blink {
  45% {
    transform: scaleY(0.33);
  }
}
.mc-dial {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1em;
}
.mc-dial::before {
  content: '';
  position: absolute;
  width: 16em;
  height: 16em;
  top: -0.5em;
  border-radius: 50%;
  background: repeating-conic-gradient(#4c4a3e 0deg 1.3deg, transparent 1.3deg 12deg);
  mask-image: radial-gradient(closest-side, transparent 89%, #000 90%);
  clip-path: polygon(0 0, 100% 0, 100% 100%, 74% 100%, 50% 59%, 28% 100%, 0 100%);
}
.mc-dial > span {
  font-size: max(1.25em, 9px);
  font-weight: 650;
  letter-spacing: 0.035em;
}
.mc-wheel {
  position: relative;
  width: 13.6em;
  height: 13.6em;
  margin-top: 0.7em;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: repeating-conic-gradient(#171715 0 1.35deg, #3b3a36 1.7deg 3deg);
  box-shadow:
    0 0.5em 0.3em #171613,
    0 0.85em 0.55em #1917126b,
    0.35em 1.35em 1em #48453b77,
    0.12em 0.26em 0.15em #4b493c,
    -0.16em -0.27em 0.24em #f7f3ed;
}
.mc-wheel span {
  width: 91%;
  height: 91%;
  display: block;
  position: relative;
  border-radius: 50%;
  background: linear-gradient(127deg, #4c4c48, #222220 80%);
  box-shadow:
    inset 0.04em 0.14em 0.14em #ffffff5c,
    0 0.2em 0.22em #0e0e0c;
}
.mc-wheel span::before {
  content: '';
  position: absolute;
  inset: 0;
  transform: rotate(var(--mc-turn, -45deg));
  transition: transform 0.38s cubic-bezier(0.3, 1.35, 0.44, 1);
  background: linear-gradient(var(--m-accent), var(--m-accent)) center 0.5em/0.65em 2.75em no-repeat;
}
.mc-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2.7em;
}
.mc-speaker {
  width: 21.6em;
  height: 5.6em;
  background: radial-gradient(circle, #26251f 22%, #625f50 29%, #fff7e2 34%, transparent 40%) 0
    0/1.2em 1.4em;
  opacity: 0.92;
}
.mc-keys {
  display: flex;
  gap: 0.8em;
  border-radius: 1.75em;
  padding: 0.6em 0.7em 1.1em;
  background: #58544a;
  box-shadow:
    inset 0 0.3em 0.6em #211f1a,
    inset 0 -0.3em 0.4em #898479,
    0 0.24em 0.2em #fff9;
}
.mc-keys :is(button, a) {
  width: 5.6em;
  height: 3.3em;
  border-radius: 0.72em;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(#f6f6ed, #d1d1c6);
  font-size: 1.78em;
  line-height: 1;
  box-shadow:
    inset 1px 1px 1px #ffffffca,
    0 0.18em #a6a599,
    0 0.3em #757369,
    0 0.4em 0.17em #1119;
  transition: transform 0.1s;
}
.mc-keys .mc-enter {
  width: 8em;
  background: linear-gradient(#ff814c, var(--m-accent) 68%);
  color: #2e2119;
  gap: 0.5em;
  letter-spacing: 0.02em;
  box-shadow:
    inset 1px 1px 1px #ffae83,
    0 0.18em #c4401d,
    0 0.3em #7d3020,
    0 0.4em 0.17em #1119;
}
.mc-enter span {
  font-size: 1.3em;
}
.mc-keys :is(button, a):active {
  transform: translateY(0.25em);
  box-shadow: inset 0 2px 6px #0002;
}

.viewer {
  margin: auto;
  width: min(94vw, 1040px);
  max-height: 96dvh;
  border-radius: 18px;
  background: #16211e;
  color: #faf8ed;
  box-shadow: 0 24px 80px #0008;
}
.viewer::backdrop {
  background: #101413c9;
  backdrop-filter: blur(7px);
}
:global(html:has(.viewer[open])) {
  overflow: hidden;
}
.viewer-shell {
  padding: 0.5rem;
}
.viewer-top,
.viewer-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.viewer-top {
  padding: 0 0 0.5rem 0.75rem;
}
.viewer-top > span {
  font: 500 0.8rem var(--font-mono);
  color: var(--mc-screen);
  flex-shrink: 0;
}
.viewer-top h3 {
  flex: 1;
  font-size: clamp(1.1rem, 3vw, 1.6rem);
  line-height: 1.1;
}
.viewer img {
  height: min(94vw, 72dvh, calc(96dvh - 9rem));
  width: 100%;
  background: #101514;
  object-fit: contain;
  border-radius: 10px;
}
.viewer-controls {
  padding-block-start: 0.5rem;
}
.viewer a,
.viewer button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4em;
  min-height: 44px;
  min-width: 44px;
  border-radius: 8px;
  transition: background-color 0.2s;
}
.viewer button {
  font-size: 1.4rem;
}
.viewer a {
  color: var(--mc-screen);
  padding-inline: 0.75rem;
}
.viewer :is(a, button):hover {
  background: #ffffff19;
}
@container (max-width:600px) {
  .mc-device {
    width: 88cqw;
    padding: 4.5em 4.5em 6.5em;
    border-radius: 7em;
    font-size: 1cqw;
  }
  .mc-top {
    font-size: max(2.65em, 10px);
    margin-bottom: 1.25em;
  }
  .mc-panel {
    display: block;
    position: relative;
  }
  .mc-screen {
    width: 100%;
    font-size: 1.72em;
  }
  .mc-strip {
    min-height: max(9.8em, 60px);
  }
  .mc-info span {
    font-size: max(1.9em, 12px);
  }
  .mc-dial {
    position: absolute;
    left: 1em;
    top: calc(100% + 4em);
    font-size: 1.45em;
  }
  .mc-dial > span {
    margin-top: 0.25em;
    font-size: max(1.6em, 9px);
  }
  .mc-bottom {
    margin-top: 5em;
    justify-content: flex-end;
  }
  .mc-speaker {
    display: none;
  }
  .mc-keys {
    font-size: 1.72em;
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 26em;
    padding: 0.9em 0.9em 1.5em;
    gap: 1.2em 0.9em;
  }
  .mc-keys :is(button, a) {
    width: auto;
    height: max(3.2em, 44px);
    font-size: 2em;
  }
  .mc-keys .mc-enter {
    width: auto;
    grid-column: span 2;
  }
}
@container (min-width:601px) {
  .mc-device {
    font-size: 1.24cqw;
    width: 89.28cqw;
  }
}
@media (max-width: 1030px) {
  .lab-grid {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.7rem;
  }
  h2 {
    font-size: clamp(3.2rem, 10vw, 5rem);
  }
  .switches {
    display: none;
  }
  p {
    margin-inline: auto;
  }
  .device-frame {
    width: min(100%, 760px);
    margin: auto;
  }
}
@media (max-width: 690px) {
  .device-frame {
    width: 100vw;
    margin-inline: -5.5vw;
  }
}
</style>
