<script setup>
import AppIcon from './AppIcon.vue'
import D from '../data.js'

const year = new Date().getFullYear()

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer>
    <div class="container footer-row">
      <div class="footer-copy">
        © {{ year }} {{ D.person.name }} · Vue 3 · May {{ year }}
      </div>
      <div class="footer-actions">
        <a :href="`mailto:${D.person.email}`" aria-label="Email"><AppIcon name="mail" /></a>
        <a href="#" aria-label="GitHub"><AppIcon name="github" /></a>
        <a href="#" aria-label="LinkedIn"><AppIcon name="linkedin" /></a>
        <button @click="scrollTop" class="kbd-btn footer-top-btn">
          Back to top
          <AppIcon name="arrowDown" style="transform: rotate(180deg)" />
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-copy {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  color: var(--fg-dim);
  letter-spacing: 0.04em;
}

.footer-actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.footer-top-btn {
  padding: 6px 10px;
}

@media (max-width: 480px) {
  .footer-actions {
    gap: 14px;
  }

  .footer-top-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
