<script setup lang="ts">
const clicks = ref(0)
const eye = ref({ x: 0, y: 0 })
const phrases = ['miao!', 'git push', 'purr request', 'sudo miao']
const cat = ref<HTMLElement>()
const prefersReduced = usePreferredReducedMotion()
const visible = useElementVisibility(cat)
const seconds = ref(0)
const { pause, resume } = useRafFn(
  ({ delta }) => {
    seconds.value = (seconds.value + Math.min(delta, 80) / 1000) % 14
  },
  { immediate: false, fpsLimit: 30 }
)
watchEffect(() => {
  if (prefersReduced.value === 'reduce') seconds.value = 0
  if (visible.value && prefersReduced.value !== 'reduce') resume()
  else pause()
})

// Keep the paw attached to the handle while the cup pivots around its lip.
function poseAt(t: number) {
  function ease(start: number, end: number) {
    const u = Math.max(0, Math.min(1, (t - start) / (end - start)))
    return u * u * (3 - 2 * u)
  }
  const look = ease(3.75, 4.42) - ease(7.42, 8)
  const reach = ease(4, 4.5) - ease(7.4, 7.93)
  const lift = ease(4.55, 5.32) - ease(6.65, 7.36)
  const sip = ease(5.3, 5.86) - ease(6.21, 6.7)
  const cupX = 108 + 93 * lift
  const cupY = 151 - 41 * lift - 42 * lift * (1 - lift) - 3 * sip
  const tilt = 5 * lift + 14 * sip
  const angle = (tilt * Math.PI) / 180
  const gripX = cupX + 13 * Math.cos(angle) - 16 * Math.sin(angle)
  const gripY = cupY + 13 * Math.sin(angle) + 16 * Math.cos(angle)

  // Alternate paws in short bursts, then let both paws rest before the next task.
  const phase = (t * 2 * Math.PI) / 14
  const typing =
    1 -
    (ease(3.55, 3.78) - ease(7.94, 8.13)) -
    (ease(1.7, 1.9) - ease(2.28, 2.45)) -
    (ease(10.47, 10.74) - ease(11.45, 11.63))
  const beat = typing * Math.sin(phase * 37 + 0.6 * Math.sin(phase * 9))
  const pawX = (202 + typing * 3 * Math.sin(phase * 8)) * (1 - reach) + gripX * reach
  const pawY =
    (164 - 10 * Math.max(0, beat)) * (1 - reach) + gripY * reach - 54 * reach * (1 - reach)
  const blink = (at: number) => ease(at, at + 0.09) - ease(at + 0.11, at + 0.2)
  const closed = ease(5.05, 5.32) - ease(6.69, 6.98) + blink(1.95) + blink(8.65) + blink(11)
  const nod = 1.4 * Math.sin(phase * 6) * typing + 6 * look - 2 * sip

  return {
    head: `translate(${-14 * look} ${nod}) rotate(${8 * look - 5 * sip} 207 131)`,
    face: `translate(${-16 * look} ${3 * (look - lift)})`,
    eyes: `translate(0 ${83 * closed}) scale(1 ${1 - closed})`,
    closed,
    look,
    farPaw: `translate(0 ${10 * Math.min(0, beat)})`,
    arm: `M166 155Q${158 + 14 * reach} ${166 - 2 * lift} ${pawX} ${pawY}`,
    paw: `translate(${pawX} ${pawY}) rotate(${tilt})`,
    cup: `translate(${cupX} ${cupY}) rotate(${tilt})`,
    steam: 1 - lift,
    heart: ease(6.05, 6.36) - ease(6.9, 7.36),
    rise: `translate(0 ${-17 * ease(6, 6.5) - 13 * ease(6.7, 7.4)})`
  }
}
const pose = computed(() => poseAt(seconds.value))
const onBreak = computed(() => seconds.value >= 3.55 && seconds.value < 8.13)

function offerCoffee() {
  if (!onBreak.value) seconds.value = 3.55
}

