<script setup>
import D from '../data.js'
</script>

<template>
  <section class="container" id="education">
    <div class="section-head reveal">
      <div>
        <div class="section-num">06 – Education & Certifications</div>
        <h2 style="margin-top: 12px">Foundations.</h2>
      </div>
    </div>
    <div class="edu-grid">
      <div class="edu-card glass reveal">
        <div class="section-num">Education</div>
        <div class="edu-list">
          <div v-for="e in D.education" :key="e.school" class="edu-row">
            <div>
              <div class="school">{{ e.school }}</div>
              <div class="degree">{{ e.degree }}</div>
            </div>
            <div class="meta">{{ e.meta }}</div>
          </div>
        </div>
      </div>
      <div class="edu-card glass reveal d2">
        <div class="section-num">Certifications</div>
        <div class="edu-list">
          <div v-for="e in D.certs" :key="e.school" class="edu-row">
            <div>
              <div class="school">{{ e.school }}</div>
              <div class="degree">{{ e.degree }}</div>
            </div>
            <div class="meta">{{ e.meta }}</div>
          </div>
          <div class="edu-row">
            <div>
              <div class="school" style="color: var(--fg-dim)">More on the way</div>
              <div class="degree">Currently exploring TypeScript + Nuxt 3 + Vitest</div>
            </div>
            <div class="meta">2026</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
