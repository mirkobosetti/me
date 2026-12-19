<script setup lang="ts">
interface NoteData {
  canvas: string
  author: string
  description: string
}

const props = defineProps<{
  open: boolean
  saving?: boolean
  preview?: boolean
  postError?: string
}>()
const emit = defineEmits<{
  'update:open': [value: boolean]
  save: [note: NoteData]
}>()

const SIZE = 300
const MAX_DESC = 50
const PAPER = '#faf8ef'
const colors = [
  { name: 'Blu', ink: '#234cf2' },
  { name: 'Nero', ink: '#21221f' },
  { name: 'Verde', ink: '#13845e' },
  { name: 'Azzurro', ink: '#36a9d8' },
  { name: 'Viola', ink: '#9452c7' },
  { name: 'Rosa', ink: '#e65da4' },
  { name: 'Rosso', ink: '#e44632' },
  { name: 'Giallo', ink: '#ffb928' }
] as const
const sizes = [
  { label: 'Fine', width: 2 },
  { label: 'Medio', width: 5 },
  { label: 'Spesso', width: 10 }
]

const canvas = ref<HTMLCanvasElement>()
const tip = ref<HTMLSpanElement>()
const nameInput = ref<HTMLInputElement>()
const author = ref('')
const description = ref('')
const error = ref('')
const color = ref<string>(colors[0].ink)
const erasing = ref(false)
const width = ref(2)
const brushWidth = computed(() => (erasing.value ? width.value * 2 + 6 : width.value))
const drawing = ref(false)
const history = shallowRef<ImageData[]>([])
const step = ref(-1)
const blank = computed(() => history.value[step.value] === paper)
const busy = computed(() => props.saving || drawing.value)
let ctx: CanvasRenderingContext2D | null = null
let paper: ImageData | undefined
let pointer: number | undefined
let last = { x: 0, y: 0 }
let midpoint = last

function initCanvas() {
  if (!canvas.value) return
  ctx = canvas.value.getContext('2d', { willReadFrequently: true })
  if (!ctx) {
    error.value = 'Impossibile aprire la tela. Prova a ricaricare la pagina.'
    return
  }
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, SIZE, SIZE)
  paper = ctx.getImageData(0, 0, SIZE, SIZE)
  history.value = [paper]
  step.value = 0
}

function remember(image: ImageData) {
  const previous = history.value[step.value]
  const pixels = new Uint32Array(image.data.buffer)
  // Skip unchanged strokes and keep the original paper for fully erased drawings.
  if (previous) {
    const before = new Uint32Array(previous.data.buffer)
    if (pixels.every((pixel, i) => pixel === before[i])) return
  }
  if (paper && erasing.value && image !== paper) {
    const background = new Uint32Array(paper.data.buffer)[0]
    if (pixels.every((pixel) => pixel === background)) image = paper
  }
  history.value = [...history.value.slice(0, step.value + 1), image].slice(-40)
  step.value = history.value.length - 1
}

function restore(index: number) {
  const image = history.value[index]
  if (!ctx || !image || busy.value) return
  ctx.putImageData(image, 0, 0)
  step.value = index
  error.value = ''
}

function clear() {
  if (!paper || !ctx) return
  ctx.putImageData(paper, 0, 0)
  remember(paper)
  erasing.value = false
}

function pickColor(ink: string) {
  color.value = ink
  erasing.value = false
}

function shortcuts(event: KeyboardEvent) {
  if (event.target instanceof HTMLInputElement || !(event.metaKey || event.ctrlKey)) return
  const key = event.key.toLowerCase()
  if (key !== 'z' && key !== 'y') return
  event.preventDefault()
  restore(step.value + (key === 'y' || event.shiftKey ? 1 : -1))
}

function position(event: PointerEvent) {
  const rect = canvas.value!.getBoundingClientRect()
  return {
    x: ((event.clientX - rect.left) * SIZE) / rect.width,
    y: ((event.clientY - rect.top) * SIZE) / rect.height
  }
}

