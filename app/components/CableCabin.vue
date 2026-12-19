<script setup lang="ts">
defineProps<{ stop: number }>()
</script>
<template>
  <svg viewBox="-110 0 220 308" width="100%">
    <g transform="rotate(-24)" fill="#112d46">
      <rect x="-32" y="-2" width="64" height="9" rx="4" />
      <circle cx="-24" cy="-2" r="6" />
      <circle cx="24" cy="-2" r="6" />
      <circle cx="-24" cy="-2" r="2" fill="#afc7c7" />
      <circle cx="24" cy="-2" r="2" fill="#afc7c7" />
    </g>
    <g class="ma-swing">
      <path
        d="M0 3v15l-29 14v23m31-35 22 12v18"
        stroke="#112d46"
        stroke-linejoin="round"
        fill="none"
        stroke-width="8"
      />
      <path d="M-53 53v-9l71-8 30 3v11" fill="#193953" />
      <path
        d="M-72 60-48 47 33 40 77 48 91 129 88 168 45 207-66 188Q-84 186-87 173L-91 131Z"
        fill="#142f45"
      />
      <path d="M-74 60-49 47 33 40 78 48 85 72 46 69-84 77Z" fill="#ff4b22" />
      <path d="m-74 60 113-6 39-6-45-8-82 7Z" fill="#ff8758" />
      <path d="M39 54 46 69 85 72 78 48Z" fill="#862624" opacity=".52" />
      <path d="M-76 75 37 71 44 128-85 127Z" fill="#15354b" />
      <g fill="#a2d4e5">
        <path d="M-72 78-49 77-53 121-81 120Z" />
        <path d="M-43 77 0 76 1 123-47 121Z" />
        <path d="M7 76 32 75 38 124 8 123Z" />
      </g>
      <path
        d="M-81 120-57 93-72 120ZM-40 118-9 76H0L-24 123ZM15 122l16-33 3 13-9 22Z"
        fill="#e7f2ef"
        opacity=".58"
      />
      <path fill="#6193ae" d="M49 73 59 74 66 122 55 124ZM65 74h13l8 46-13 2Z" />
      <g fill="#0e283e">
        <path d="M-41 121q-4-8-1-18l1-15 10 7q6-2 13 0l10-7 1 15q3 10-1 20Z" />
        <g class="ma-eyes" fill="#fffbdf">
          <ellipse cx="-31" cy="107" rx="4" ry="5" />
          <ellipse cx="-18" cy="107" rx="4" ry="5" />
          <g fill="#112937" class="ma-pupils">
            <circle cx="-30" cy="107" r="2.2" />
            <circle cx="-17" cy="107" r="2.2" />
          </g>
        </g>
        <path d="m-26 113 4 0-2 2Z" fill="#f3a596" />
      </g>
      <path fill="#ff4b22" d="m-91 126 137 4-3 64-109-15q-20-2-22-12Z" />
      <path fill="#ff4b22" d="m46 130 45-5-3 36-45 33Z" />
      <path fill="#762322" opacity=".52" d="m46 130 45-5-3 36-45 33Z" />
      <path fill="#fff2d6" d="m-91 126 137 4v7l-136-6Z" />
      <path fill="#cfad8d" d="m46 130 45-5v5l-45 7Z" />
      <path
        d="M-36 125q0-6 7-5 6 1 5 6t-6 5q-7 0-6-6m17 1q0-6 6-5t5 6-6 5q-6-1-5-6"
        fill="#11283c"
      />
      <g fill="#ffecc6" transform="translate(-21 157) skewY(5)">
        <path d="M-17 8-6-10 0-2 6-10 17 8H9L5 2 0 9-5 2-9 8Z" />
      </g>
      <path stroke="#102c3e" stroke-width="2" opacity=".45" d="M-54 134v46m63-42 2 52" />
      <text
        class="ma-number"
        x="21"
        y="169"
        font-family="Helvetica,Arial,sans-serif"
        font-weight="700"
        fill="#fff3d4"
        font-size="12"
      >
        0{{ stop + 1 }}
      </text>
    </g>

    <g
      :key="stop"
      class="cargo"
      stroke="#112d46"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="4"
    >
      <path d="M-26 195l-9 37m55-31 13 32" fill="none" />
      <g v-if="stop === 0" transform="rotate(-6 0 250)">
        <path d="M-43 231 7 216l39 13v47l-47 20-42-19Z" fill="#ffd582" />
        <path d="m-43 231 42 17 47-19M-1 248v48" fill="none" />
        <path d="m-29 226 44 17v17l15-6v-18l-46-14" fill="#f69744" />
        <g transform="translate(-36 248) skewY(21)">
          <path d="M0 0h27v19H0Z" fill="#fffbed" stroke="none" />
          <path d="M4 3v12m5-12v12m3-12v12m5-12v12m6-12v12" stroke-width="2.5" />
        </g>
      </g>
      <g v-else-if="stop === 1" transform="rotate(5 0 252)">
        <rect x="-49" y="221" width="98" height="65" rx="8" fill="#fff3d4" />
        <path d="M-47 236h94M-41 229h1m7 0h1m7 0h1" />
        <rect x="-25" y="246" width="34" height="26" rx="4" fill="#4a95ed" />
        <path d="m9 257 16-10v24L9 262Z" fill="#4a95ed" />
      </g>
      <g v-else transform="rotate(-6 0 252)">
        <rect x="-37" y="220" width="72" height="67" rx="10" fill="#7ce7ba" />
        <path d="m4 227-24 32H-4l-2 21 24-32H1Z" fill="#fff5c9" />
        <path d="M35 236c36 0 10 54 28 54q13 0 10-19" fill="none" stroke-width="5" />
        <path d="M63 256h20v7q-10 14-20 0Zm6 0v-8m9 8v-8" fill="#fff1d2" />
      </g>
    </g>
  </svg>
</template>
<style scoped>
svg {
  width: 100%;
  overflow: visible;
}
.cargo {
  transform-origin: 0 192px;
  animation: hang 0.66s cubic-bezier(0.27, 1.5, 0.4, 1);
}
@keyframes hang {
  from {
    opacity: 0;
    transform: scale(0.3) rotate(25deg);
  }
  65% {
    transform: rotate(-6deg);
  }
}
.ma-eyes {
  transform-box: fill-box;
  transform-origin: center;
}
button:hover .ma-eyes {
  transform: scaleY(0.5);
}
</style>
