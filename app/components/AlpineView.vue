<script setup lang="ts">
// Fixed seed so the trees land in the same places during SSR and hydration.
let seed = 41
function sample() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

function forest(
  from: number,
  to: number,
  profile: (x: number) => number,
  base: number,
  extra: number
) {
  const transforms = []
  for (let x = from; x < to; x += 3 + sample() * 9) {
    const scale = base + extra * sample()
    const y = profile(x) + 6 * sample()
    transforms.push(
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(scale * 0.79).toFixed(2)} ${scale.toFixed(2)})`
    )
  }
  return transforms
}
const distant = forest(790, 1016, (x) => 395 - (x - 790) * 0.44, 0.2, 0.6)
const foreground = [
  ...forest(-12, 348, (x) => 418 + x * 0.206, 0.35, 1.3),
  ...forest(599, 1010, (x) => 485 - (x - 599) * 0.2, 0.26, 1.03)
]
</script>
<template>
  <svg viewBox="0 0 1000 510" width="100%" height="100%" preserveAspectRatio="none">
    <defs>
      <linearGradient id="ma-rock" x2="0" y2="1">
        <stop stop-color="#6397c1" />
        <stop offset="1" stop-color="#98bed2" />
      </linearGradient>
      <linearGradient id="ma-blue" x2=".95" y2=".2">
        <stop stop-color="#467fb0" />
        <stop offset="1" stop-color="#2a669d" />
      </linearGradient>
      <path
        id="ma-pine"
        d="M0 0l-2-3 1-3-7 1 4-6-3 1 5-9-3 1 3-7-2 2 4-14 3 12-1 1 4 8-3-1 4 7-3-1 5 7-8-2 1 6Z"
      />
      <path
        id="ma-cloud"
        d="M0 0 Q7-7 19-6 Q21-18 36-16 Q43-39 62-29 Q69-27 71-15 Q87-19 91-8 Q105-8 113-2Z"
      />
      <g id="ma-house">
        <path fill="#fff2cf" d="M0 0v-12l10-7 8 6h13V0Z" />
        <path fill="#ff6842" d="M-3-11l12-10h21l5 8H16l-7-5-7 7Z" />
        <path fill="#2f5480" d="M17 0v-13h15V0ZM4-10h3v4H4ZM9-6h4v6H9Z" />
      </g>
    </defs>
    <g class="twilight" fill="#fff3bd">
      <circle
        v-for="star in 48"
        :key="star"
        :cx.attr="(star * 97) % 1000"
        :cy.attr="(star * 173) % 297"
        :r.attr="(star % 3) + 0.35"
      />
    </g>
    <g class="clouds" fill="#fff9ee">
      <use class="ma-small-cloud" href="#ma-cloud" transform="translate(431 142) scale(.8 .75)" />
      <use href="#ma-cloud" transform="translate(950 185) scale(1.35 .9)" />
      <path d="M369 256q6-10 33-11 0-22 26-20 1-12 15-14 36-4 40 22 17-3 23 10 69 1 69 7Z" />
      <path d="M-12 177Q6 159 14 164q9-8 15 1 12-1 18 5Z" />
      <path
        d="M736 289q7-15 40-15 5-26 35-20 14-20 33-11 4-25 41-34 40-9 58 26 22-4 27 6 20-10 37-3v53Z"
      />
    </g>
    <g class="ma-birds" fill="none" stroke="#1b4063" stroke-linecap="round" stroke-width="2">
      <path d="M552 109q6 0 9 5 3-9 10-10M583 94q4 0 7 3 3-6 7-6M540 89q5 1 7 4 1-5 5-7" />
    </g>
    <path
      fill="#adcada"
      d="M0 380l17-10 25 6 49-13 30 17 26-9 16 6 42-16 32 17 23 0 39-18 11-2 32-15 12 3 25-17 42 13 61-52 8 2 13-9 20 24 20-4 42 37 29 4 33-19 39 5 23-22 18-3 41-30 20 18 29-1 31 18 16-8 52 24 62-27 37 3 25-1v173H0Z"
    />
    <path
      fill="url(#ma-rock)"
      d="M285 439l69-55 28-11 29-30 11 1 37-33 10 1 9-9 7-25 9-2 5-18 12 2 9-9 7 2 6 27 8-5 4-23 13-5 2-15 12-6 13 4 5 19 5 2 6 32 9 3 5-11 10 5 16 33 11 16 38 23 19-5 25 16 38 5 18 18 28 8 46 46Z"
    />
    <path
      fill="#fff5df"
      d="M384 373l27-30 11 1 37-33 10 1 9-9 7-25 9-2 5-18 12 2 9-9 7 2-7 9-8 3-3 14-10-2-2 12-7 1-6 19-16 7-10 15-4-10-18 19 9-15-21 25-6-2ZM526 294l7-14 8-5 4-23 13-5 2-15 12-6 13 4-9 6-2 14-6-4-10 30-7-7-3 19-15 20 8-27ZM495 336l26-42-9 23 9-5-36 40ZM575 277l9-24-5 25 6 5-9 25 2-26-12 13Z"
    />
    <path
      fill="#497faf"
      d="m585 230 5 19 5 2 6 32 9 3 5-11 10 5 16 33 11 16 38 23-26 10-46-50 2 13-16-30-10-7-7-29 5 2Zm-58 23 6 27-9 14-5-16-9 10 5-17Zm32-5 2 17-5 32-6 6 3-23-1-12Z"
    />
    <path
      fill="url(#ma-blue)"
      d="M1000 182l-24 11-18 27-8-4-8 19-11 3-9 19-9 1-11 20-10-8-11 4-22 27-12 3-33 30-45 24-89 16-84 30-77 9-86 27 38 25h529Z"
    />
    <path
      fill="#d2e3e5"
      d="m1000 182-24 11-18 27-8-4-8 19-11 3-9 19-9 1-11 20 24-11 2-9 12-6-3 16 18-28 1-10 5 2 13-26 9-2Zm-151 122 10-3 22-27 11-4 10 8-14-2-2 8-6-4-8 17-6-1-14 15-16 9Zm95-2 16-26-3 14 23-25-10 18Z"
    />
    <path
      fill="#5993b9"
      d="M0 345l26 16 33 17 8-1 26 14 35 4 16 7 33-7 52 12 46-9 93 9 22-5 67 22 23 20L0 487Z"
    />
    <path fill="#82bccf" d="M0 446h1000v64H0Z" />
    <path
      fill="#e1eddf"
      d="M218 450h428l-57 3-190-1Zm93 7h196l-85 2Zm61 9 127-2 67 2Zm94 9 157-2-22 3Z"
    />
    <path fill="#2b6997" d="M0 373l45 11 24 14 83 11 44 14 52 5 44 14 45 4 13 6H0Z" />
    <path
      fill="#1e5c83"
      d="M1000 300l-33 23-45 16-23 20-25 4-63 25-78 3-39 15-36 5-46 17-88 20h476Z"
    />
    <g fill="#1e5c83">
      <use v-for="(tree, i) in distant" :key="i" href="#ma-pine" :transform.attr="tree" />
    </g>
    <g transform="translate(697 435)">
      <path fill="#fbf1d7" d="M0 0v-42l7-10 7 10V0Z" />
      <path fill="#fc5832" d="m-2-41 9-30 9 30Z" />
      <path fill="#183c63" d="M4-36h3v7H4Zm5-5h5v41H9z" />
      <use href="#ma-house" transform="translate(-20 0) scale(1.3)" />
      <use href="#ma-house" transform="translate(23 4) scale(.8)" />
      <use href="#ma-house" transform="translate(-43 2) scale(.75)" />
      <use href="#ma-house" transform="translate(55 2)" />
      <use href="#ma-house" transform="translate(-76 6) scale(.8)" />
    </g>
    <path fill="#1a4b70" d="M1000 367q-45 8-90 31l-110 25-118 12-27 5-44 4-48 12h437Z" />
    <path
      fill="#0c344d"
      d="M0 412q86 25 181 35t174 31l76 32H0ZM1000 402q-65 19-146 29t-143 24l-143 27-58 28h490Z"
    />
    <g fill="#0c344d">
      <use v-for="(tree, i) in foreground" :key="i" href="#ma-pine" :transform.attr="tree" />
    </g>
  </svg>
</template>
<style scoped>
.twilight {
  opacity: 0;
}
.twilight,
.clouds {
  transition: opacity 0.65s;
}
.night .twilight {
  opacity: 1;
}
.night .clouds {
  opacity: 0.16;
}
.ma-birds {
  transform: translateX(var(--glide, 0px));
}
@media (max-width: 720px) {
  .ma-birds,
  .ma-small-cloud {
    display: none;
  }
}
</style>
