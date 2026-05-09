<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppIcon from './AppIcon.vue'
import D from '../data.js'

const ctaRef = ref(null)

function onMouseMove(e) {
  const el = ctaRef.value
  if (!el || window.innerWidth < 720) return
  const r = el.getBoundingClientRect()
  const dx = e.clientX - (r.left + r.width / 2)
  const dy = e.clientY - (r.top + r.height / 2)
  const dist = Math.hypot(dx, dy)
  if (dist < 140) {
    const k = 0.18
    el.style.transform = `translate(${dx * k}px, ${dy * k}px)`
  } else {
    el.style.transform = ''
  }
}

function onMouseLeave() {
  if (ctaRef.value) ctaRef.value.style.transform = ''
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseleave', onMouseLeave)
})
onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseleave', onMouseLeave)
})
</script>

<template>
  <section class="hero container" id="top">
    <div class="reveal">
      <span class="eyebrow">{{ D.person.available }} · {{ D.person.location }}</span>
    </div>
    <h1 class="reveal d1">
      <span>{{ D.person.name.split(' ')[0] }}</span>
      {{ ' ' }}
      <span class="stroke">{{ D.person.name.split(' ')[1] }}</span>
    </h1>
    <p class="lead hero-tag reveal d2">
      {{ D.person.tagline }} I build with
      <span style="color: var(--accent)">Vue 3</span>, ship fast, and care about every pixel.
    </p>
    <div class="hero-cta reveal d3">
      <a ref="ctaRef" href="#work" class="btn btn-primary">
        View work <AppIcon name="arrow" class="arrow" />
      </a>
      <a href="/Shashi_vuedev.pdf" download="Shashi_Lokini_Resume.pdf" class="btn">
        <AppIcon name="download" /> Résumé
      </a>
    </div>
    <div class="hero-meta reveal d4">
      <div v-for="s in D.stats" :key="s.label" class="stat">
        <div class="stat-num">{{ s.num }}</div>
        <div class="stat-label">{{ s.label }}</div>
      </div>
    </div>
    <div class="scroll-cue" aria-hidden="true">scroll <span class="line" /></div>
  </section>
</template>