function start(event: PointerEvent) {
  if (!ctx || !canvas.value || busy.value || event.button !== 0 || !event.isPrimary) return
  canvas.value.focus({ preventScroll: true })
  if (erasing.value && blank.value) return
  error.value = ''
  canvas.value.setPointerCapture(event.pointerId)
  pointer = event.pointerId
  drawing.value = true
  last = midpoint = position(event)
  ctx.strokeStyle = ctx.fillStyle = erasing.value ? PAPER : color.value
  ctx.lineWidth = brushWidth.value
  ctx.beginPath()
  ctx.arc(last.x, last.y, ctx.lineWidth / 2, 0, Math.PI * 2)
  ctx.fill()
}

function move(event: PointerEvent) {
  if (!ctx || !event.isPrimary) return
  const next = position(event)
  if (tip.value && event.pointerType === 'mouse') {
    tip.value.style.left = (next.x / SIZE) * 100 + '%'
    tip.value.style.top = (next.y / SIZE) * 100 + '%'
  }
  if (pointer !== event.pointerId) return
  // Connect successive midpoints so even sparse touch samples form a smooth stroke.
  ctx.beginPath()
  ctx.moveTo(midpoint.x, midpoint.y)
  midpoint = { x: (last.x + next.x) / 2, y: (last.y + next.y) / 2 }
  ctx.quadraticCurveTo(last.x, last.y, midpoint.x, midpoint.y)
  ctx.stroke()
  last = next
}

function finish(event?: PointerEvent) {
  if (!ctx || !drawing.value || (event && pointer !== event.pointerId)) return
  if (event?.type === 'pointerup') last = position(event)
  ctx.beginPath()
  ctx.moveTo(midpoint.x, midpoint.y)
  ctx.lineTo(last.x, last.y)
  ctx.stroke()
  drawing.value = false
  pointer = undefined
  remember(ctx.getImageData(0, 0, SIZE, SIZE))
}

