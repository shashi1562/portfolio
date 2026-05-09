<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import D from '../data.js'

const active = ref(D.experience[0].year)
let io = null

onMounted(() => {
  const items = document.querySelectorAll('[data-xp-year]')
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) active.value = e.target.dataset.xpYear
      })
    },
    { rootMargin: '-30% 0px -50% 0px' }
  )
  items.forEach((el) => io.observe(el))
})
onUnmounted(() => io?.disconnect())

function scrollToYear(year) {
  const el = document.querySelector(`[data-xp-year="${year}"]`)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - 120
  window.scrollTo({ top: y, behavior: 'smooth' })
}
</script>

<template>
  <section class="container" id="experience">
    <div class="section-head reveal">
      <div>
        <div class="section-num">04 – Experience</div>
        <h2 style="margin-top: 12px">A short, busy timeline.</h2>
      </div>
    </div>
    <div class="xp-grid">
      <aside class="xp-rail reveal">
        <button
          v-for="x in D.experience"
          :key="x.year"
          type="button"
          :class="['year', active === x.year && 'active']"
          @click="scrollToYear(x.year)"
          style="display: block; text-align: left; background: none; border: 0; padding: 8px 0; cursor: pointer; font: inherit; color: inherit; letter-spacing: 0.08em"
        >{{ active === x.year ? '▸ ' : '  ' }}{{ x.year }}</button>
      </aside>
      <div class="xp-list">
        <article
          v-for="(x, i) in D.experience"
          :key="x.year"
          :class="['xp-item glass reveal', `d${Math.min(i + 1, 3)}`]"
          :data-xp-year="x.year"
        >
          <header class="xp-head">
            <h3>{{ x.role }} <span class="at">@ {{ x.company }}</span></h3>
            <div class="dates">{{ x.dates }}</div>
          </header>
          <p>{{ x.scope }}</p>
          <ul>
            <li v-for="w in x.wins" :key="w">{{ w }}</li>
          </ul>
          <div class="xp-foot">
            <span v-for="t in x.tags" :key="t" class="chip">{{ t }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
