import type { RouterConfig } from '@nuxt/schema'

export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // Wait until the outgoing Nuxt page has left before locating the new anchor.
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return new Promise((resolve) => {
        setTimeout(
          () => {
            const el = document.getElementById(to.hash.slice(1))
            resolve(el ? { el, behavior: reduce ? 'auto' : 'smooth' } : { top: 0 })
          },
          to.path === from.path || reduce ? 0 : 210
        )
      })
    }
    return { top: 0 }
  }
}