const { stop, start } = useTimeoutFn(
  () => {
    clicks.value = 0
  },
  2500,
  { immediate: false }
)
function tap() {
  clicks.value++
  start()
}
onBeforeUnmount(stop)
useEventListener('pointermove', (e: PointerEvent) => {
  if (
    !cat.value ||
    !visible.value ||
    e.pointerType !== 'mouse' ||
    prefersReduced.value === 'reduce'
  )
    return
  const rect = cat.value.getBoundingClientRect()
  eye.value = {
    x: Math.max(-2, Math.min(2, (e.clientX - rect.x - rect.width * 0.48) / 90)),
    y: Math.max(-2, Math.min(2, (e.clientY - rect.y - rect.height * 0.42) / 75))
  }
})
</script>
<template>
  <div ref="cat" class="cat" :class="{ 'is-paused': !visible }">
    <button class="pet" type="button" aria-label="Fai le coccole al gatto" @click="tap" />
    <button
      class="coffee"
      type="button"
      aria-label="Offri un caffè al gatto"
      :aria-disabled="onBreak"
      @click="offerCoffee"
    />
    <svg
      viewBox="0 0 442 218"
      fill="none"
      stroke="currentColor"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M10 185q197-5 361 1m-47 6 102-2M99 193l111 1" stroke-width="2.7" />
      <g class="tail">
        <path
          d="M171 180C84 197 8 166 26 86c8-36 56-35 56 0 0 14-20 14-21 1-3-16-21-6-16 25q9 52 122 43"
          fill="var(--color-bg)"
        />
        <path
          d="M61 86l20-4q2 15-10 14-9 0-10-10M36 71l10 12-3 6-13-10M25 102l19-2v7l-21 3M32 137l16-12 5 6-18 12"
          fill="currentColor"
          stroke-width="1.5"
        />
      </g>
      <path fill="var(--color-bg)" d="M141 183c-13-26 7-65 41-72 38-9 85 10 92 69Z" />
      <path d="M181 174l39-20 57 1 68 18-4 11H188Z" fill="var(--color-bg)" />
      <path d="M183 174h55m-30-10h8m6-1h8m-31 6h8m6 0h8m6 0h8" stroke-width="2.8" />
      <g :transform.attr="pose.farPaw">
        <path d="M206 144q11 2 22-1c15-4 24 11 14 16q-13 6-33 0" fill="var(--color-bg)" />
        <path d="M228 161q-3-4 0-8m8 7q-2-5 1-7" stroke-width="3" />
      </g>
      <g :transform.attr="pose.head">
        <g class="head">
          <path
            fill="var(--color-bg)"
            d="M149 76q-3-17 1-52 2-7 8-3l29 23q22-7 40-3l34-26q6-4 8 2l2 50c15 22 3 62-37 67-46 6-102-2-96-41q2-9 11-17Z"
          />
          <path
            d="M149 76q-2-36 3-56l36 24-11 13-7-2q-3 15-21 21Zm76-34 38-29 6 3 2 52q-15-1-26-12l-2 5Z"
            fill="currentColor"
            stroke="none"
          />
          <path d="m156 32 12 12-10 5Zm105-4 1 19-11-8Z" fill="var(--color-bg)" stroke="none" />
          <g :transform.attr="pose.face">
            <g class="cat-eyes">
              <g :transform.attr="pose.eyes">
                <g
                  :transform.attr="`translate(${eye.x * (1 - pose.look) - 3 * pose.look} ${eye.y * (1 - pose.look) + 2 * pose.look})`"
                  fill="currentColor"
                  stroke="none"
                >
                  <ellipse cx="198" cy="84" rx="6.4" ry="9" />
                  <ellipse cx="244" cy="82" rx="6.1" ry="8.6" />
                </g>
              </g>
              <path :opacity="pose.closed" d="M190 85q8-10 16-1m30-2q8-10 16-1" />
              <path d="M188 67q6-5 13-3m35-2q8-2 13 3" stroke-width="3" />
            </g>
            <path d="m216 93 9-1-4 5Z" fill="currentColor" />
            <path d="M221 97c0 11-12 13-15 5m15-5q10 16 17 2" stroke-width="3.3" />
            <path d="m185 100-4 6m12-6-4 6m60-9-3 6m9-7-3 6" stroke-width="2.5" />
          </g>
          <path
            d="M165 92l-36-9m32 18-39 1m42 7-26 9m122-29 30-10m-29 18 31-2m-30 9 23 6"
            stroke-width="3.3"
          />
        </g>
      </g>
      <g :opacity="pose.heart" :transform.attr="pose.rise">
        <path
          d="M299 68c-7-14-27-6-13 9l13 11c5-7 23-22 13-27q-7-4-13 7Z"
          fill="currentColor"
          stroke-width="2"
        />
        <path d="M319 54l5-8m3 17 8-2" stroke-width="3" />
      </g>
      <g :transform.attr="pose.cup">
        <path d="M-2 7C22-9 28 24-3 26" fill="var(--color-bg)" />
      </g>
      <g class="paw">
        <path :d="pose.arm" stroke-width="28" />
        <path :d="pose.arm" stroke="var(--color-bg)" stroke-width="20" />
        <path
          :opacity="1 - pose.look"
          d="M155 150q2-6 8-7"
          stroke="var(--color-bg)"
          stroke-width="7"
        />
        <g :transform.attr="pose.paw">
          <path d="M-2 11q-5-4-2-9m10 8q-5-5-1-9" stroke-width="3" />
        </g>
      </g>
      <g :transform.attr="pose.cup">
        <path d="M-36 31q-6-5-6-31l42 1q-2 31-7 30Z" fill="var(--color-bg)" />
        <path d="M-40 7h38m-33 10h10m-10 5h7" stroke-width="3" />
        <g :opacity="pose.steam">
          <path class="steam" d="M-31-10c10-9-10-12 0-22" stroke-width="3" />
          <path class="steam" d="M-16-11c-6-8 9-10 3-22" stroke-width="3" />
        </g>
      </g>
      <path class="spark" d="M56 148l-8-4m15-3-4-10" stroke-width="3" />
      <path d="m239 172 23-68q2-7 8-7l104-5q8-1 6 8l-24 77-116 1Z" fill="var(--color-bg)" />
      <path d="m237 174 118-2 1 8q-2 4-11 4H231q-9-1-6-10Z" fill="var(--color-bg)" />
      <path d="m248 166 20-61 99-5m-32 69 21-1 22-68" stroke-width="2.5" />
      <path d="m301 126-11 8 9 6m16-14 10 6-11 7m-2-18-9 23" stroke-width="3.5" />
      <path d="m378 77 10-17m-3 24 20-9m-17 17 11 2" class="rays" />
      <path d="M28 178H17m364-7h25" stroke-width="2.6" />
    </svg>
    <span aria-live="polite"
      ><span v-if="clicks" :key="clicks" class="mew">{{
        phrases[(clicks - 1) % phrases.length]
      }}</span></span
    >
  </div>
