<script setup lang="ts">
import { workExperiences } from '~/data/portfolio'

defineProps<{ night: boolean }>()
defineEmits<{ night: [] }>()

const stops = [
  {
    slug: 'oripan',
    period: '2019 — 2022',
    text: 'Ho portato sul web software per la produzione e riprogettato la gestione del magazzino per i palmari con lettore di codici a barre.'
  },
  {
    slug: 'cving',
    period: '2022 — 2026',
    text: 'Ho sviluppato le piattaforme per candidati e recruiter, incluso il sistema per fare videocolloqui direttamente nel browser.'
  },
  {
    slug: 'daze',
    period: '2026 — oggi',
    text: 'Sviluppo le interfacce in React e le API in .NET per le piattaforme di gestione della ricarica dei veicoli elettrici.'
  }
].map((stop) => ({
  ...stop,
  job: workExperiences.find((item) => item.company.name.toLowerCase() === stop.slug)!
}))

const track = ref<HTMLElement>()
const stage = ref<HTMLElement>()
const mounted = useMounted()
const narrow = useMediaQuery('(max-width:720px)')
const compact = computed(() => mounted.value && narrow.value)
const manual = useMediaQuery('(prefers-reduced-motion: reduce), (max-height:590px)')
const progress = ref(0)
const selected = computed(() => Math.round(progress.value * (stops.length - 1)))
const current = computed(() => stops[selected.value]!)
const cable = computed(() =>
  compact.value
    ? { start: 325, slope: 0.2, from: 24, to: 82 }
    : { start: 463, slope: 0.47, from: 46, to: 86 }
)
const position = computed(() => {
  const { start, slope, from, to } = cable.value
  const x = from + (to - from) * progress.value
  const y = ((start - slope * x * 10) / 510) * 100
  return { transform: `translate3d(${x}%,${y}%,0)` }
})

