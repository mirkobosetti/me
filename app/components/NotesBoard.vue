<script setup lang="ts">
import type { PublicNote } from '~~/server/utils/db'
import { getUserIdentifier } from '~/lib/userIdentifier'

const MAX = 3
const preview = import.meta.dev && useRuntimeConfig().public.localNotes
const previewKey = 'mirko-preview-notes'
const drafts = ref<PublicNote[]>([])

const userId = ref('')

// `me` is reactive: once the identifier is known on the client, useFetch
// refetches and the server marks our notes with `mine` (identifiers of
// other visitors are never exposed).
const {
  data: publicNotes,
  pending,
  error,
  refresh
} = await useFetch<PublicNote[]>('/api/notes', {
  immediate: !preview,
  watch: preview ? false : [userId],
  query: { me: userId },
  default: () => []
})

const notes = computed(() => (preview ? drafts.value : publicNotes.value))
const editorOpen = ref(false)
const saving = ref(false)
const postError = ref('')
const editor = ref()

const remaining = computed(() => {
  if (!preview && !userId.value) return MAX
  const mine = (notes.value ?? []).filter((n) => n.mine).length
  return Math.max(0, MAX - mine)
})

onMounted(() => {
  if (preview) {
    try {
      drafts.value = JSON.parse(sessionStorage.getItem(previewKey) || '[]')
    } catch {
      drafts.value = []
    }
  } else userId.value = getUserIdentifier()
})

// deterministic tilt so SSR and client match
const tilt = (id: string) => {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) & 0xffff
  return ((h % 900) / 100 - 4.5).toFixed(2)
}

const openEditor = () => {
  postError.value = ''
  if (remaining.value <= 0) {
    postError.value = `Hai già lasciato ${MAX} disegni.`
    return
  }
  editorOpen.value = true
}

function updateDrafts(next: PublicNote[]) {
  sessionStorage.setItem(previewKey, JSON.stringify(next))
  drafts.value = next
}

const handleSave = async (note: { canvas: string; author: string; description: string }) => {
  saving.value = true
  postError.value = ''
  try {
    if (preview) {
      const drawing = {
        ...note,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        mine: true
      }
      updateDrafts([drawing, ...drafts.value])
    } else
      await $fetch('/api/notes', {
        method: 'POST',
        body: { ...note, user_identifier: userId.value || getUserIdentifier() }
      })
    editorOpen.value = false
    editor.value?.reset()
    if (!preview) await refresh()
  } catch (e: unknown) {
    const err = e as { data?: { message?: string }; statusMessage?: string }
    postError.value =
      err?.data?.message || err?.statusMessage || 'Non sono riuscito a salvare il disegno.'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="guestbook" aria-label="Bacheca dei disegni">
    <div class="wall-header">
      <div>
        <h2 class="book-title">La <em>bacheca.</em></h2>
        <p>Lasciami un disegno come ricordo del tuo passaggio.</p>
        <p v-if="preview" class="preview">In anteprima i disegni restano in questa scheda.</p>
      </div>
      <button type="button" class="pencil" :disabled="remaining <= 0" @click="openEditor">
        <PencilCat />
        <span
          >{{ remaining > 0 ? 'Disegna qui' : 'Hai lasciato tre disegni' }}
          <Icon v-if="remaining > 0" name="lucide:pencil-line"
        /></span>
      </button>
    </div>
    <div
      v-if="pending && !preview"
      class="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4"
      aria-label="Caricamento dei disegni"
    >
      <div v-for="i in 4" :key="i" class="aspect-square animate-pulse bg-surface-2" />
    </div>
    <div v-else-if="error && !preview" class="mt-8">
      <p>
        Non riesco a caricare la bacheca.
        <button class="text-accent" @click="refresh()">Riprova</button>
      </p>
    </div>
    <div v-else class="notes">
      <figure v-for="note in notes" :key="note.id" :style="{ '--tilt': tilt(note.id) + 'deg' }">
        <img
          :src="note.canvas"
          :alt="'Disegno di ' + note.author"
          class="aspect-square w-full object-contain"
          loading="lazy"
        />
        <figcaption class="flex items-center justify-between gap-1 pt-2">
          <div class="min-w-0">
            <p class="truncate font-medium">{{ note.author }}</p>
            <p v-if="note.description" class="truncate text-sm text-muted">
              {{ note.description }}
            </p>
          </div>
          <button
            v-if="preview"
            type="button"
            class="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-accent"
            :aria-label="'Rimuovi il disegno di prova di ' + note.author"
            title="Rimuovi dall’anteprima"
            @click="updateDrafts(drafts.filter((draft) => draft.id !== note.id))"
          >
            <Icon name="lucide:trash-2" />
          </button>
        </figcaption>
      </figure>
      <button v-if="remaining > 0" type="button" class="blank" @click="openEditor">
        <Icon name="lucide:plus" class="text-3xl" />
        <span>{{ notes?.length ? 'Aggiungi un disegno' : 'Il primo spazio è tuo' }}</span>
      </button>
    </div>
    <NoteEditor
      ref="editor"
      v-model:open="editorOpen"
      :saving="saving"
      :preview="preview"
      :post-error="postError"
      @save="handleSave"
    />
  </section>
</template>
<style scoped>
.guestbook {
  padding-block: clamp(4rem, 9vw, 9rem);
}
.wall-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: clamp(2rem, 4vw, 4rem);
  gap: 2rem;
}
.wall-header p {
  margin-top: 1rem;
  font-size: clamp(1rem, 1.5vw, 1.2rem);
  letter-spacing: -0.02em;
}
.wall-header p.preview {
  font-size: 0.875rem;
  color: var(--color-muted);
}
.pencil {
  display: flex;
  align-items: center;
  color: var(--color-accent);
  font-weight: 550;
  font-size: clamp(1.05rem, 2vw, 1.55rem);
  letter-spacing: -0.04em;
}
.pencil:disabled {
  opacity: 0.6;
}
.pencil svg {
  width: clamp(136px, 18vw, 250px);
  transition: transform 0.35s;
}
.pencil:hover svg {
  transform: rotate(-8deg);
}
.pencil > span {
  display: flex;
  align-items: center;
  gap: 0.45em;
  white-space: nowrap;
  transform: rotate(-4deg);
  border-bottom: 2px solid currentColor;
}
.notes {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.25rem, 3vw, 2.7rem);
  align-items: start;
}
figure {
  background: #fff;
  padding: 6%;
  box-shadow: 0 6px 22px -9px #4338194d;
  transform: rotate(var(--tilt));
  transition: transform 0.3s;
  min-width: 0;
}
figure:hover {
  transform: rotate(0) scale(1.055);
}
.blank {
  aspect-ratio: 1;
  border: 1px dashed var(--color-border-strong);
  color: var(--color-faint);
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.5rem;
  font-size: clamp(0.875rem, 1.5vw, 1rem);
  letter-spacing: -0.02em;
  background: radial-gradient(#cbc9bf 0.8px, transparent 1px) 0 0/14px 14px;
}
.blank:hover {
  color: var(--color-accent);
  border-color: currentColor;
}
@media (max-width: 800px) {
  .wall-header {
    display: block;
  }
  .pencil {
    margin: 1rem auto;
  }
  .notes {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
