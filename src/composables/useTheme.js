import { ref, watch, onMounted } from 'vue'

export function useTheme() {
  const theme = ref('dark')

  onMounted(() => {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved) {
      theme.value = saved
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      theme.value = 'light'
    }
    document.documentElement.dataset.theme = theme.value
  })

  watch(theme, (val) => {
    document.documentElement.dataset.theme = val
    localStorage.setItem('portfolio-theme', val)
  })

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