</template>
<style scoped>
.cat {
  display: block;
  color: var(--color-accent);
  position: relative;
}
.pet {
  position: absolute;
  inset: 0;
  cursor: grab;
}
.pet:active {
  cursor: grabbing;
}
.coffee {
  display: none;
  position: absolute;
  left: 13%;
  top: 57%;
  width: 17%;
  height: 30%;
  border-radius: 40%;
}
.coffee[aria-disabled='true'] {
  pointer-events: none;
}
.spark {
  opacity: 0;
  transition: opacity 0.18s;
}
svg {
  width: 100%;
  overflow: visible;
  pointer-events: none;
}
.head,
.tail,
.cat-eyes,
.rays {
  transform-box: fill-box;
  transform-origin: 50% 90%;
  transition: transform 0.34s cubic-bezier(0.36, 1.8, 0.4, 1);
}
.tail {
  transform-origin: 90% 90%;
}
.pet:active ~ svg .cat-eyes {
  transform: scaleY(0.25);
}
@media (prefers-reduced-motion: no-preference) {
  .coffee {
    display: block;
  }
  .coffee[aria-disabled='false']:is(:hover, :focus-visible) ~ svg .spark {
    opacity: 1;
  }
  .pet:hover ~ svg .head {
    transform: rotate(5deg);
  }
  .cat:hover .tail {
    transform: translate(-2px, -2px);
  }
  .cat:hover .rays {
    transform: translate(4px, -3px);
  }
  .tail {
    animation: sway 3.2s ease-in-out infinite;
  }
  .steam {
    animation: steam 2.2s -0.8s ease-out infinite;
  }
  .steam + .steam {
    animation-delay: -1.65s;
  }
  .is-paused .tail,
  .is-paused .steam {
    animation-play-state: paused;
  }
}
@keyframes sway {
  50% {
    rotate: 4deg;
  }
}
@keyframes steam {
  0% {
    opacity: 0;
    transform: translateY(4px);
  }
  35% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(-3px, -10px);
  }
}
.mew {
  position: absolute;
  pointer-events: none;
  top: -0.8rem;
  right: -1rem;
  transform: rotate(7deg);
  color: var(--color-bg);
  background: var(--color-accent);
  border-radius: 1em 1em 1em 0;
  padding: 0.48em 0.94em;
  font: 500 clamp(12px, 1.05vw, 16px)/1.3 var(--font-mono);
  animation: pop 0.25s ease-out;
}
@keyframes pop {
  from {
    transform: scale(0.6) rotate(-8deg);
    opacity: 0.2;
  }
}
</style>
