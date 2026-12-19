<script setup lang="ts">
import { workExperiences } from '~/data/portfolio'

const route = useRoute()
const slug = computed(() => String(route.params.slug).toLowerCase())
const exp = computed(() => workExperiences.find((e) => e.company.name.toLowerCase() === slug.value))
const event = useRequestEvent()
if (!exp.value && event) setResponseStatus(event, 404)
useSeoMeta({
  title: () => exp.value?.company.name ?? 'Esperienza non trovata',
  description: () => exp.value?.description,
  ogTitle: () =>
    exp.value ? exp.value.company.name + ' · Mirko Bosetti' : 'Esperienza non trovata',
  ogDescription: () => exp.value?.description,
  ogType: 'article',
  robots: () => (exp.value ? undefined : 'noindex')
})
</script>
<template>
  <article class="shell py-10 md:pb-28">
    <NuxtLink class="text-link" :to="exp ? '/#' + slug : '/#experience'"
      ><Icon name="lucide:arrow-left" /> Percorso lavorativo</NuxtLink
    >
    <h1 class="book-title mt-10">{{ exp?.company.name ?? 'Esperienza non trovata' }}</h1>
    <template v-if="exp">
      <h2 class="mt-5 text-2xl md:text-4xl">{{ exp.title }}</h2>
      <p class="my-6 text-muted">
        {{ exp.period }} · {{ exp.location }}{{ exp.remote ? ' · Da remoto' : '' }}
      </p>
      <div class="mt-10 grid gap-12 border-t pt-10 lg:grid-cols-[1fr_320px]">
        <div class="max-w-[62ch] space-y-6 text-lg">
          <p>{{ exp.company.description }}</p>
          <ul class="list-disc space-y-4 pl-5 text-muted marker:text-accent">
            <li v-for="item in exp.contributions" :key="item.description">
              {{ item.description }}
            </li>
          </ul>
          <a
            class="text-link text-accent"
            target="_blank"
            rel="noopener"
            :href="exp.company.linkedin"
            >{{ exp.company.name }} su LinkedIn <Icon name="lucide:arrow-up-right"
          /></a>
        </div>
        <aside>
          <p class="eyebrow mb-4">Tecnologie e strumenti</p>
          <div class="flex flex-wrap gap-2">
            <TechBadge v-for="t in exp.technologies" :key="t" :label="t" />
          </div>
        </aside>
      </div>
    </template>
  </article>
</template>
