<template>
  <svg
    viewBox="0 0 116 70"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      pathLength="1"
      class="signature"
      stroke-width="5.6"
      d="M5 51C9 39 22 17 26 15c4-2-9 37-8 39 1 1 16-33 29-43 5-4-10 34-8 38 6 0 29-47 35-44 3 2-23 45-18 49 2 2 10-6 15-12M77 21Q64 48 65 54C70 43 90 8 88 9 74 9 59 28 73 25 86 22 96 5 106 11 114 19 88 29 78 33 132 17 102 49 60 56"
    />
    <path stroke-width="3.5" d="M27 64q32-11 84-13M104 44l.5-.25" />
  </svg>
</template>
<style scoped>
.signature {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
}
a:hover .signature {
  animation: sign 0.85s ease-out;
}
@keyframes sign {
  from {
    stroke-dashoffset: 1;
  }
}
</style>
