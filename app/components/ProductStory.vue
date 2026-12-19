<script setup lang="ts">
import { products } from '#shared/site'
import { socialLinks } from '~/data/portfolio'
defineProps<{ product: (typeof products)[number] }>()
const unlit = ref(false)
</script>
<template>
  <article class="shell story">
    <NuxtLink class="text-link" to="/#projects"
      ><Icon name="lucide:arrow-left" /> Progetti scelti</NuxtLink
    >
    <div class="spread">
      <div>
        <p class="eyebrow">{{ product.category }}</p>
        <h1 class="book-title">{{ product.title }}</h1>
        <p class="summary">{{ product.description }}</p>
        <p v-for="paragraph in product.body" :key="paragraph" class="copy">{{ paragraph }}</p>
        <a
          v-if="'url' in product"
          class="text-link"
          :href="product.url"
          target="_blank"
          rel="noopener"
          >Visita {{ product.title }} <Icon name="lucide:arrow-up-right"
        /></a>
        <a
          v-else
          class="text-link"
          :href="'mailto:' + socialLinks.email + '?subject=' + encodeURIComponent(product.title)"
          >Parliamone <Icon name="lucide:arrow-up-right"
        /></a>
      </div>
      <div class="plate" :class="[product.slug, { unlit }]">
        <button
          v-if="product.slug === 'rizes'"
          type="button"
          class="candle"
          :aria-label="unlit ? 'Accendi la candela' : 'Spegni la candela'"
          @click="unlit = !unlit"
        >
          <ProductMark :slug="product.slug" :unlit="unlit" />
        </button>
        <ProductMark v-else :slug="product.slug" />
      </div>
    </div>
  </article>
</template>
<style scoped>
.story {
  padding-block: 2rem clamp(4rem, 10vw, 9rem);
}
.spread {
  margin-top: 4rem;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 7%;
  align-items: center;
}
h1 {
  font-size: clamp(3rem, 6.1vw, 6.5rem);
  margin-block: 1.5rem 2rem;
}
.summary {
  font-size: clamp(1.35rem, 2.1vw, 2rem);
  line-height: 1.22;
  letter-spacing: -0.04em;
}
.copy {
  margin-top: 1.25rem;
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 55ch;
  color: var(--color-muted);
}
.spread .text-link {
  color: var(--color-accent);
  margin-top: 1.6rem;
  font-size: 1.18rem;
}
.plate {
  display: grid;
  place-items: center;
  aspect-ratio: 1/1.05;
  background: #e1e6ff;
  border-radius: 4px;
}
.plate.tavoola {
  background: #e2edbc;
}
.plate.crm-nutrizionista {
  background: #ffdfca;
}
.plate.rizes {
  background: #f1ddba;
  transition: background 0.6s;
}
.plate.rizes.unlit {
  background: #99b2b4;
}
.candle {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.plate svg {
  width: 63%;
  transition: transform 0.4s;
}
.plate:hover svg {
  transform: rotate(4deg) scale(1.06);
}
@media (max-width: 780px) {
  .story {
    padding-top: 0.75rem;
  }
  .spread {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-top: 1rem;
  }
  .plate {
    grid-row: 1;
    aspect-ratio: 2.4;
  }
  .plate svg {
    height: 83%;
  }
}
</style>
