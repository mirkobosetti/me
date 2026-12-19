<script setup lang="ts">
defineProps<{ slug: string; unlit?: boolean }>()
</script>
<template>
  <svg
    viewBox="0 0 128 106"
    aria-hidden="true"
    fill="none"
    stroke-width="2.1"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <g v-if="slug === 'tavoola'" transform="rotate(-10 64 54)">
      <path d="M25 14h72q7 0 7 7v73H31q-9-1-9-8V20Z" fill="#141b25" stroke="#141b25" />
      <path d="M27 81h74v10H30q-9-5-3-10" fill="#fffdf3" stroke="#141b25" />
      <path d="M24 13h78v69H27l-5 5V18Z" fill="#c6ed68" stroke="#141b25" />
      <path d="M34 14v68m8-32h52m-42 6h32" stroke="#141b25" />
      <path d="M47 48q0-18 20-18t21 18zm20-22v4" stroke="#141b25" fill="#fffdf3" />
      <path
        d="M64 26q3-5 6 0M51 34l-4-4m36 2 4-5M60 86l-2 12 6-4 5 5V86Z"
        stroke="#141b25"
        fill="#fa6649"
      />
      <path d="M50 66h35m-39 6h43" stroke="#141b25" stroke-width="3" />
    </g>
    <g v-else-if="slug === 'rizes'" stroke="#25484c">
      <path
        d="M56 87Q24 78 21 43q21 4 35 44M75 76q20-18 25-43m-6 18q-6-21 17-34-1 27-17 34Zm-7 12q-4-25-16-26-1 13 16 26Z"
        fill="#6ba699"
      />
      <path d="M44 83V43q15 4 34 0v41q-16 7-34-1" fill="#fff5da" />
      <path d="M44 43q18-6 34 0M61 43V31" />
      <g v-if="!unlit" class="flame">
        <path d="M61 35Q43 30 63 5q-1 7 6 14 7 12-8 16" fill="#f3a448" />
        <path d="M61 31q-6-3 1-10 6 7-1 10" stroke="none" fill="#fffbd8" />
      </g>
      <g v-else class="smoke" stroke-width="1.7">
        <path d="M61 32C74 25 41 22 63 11S51-1 60-8" />
      </g>
      <path d="M16 88c-1-8 15-14 27-11 20 4 19 14 3 16-11 1-29 1-30-5Z" fill="#e6c594" />
      <path d="M28 71c-3-7 25-15 32-1 4 10-29 10-32 1Z" fill="#8abab5" />
      <path d="M63 92c-1-19 26-21 30-7 7 13-27 21-30 7Z" fill="#8cb4b7" />
      <path d="M81 86q-1-14 17-12 17 2 15 13-11 12-32-1Z" fill="#f9bdac" />
    </g>
    <g v-else-if="slug === 'crm-nutrizionista'" transform="rotate(8 60 50)" stroke="#213e35">
      <rect x="28" y="12" width="70" height="87" rx="6" fill="#79c5ae" />
      <rect x="34" y="18" width="58" height="73" rx="2" fill="#fffdf3" />
      <path d="M53 12q2-12 10-10 8 0 9 10h7v10H46V12Z" fill="#fff7db" />
      <path d="M62 9h1M45 37h30M45 45h32M45 53h18M45 61h12M45 69h7" />
      <path d="M89 64q14-11 20 1c6 14-9 37-19 31-10 7-25-10-24-25q2-16 23-7Z" fill="#fe7654" />
      <path d="M89 64q0-12-8-17M91 57q1-12 19-13-3 15-19 13" fill="#a2d850" />
      <path d="M72 73q0-7 6-7" stroke="#fffdf3" stroke-width="3" />
    </g>
    <g v-else stroke="#24233c" transform="rotate(-8 64 53)">
      <path d="M13 25V15q0-5 5-5h32l10 11h48q6 0 6 7l-6 59q-1 6-8 6H21Z" fill="#ffb63d" />
      <path d="M32 13h65v72H32Z" fill="#fffdf4" transform="rotate(13 64 49)" />
      <path d="M29 9h63v74H29Z" fill="#fffdf4" />
      <path d="M40 23h19m13 0h9M40 33h12m-12 8h43m-43 8h27" />
      <path d="M20 95q-5 0-5-6l-7-40q-1-4 4-4h30l10 9h56l-1 34q0 7-6 7Z" fill="#a7b3ff" />
      <path d="M19 54h18" stroke-width="3" />
      <ellipse cx="92" cy="79" rx="19" ry="19" fill="#ffcf60" />
      <path d="M101 69q-15-6-15 10t15 10M82 77h14m-14 5h12" />
    </g>
  </svg>
</template>
<style scoped>
.flame {
  filter: drop-shadow(0 0 7px #ffb93d);
  transform-box: fill-box;
  transform-origin: bottom;
  animation: light 0.55s ease-out;
}
.smoke {
  opacity: 0;
  animation: ash 1.65s ease-out;
}
@keyframes ash {
  from {
    transform: translate(0, 0);
    opacity: 0.7;
  }
  to {
    transform: translate(4px, -12px);
    opacity: 0;
    filter: blur(2px);
  }
}
@keyframes light {
  from {
    transform: scale(0.3);
  }
  45% {
    transform: scale(1.12);
    filter: drop-shadow(0 0 14px #ffa032);
  }
}
</style>
