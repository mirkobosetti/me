<script setup lang="ts">
const props = defineProps<{ open: boolean; title?: string; wide?: boolean }>()
const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const dialog = ref<HTMLDialogElement>()
function close() {
  emit('update:open', false)
}
function update() {
  if (!dialog.value) return
  if (props.open) dialog.value.showModal()
  else dialog.value.close()
}
watch(() => props.open, update, { flush: 'post' })
onMounted(update)
</script>
<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      :class="{ wide }"
      :aria-label="title"
      @cancel.prevent="close"
      @click.self="close"
    >
      <div class="modal-body">
        <div class="modal-heading flex items-center justify-between">
          <h3 class="text-2xl font-medium">{{ title }}</h3>
          <button
            type="button"
            class="grid size-10 place-items-center rounded-full hover:bg-surface-2"
            aria-label="Chiudi"
            @click="close"
          >
            <Icon name="lucide:x" class="text-xl" />
          </button>
        </div>
        <slot />
      </div>
    </dialog>
  </Teleport>
</template>
<style scoped>
dialog {
  position: fixed;
  max-height: 92dvh;
  width: min(92vw, 440px);
  margin: auto;
  border-radius: 16px;
  background: var(--color-bg);
  color: var(--color-text);
  outline: none;
  box-shadow: 0 20px 70px #17170f33;
}
dialog.wide {
  width: min(94vw, 736px);
}
.modal-body {
  padding: 20px;
}
.modal-heading {
  margin-bottom: 16px;
}
@media (max-width: 680px) and (max-height: 820px) {
  dialog.wide {
    max-height: 96dvh;
  }
  .wide .modal-body {
    padding-block: 12px;
  }
  .wide .modal-heading {
    margin-bottom: 8px;
  }
}
dialog::backdrop {
  background: #24221c75;
  backdrop-filter: blur(6px);
}
:global(html:has(dialog[open])) {
  overflow: hidden;
}
</style>
