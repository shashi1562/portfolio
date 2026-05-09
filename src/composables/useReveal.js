import { onMounted, onUnmounted, nextTick } from 'vue'

export function useReveal() {
  let io = null

  onMounted(async () => {
    await nextTick()
    const els = document.querySelectorAll('.reveal:not(.in)')
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
  })

  onUnmounted(() => {
    io?.disconnect()
  })
}