function measure() {
  if (!track.value || !stage.value) return
  const rect = track.value.getBoundingClientRect()
  return { start: rect.top, distance: rect.height - stage.value.offsetHeight }
}
function sync() {
  if (manual.value) return
  const span = measure()
  if (span && span.distance > 0)
    progress.value = Math.min(1, Math.max(0, -span.start / span.distance))
}
function goTo(i: number) {
  const next = i / (stops.length - 1)
  const span = measure()
  if (manual.value || !span || span.distance <= 0) {
    progress.value = next
    return
  }
  window.scrollTo({ top: window.scrollY + span.start + span.distance * next, behavior: 'smooth' })
}
useEventListener('scroll', sync, { passive: true })
useResizeObserver(track, sync)
onMounted(() => {
  const stop = stops.findIndex((item) => '#' + item.slug === window.location.hash)
  if (manual.value && stop >= 0) goTo(stop)
  else sync()
})
</script>
<template>
  <section
    id="experience"
    ref="track"
    class="ride"
    :class="{ night }"
    aria-label="Esperienze lavorative"
  >
    <span
      v-for="(stop, i) in stops"
      :id="stop.slug"
      :key="stop.slug"
      class="waypoint"
      :style="{ top: i * 75 + 'svh' }"
    ></span>
    <div ref="stage" class="station">
      <div class="sky">
        <AlpineView
          class="landscape"
          :style="{ '--glide': progress * 46 + 'px' }"
          aria-hidden="true"
        />
        <div v-if="night" class="snow" aria-hidden="true">
          <i
            v-for="i in 28"
            :key="i"
            :style="{
              left: ((i * 43) % 100) + '%',
              animationDelay: -((i * 7) % 13) + 's',
              animationDuration: 10 + (i % 6) + 's'
            }"
          ></i>
        </div>
        <svg class="wire" viewBox="0 0 1000 510" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="#0f2c42">
            <line
              v-for="(width, i) in [3.3, 1.35]"
              :key="i"
              x1="0"
              x2="1000"
              :y1.attr="cable.start + i * 9"
              :y2.attr="cable.start + i * 9 - 1000 * cable.slope"
              :stroke-width="width"
            />
            <g v-if="!compact" fill="none" transform="translate(234 353)">
              <path d="M-30 14 29-14M-3 3 -32 160M4 7 35 160" stroke-width="5" />
              <path
                d="M-24 12-6 28 24-11M-8 39 15 71-23 108 30 142M9 34-17 72 24 110-28 145"
                stroke-width="2.5"
              />
            </g>
          </g>
        </svg>
        <div class="carriage" :style="position">
          <button
            type="button"
            class="cab"
            :aria-label="'Vai a ' + stops[(selected + 1) % stops.length]!.job.company.name"
            @click="goTo((selected + 1) % stops.length)"
          >
            <CableCabin :stop="selected" aria-hidden="true" />
          </button>
        </div>
        <div class="ride-title">
          <h2 class="eyebrow">Percorso lavorativo</h2>
          <div :key="current.slug" class="station-name">
            {{ current.job.company.name }}<span>.</span>
          </div>
          <p>{{ current.period }}</p>
        </div>
        <button
          type="button"
          class="summit"
          :aria-label="night ? 'Viaggio di giorno' : 'Viaggio di notte'"
          :aria-pressed="night"
          @click="$emit('night')"
        >
          <Icon :name="night ? 'lucide:sun' : 'lucide:moon'" />
        </button>
      </div>
      <div class="platform shell">
        <div aria-live="polite">
          <NuxtLink class="role text-link" :to="'/experiences/' + current.slug"
            >{{ current.job.title }} <Icon name="lucide:arrow-up-right"
          /></NuxtLink>
          <p>{{ current.text }}</p>
        </div>
        <div class="stations" aria-label="Seleziona un’esperienza">
          <button
            v-for="(stop, i) in stops"
            :key="stop.slug"
            type="button"
            :aria-pressed="selected === i"
            @click="goTo(i)"
          >
            {{ stop.job.company.name }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.ride {
  height: 250svh;
  position: relative;
  background: var(--color-bg);
}
.waypoint {
  position: absolute;
  left: 0;
}
.station {
  height: 100svh;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  border-bottom: 1px solid var(--color-border);
}
.sky {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  flex: 1;
  container-type: size;
  color: #102e47;
  background: linear-gradient(#96cff3, #e0f1f3 64%, #ffedc8);
}
.sky::before {
  content: '';
  position: absolute;
  left: 84%;
  top: 37%;
  transform: translate(-50%, -50%);
  width: min(16cqw, 30cqh);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffeca8;
}
.night .sky {
  background: linear-gradient(#0b1937, #263e71 70%, #6994bc);
}
.night .sky::before {
  background: radial-gradient(circle at 30% 29%, transparent 57%, #fff2c2 58%);
  filter: drop-shadow(0 0 12px #fff2c244);
}
.night .wire {
  filter: drop-shadow(0 1px 0 #86a6cb80);
}
.night .landscape {
  filter: brightness(0.79);
}
.night .cab {
  filter: drop-shadow(0 0 8px #f7dd8733);
}
.sky::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.2;
  mix-blend-mode: soft-light;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='144' height='144'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect filter='url(%23n)' width='144' height='144'/%3E%3C/svg%3E");
}
.landscape,
.wire,
.carriage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  max-width: none;
}
.snow {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.snow i {
  position: absolute;
  top: -8px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #fff;
  animation: snowfall linear infinite;
}
.snow i:nth-child(3n) {
  width: 5px;
  height: 5px;
}
@keyframes snowfall {
  0% {
    opacity: 0;
  }
  20% {
    opacity: 0.55;
  }
  50% {
    transform: translate(1.7cqw, 52cqh);
  }
  100% {
    opacity: 0;
    transform: translate(-1cqw, 100cqh);
  }
}
.carriage {
  will-change: transform;
}
.cab {
  display: block;
  width: min(18cqw, 35cqh);
  pointer-events: auto;
  transform: translateX(-50%);
  transform-origin: 50% 0;
  transition: rotate 0.38s cubic-bezier(0.24, 1.65, 0.43, 1);
}
.cab:hover {
  rotate: 3deg;
}
.ride-title {
  position: absolute;
  left: 6.5%;
  top: 13%;
  transition: color 0.4s;
}
.night .sky {
  color: #fff3d2;
}
.ride-title p {
  font-size: clamp(1.05rem, 2cqw, 2rem);
  font-weight: 500;
  letter-spacing: -0.04em;
}
.station-name {
  font-weight: 700;
  letter-spacing: -0.058em;
  font-size: min(11.25cqw, 23cqh);
  line-height: 1;
  margin: 0.15em 0 0.1em -0.053em;
  animation: station-in 0.25s ease-out;
}
.station-name span {
  color: #ff4c24;
}
@keyframes station-in {
  from {
    transform: translateY(0.075em);
    opacity: 0.45;
  }
}
.summit {
  position: absolute;
  right: 4%;
  top: 14%;
  border: 1px solid currentColor;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 1.3rem;
  transition: transform 0.3s;
}
.summit:hover {
  transform: rotate(22deg);
}
.platform {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  align-items: center;
  gap: 7%;
  padding-block: clamp(1.3rem, 4.2svh, 3.8rem);
  flex: none;
}
.role {
  font-size: clamp(1.48rem, 2.4vw, 2.2rem);
  font-weight: 550;
  letter-spacing: -0.048em;
  gap: 0.24em;
  line-height: 1.02;
}
.role :deep(.iconify) {
  color: var(--color-accent);
  flex-shrink: 0;
}
.platform p {
  font-size: clamp(1rem, 1.27vw, 1.19rem);
  max-width: 65ch;
  color: var(--color-muted);
  line-height: 1.42;
  letter-spacing: -0.02em;
  margin-top: 0.4em;
  min-height: 4.26em;
}
.stations {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  isolation: isolate;
}
.stations::before {
  content: '';
  position: absolute;
  inset: 12px 27px auto;
  height: 1.5px;
  background: #a3a4a1;
  z-index: -1;
}
.stations button {
  display: grid;
  justify-items: center;
  gap: 0.65rem;
  min-width: 60px;
  font-size: clamp(0.95rem, 1.4vw, 1.3rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  color: var(--color-muted);
}
.stations button::before {
  content: '';
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 50%;
  background: var(--color-bg);
  margin: 6px;
  box-shadow: 0 0 0 5px var(--color-bg);
  transition: transform 0.2s;
}
.stations button[aria-pressed='true'],
.stations button:hover {
  color: var(--color-accent);
}
.stations button[aria-pressed='true']::before {
  background: var(--color-accent);
  transform: scale(1.3);
}
@media (max-width: 720px) {
  .landscape {
    inset: auto auto 0 -43%;
    width: 153%;
    height: min(78%, 90cqw);
  }
  .sky::before {
    top: 46%;
    left: 81%;
    width: 22cqw;
  }
  .summit {
    top: 6%;
  }
  .ride-title {
    top: 7%;
    left: 5.5%;
  }
  .station-name {
    font-size: min(16cqw, 15cqh);
  }
  .ride-title p {
    font-size: 1rem;
  }
  .cab {
    width: min(32cqw, 32cqh);
  }
  .platform {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    padding-block: 1.1rem 1.7rem;
  }
  .platform p {
    font-size: 0.96rem;
    min-height: 5.7em;
  }
  .role {
    font-size: clamp(1.24rem, 5.25vw, 1.48rem);
  }
  .stations button {
    gap: 0.23rem;
  }
}
@media (prefers-reduced-motion: reduce), (max-height: 590px) {
  .ride,
  .station {
    height: auto;
  }
  .station {
    position: relative;
  }
  .sky {
    flex: none;
    height: clamp(400px, 52vw, 690px);
  }
  .waypoint {
    top: 0 !important;
  }
}
</style>
