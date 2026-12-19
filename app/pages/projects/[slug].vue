<script setup lang="ts">
import { projectsDetailData } from '~/data/projectsDetail'
import { products } from '#shared/site'

const route = useRoute()
const slug = computed(() => String(route.params.slug).toLowerCase())
const product = computed(() => products.find((p) => p.slug === slug.value))
const project = computed(() =>
  Object.hasOwn(projectsDetailData, slug.value) ? projectsDetailData[slug.value] : null
)
const isVideo = computed(() => /\.(mp4|webm)$/i.test(project.value?.media ?? ''))
const title = computed(() => product.value?.title ?? project.value?.name ?? 'Progetto non trovato')
const description = computed(() => product.value?.description ?? project.value?.description)
const event = useRequestEvent()
if (!product.value && !project.value && event) setResponseStatus(event, 404)
useSeoMeta({
  title: () => title.value,
  description: () => description.value,
  ogTitle: () => title.value + ' · Mirko Bosetti',
  ogDescription: () => description.value,
  ogType: 'article',
  robots: () => (project.value || product.value ? undefined : 'noindex')
})
</script>
<template>
  <div>
    <ProductStory v-if="product" :product="product" />
    <article v-else class="shell py-10 md:pb-24">
      <NuxtLink class="text-link" to="/#lab"
        ><Icon name="lucide:arrow-left" /> Laboratorio</NuxtLink
      >
      <h1 class="book-title mt-10">{{ title }}</h1>
      <template v-if="project">
        <p class="mt-5 text-2xl tracking-tight">{{ project.tagline }}</p>
        <div class="my-7 flex flex-wrap gap-6 text-accent">
          <a
            v-if="project.links?.live"
            class="text-link"
            :href="project.links.live"
            target="_blank"
            rel="noopener noreferrer"
            >Apri progetto <Icon name="lucide:arrow-up-right"
          /></a>
          <a
            v-if="project.links?.github"
            class="text-link"
            :href="project.links.github"
            target="_blank"
            rel="noopener noreferrer"
            >GitHub <Icon name="lucide:arrow-up-right"
          /></a>
        </div>
        <div
          v-if="project.media"
          class="flex justify-center overflow-hidden rounded-lg bg-surface-2"
        >
          <video
            v-if="isVideo"
            :src="project.media"
            :poster="project.poster"
            class="max-h-[70vh] w-full"
            controls
            muted
            loop
            playsinline
            preload="metadata"
          />
          <img
            v-else
            :src="project.media"
            :alt="project.name"
            class="max-h-[65vh] object-contain"
          />
        </div>
        <div class="mt-10 grid gap-12 lg:grid-cols-[1fr_320px]">
          <div class="max-w-[65ch] space-y-6 text-lg text-muted">
            <p>{{ project.description }}</p>
            <ul v-if="project.features.length" class="list-disc space-y-2 pl-5 marker:text-accent">
              <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
            </ul>
          </div>
          <aside>
            <p class="eyebrow mb-4">{{ project.category }} {{ project.date }}</p>
            <div class="flex flex-wrap gap-2">
              <TechBadge v-for="tech in project.technologies" :key="tech" :label="tech" />
            </div>
          </aside>
        </div>
      </template>
    </article>
  </div>
</template>