const sanitize = (text: string) => text.replace(/[<>"']/g, '').trim()

function submit() {
  if (busy.value) return
  const name = sanitize(author.value)
  if (!name || name.length > 20) {
    error.value = name ? 'Massimo 20 caratteri per il nome' : 'Inserisci il tuo nome'
    nameInput.value?.focus()
    return
  }
  if (!canvas.value || blank.value) {
    error.value = 'Prima disegna qualcosa'
    canvas.value?.focus()
    return
  }
  error.value = ''
  emit('save', {
    canvas: canvas.value.toDataURL('image/png'),
    author: name,
    description: sanitize(description.value).slice(0, MAX_DESC)
  })
}

function reset() {
  author.value = description.value = error.value = ''
  erasing.value = false
  color.value = colors[0].ink
  width.value = 2
  initCanvas()
}
defineExpose({ reset })

watch(
  () => props.open,
  (open) => {
    if (!open) finish()
    else {
      error.value = ''
      if (!ctx) initCanvas()
    }
  },
  { flush: 'post' }
)
onMounted(() => props.open && initCanvas())
</script>

<template>
  <UiModal wide :open="open" title="Lascia un disegno" @update:open="emit('update:open', $event)">
    <form class="editor" novalidate @submit.prevent="submit" @keydown="shortcuts">
      <div class="layout">
        <fieldset class="tools" :disabled="busy" aria-label="Strumenti">
          <div class="buttons">
            <button
              type="button"
              aria-label="Matita"
              title="Matita"
              :aria-pressed="!erasing"
              @click="erasing = false"
            >
              <Icon name="lucide:pencil" />
            </button>
            <button
              type="button"
              aria-label="Gomma"
              title="Gomma"
              :aria-pressed="erasing"
              @click="erasing = true"
            >
              <Icon name="lucide:eraser" />
            </button>
            <i aria-hidden="true" />
            <button
              v-for="size in sizes"
              :key="size.width"
              type="button"
              class="thickness"
              :title="size.label"
              :aria-label="'Spessore ' + size.label.toLowerCase()"
              :aria-pressed="width === size.width"
              @click="width = size.width"
            >
              <span
                class="rounded-full bg-current"
                :style="{ width: size.width + 2 + 'px', aspectRatio: '1' }"
              />
            </button>
            <i aria-hidden="true" />
            <button
              type="button"
              aria-label="Annulla tratto"
              title="Annulla tratto"
              :disabled="step <= 0"
              @click="restore(step - 1)"
            >
              <Icon name="lucide:undo-2" />
            </button>
            <button
              type="button"
              aria-label="Ripeti tratto"
              title="Ripeti tratto"
              :disabled="step >= history.length - 1"
              @click="restore(step + 1)"
            >
              <Icon name="lucide:redo-2" />
            </button>
            <button
              type="button"
              aria-label="Cancella tutto"
              title="Cancella tutto"
              :disabled="blank"
              @click="clear"
            >
              <Icon name="lucide:trash-2" />
            </button>
          </div>
          <div class="palette" role="group" aria-label="Colori">
            <button
              v-for="swatch in colors"
              :key="swatch.ink"
              type="button"
              :aria-label="'Colore ' + swatch.name.toLowerCase()"
              :title="swatch.name"
              :style="{ color: swatch.ink }"
              :aria-pressed="color === swatch.ink && !erasing"
              @click="pickColor(swatch.ink)"
            >
              <span class="swatch">
                <Icon
                  v-if="color === swatch.ink && !erasing"
                  name="lucide:check"
                  class="text-white"
                />
              </span>
            </button>
          </div>
        </fieldset>

        <div class="paper" :style="{ backgroundColor: PAPER }">
          <canvas
            ref="canvas"
            aria-label="Tela da disegno"
            tabindex="0"
            :width="SIZE"
            :height="SIZE"
            class="block aspect-square w-full touch-none select-none"
            @pointerdown="start"
            @pointermove="move"
            @pointerup="finish"
            @pointercancel="finish"
            @lostpointercapture="finish"
            @contextmenu.prevent
          />
          <span
            ref="tip"
            class="tip"
            aria-hidden="true"
            :style="{
              width: (brushWidth / SIZE) * 100 + '%',
              backgroundColor: erasing ? PAPER : color
            }"
          />
          <div v-if="blank && !drawing" class="hint" aria-hidden="true">
            Disegna qui
            <svg
              viewBox="0 0 125 46"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M5 10Q50 1 117 9M73 15C75 34 107 36 102 25C98 15 79 42 119 39M111 34L120 39L112 44"
              />
            </svg>
          </div>
        </div>

        <fieldset class="details" :disabled="saving">
          <label>
            Il tuo nome
            <input
              ref="nameInput"
              v-model="author"
              required
              type="text"
              maxlength="20"
              placeholder="Nome o nickname"
              autocomplete="nickname"
              @input="error = ''"
            />
          </label>
          <label>
            <span class="flex items-center justify-between gap-1">
              <span>Didascalia <span class="font-normal text-faint">(facoltativa)</span></span>
              <span aria-hidden="true" class="font-mono text-xs font-normal text-faint"
                >{{ description.length }}/{{ MAX_DESC }}</span
              >
            </span>
            <input
              v-model="description"
              aria-label="Didascalia"
              type="text"
              placeholder="Dai un titolo al disegno"
              :maxlength="MAX_DESC"
            />
          </label>
        </fieldset>

        <div class="actions">
          <p v-if="error || postError" role="alert" class="mb-2 text-sm text-danger">
            {{ error || postError }}
          </p>
          <div class="flex items-center justify-between gap-2">
            <UiButton type="button" variant="ghost" @click="emit('update:open', false)"
              >Annulla</UiButton
            >
            <UiButton type="submit" :disabled="busy">
              <Icon v-if="saving" name="lucide:loader-circle" class="animate-spin" />
              <Icon v-else-if="preview" name="lucide:save" />
              <Icon v-else name="lucide:send" />
              {{ saving ? 'Salvo…' : preview ? 'Salva qui' : 'Pubblica' }}
            </UiButton>
          </div>
        </div>
      </div>
    </form>
  </UiModal>
</template>

<style scoped>
.editor {
  container-type: inline-size;
}
.layout {
  display: grid;
  gap: 14px;
  max-width: 380px;
  margin: auto;
}
.buttons,
.palette {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
}
.buttons {
  grid-template-columns: repeat(2, 1fr) 8px repeat(3, 1fr) 8px repeat(3, 1fr);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  border-radius: 10px;
  padding: 3px;
  align-items: center;
}
.buttons i {
  height: 18px;
  width: 1px;
  margin: auto;
  background: var(--color-border);
}
.tools button {
  display: grid;
  height: 36px;
  place-items: center;
  font-size: 18px;
  border-radius: 7px;
  transition:
    background 0.15s,
    color 0.15s;
}
.buttons button[disabled] {
  opacity: 0.3;
}
.buttons button[aria-pressed='true'] {
  background: var(--color-accent);
  color: white;
}
.buttons button.thickness[aria-pressed='true'] {
  color: var(--color-accent);
  background: #e7ecff;
}
.palette {
  margin-top: 6px;
}
.palette button {
  height: 40px;
}
.swatch {
  display: grid;
  place-items: center;
  width: min(7cqi, 25px);
  aspect-ratio: 1;
  background: currentColor;
  border-radius: 50%;
  transition: transform 0.18s;
}
.palette [aria-pressed='true'] .swatch {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
.paper {
  position: relative;
  isolation: isolate;
  width: min(100%, clamp(224px, 42svh, 380px));
  aspect-ratio: 1;
  margin: auto;
  border: 1px solid #c9c5b7;
  border-radius: 3px;
  box-shadow:
    0 3px 4px #30291c08,
    0 8px 18px #30291c06;
}
.paper::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, #34538526 1px, transparent 1.1px) center / 5% 5%;
  pointer-events: none;
}
.tip {
  display: none;
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  aspect-ratio: 1;
  box-shadow:
    0 0 0 1px #fff,
    0 0 0 2px #19191199;
  pointer-events: none;
}
.hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -40%) rotate(-7deg);
  color: var(--color-accent);
  pointer-events: none;
  user-select: none;
  font: italic 30px/1 var(--font-book);
  white-space: nowrap;
  letter-spacing: -0.045em;
}
.hint svg {
  width: 100%;
  height: 44px;
}
.details {
  display: grid;
  gap: 12px;
}
.details label {
  font-size: 14px;
  font-weight: 500;
}
.details input {
  display: block;
  width: 100%;
  margin-top: 4px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  padding: 8px 11px;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.4;
}
.details input::placeholder {
  color: var(--color-faint);
}
.details input:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}
@media (hover: hover) and (pointer: fine) {
  canvas {
    cursor: none;
  }
  canvas:hover + .tip {
    display: block;
  }
  .buttons button:enabled:not([aria-pressed='true']):hover {
    background: var(--color-surface-2);
  }
  .palette button:enabled:hover .swatch {
    transform: scale(1.1);
  }
}
@container (min-width: 590px) {
  .layout {
    max-width: none;
    grid-template-columns: 1.05fr 1fr;
    grid-template-rows: auto 1fr auto;
    gap: 18px 26px;
  }
  .paper {
    grid-area: 1 / 1 / 4 / 2;
    width: 100%;
    align-self: start;
    margin: 0;
  }
  .details {
    align-content: center;
    gap: 16px;
  }
}
@media (max-width: 680px) and (max-height: 820px) {
  .paper {
    width: min(100%, clamp(200px, 96svh - 364px, 42svh));
  }
  .layout,
  .details {
    row-gap: 8px;
  }
  .details input {
    padding-block: 6px;
  }
}
@media (max-width: 680px) and (max-height: 600px) {
  .layout,
  .details {
    row-gap: 4px;
  }
  .palette {
    margin-top: 0;
  }
}
</style>
