<script setup lang="ts">
const open = ref(false)
const links = [
  ['projects', 'Progetti'],
  ['experience', 'Percorso'],
  ['lab', 'Laboratorio'],
  ['notes', 'Bacheca']
]
const menu = ref<HTMLButtonElement>()
function closeMenu() {
  if (!open.value) return
  open.value = false
  menu.value?.focus()
}
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
</script>
<template>
  <header class="masthead shell" @keydown.esc="closeMenu">
    <NuxtLink to="/" class="brand" aria-label="Mirko Bosetti, home" @click="open = false"
      ><SignatureMark
    /></NuxtLink>
    <nav id="navigation" :class="{ open }" aria-label="Navigazione principale">
      <NuxtLink
        v-for="[hash, label] in links"
        :key="hash"
        :to="'/#' + hash"
        @click="open = false"
        >{{ label }}</NuxtLink
      >
    </nav>
    <NuxtLink class="text-link contact-link" to="/#contact" @click="open = false"
      >Scrivimi <Icon name="lucide:arrow-up-right"
    /></NuxtLink>
    <button
      ref="menu"
      class="menu"
      aria-controls="navigation"
      :aria-expanded="open"
      :aria-label="open ? 'Chiudi menu' : 'Apri menu'"
      @click="open = !open"
    >
      <Icon :name="open ? 'lucide:x' : 'lucide:menu'" />
    </button>
  </header>
</template>
<style scoped>
.masthead {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  height: clamp(82px, 7.7vw, 114px);
  font-size: clamp(1rem, 1.22vw, 1.12rem);
  letter-spacing: -0.025em;
  font-weight: 500;
  z-index: 5;
}
.brand {
  color: var(--color-accent);
  width: clamp(64px, 5.5vw, 82px);
  padding-block: 6px;
  transform: rotate(-5deg);
}
nav {
  display: flex;
  gap: clamp(22px, 3vw, 54px);
  align-items: center;
}
nav a {
  transition: color 0.2s;
  line-height: 44px;
}
nav a:hover {
  color: var(--color-accent);
}
.contact-link {
  font-weight: 550;
  gap: 0.25em;
}
.contact-link span {
  font-size: 1.28em;
}
.menu {
  display: none;
}
@media (max-width: 760px) {
  .masthead {
    gap: 16px;
    height: 74px;
  }
  .brand {
    width: 58px;
    margin-right: auto;
  }
  .menu {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    font-size: 23px;
    margin-right: -10px;
  }
  nav {
    display: none;
    position: absolute;
    inset: 100% -6% auto;
    background: var(--color-bg);
    padding: 10px 6% 36px;
    box-shadow: 0 12px 15px -15px #26242040;
    border-bottom: 1px solid var(--color-border);
  }
  nav.open {
    display: grid;
    gap: 0;
  }
  nav a {
    font-size: 1.4rem;
    line-height: 2.6;
    border-top: 1px solid var(--color-border);
  }
}
</style>
