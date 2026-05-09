import { ref } from 'vue'

export function useToast() {
  const toastMsg = ref('')
  let timer = null

  function showToast(msg) {
    toastMsg.value = msg
    clearTimeout(timer)
    timer = setTimeout(() => {
      toastMsg.value = ''
    }, 1800)
  }

  return { toastMsg, showToast }
}
