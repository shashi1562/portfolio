<script setup>
import D from "../data.js";
</script>

<template>
  <section class="container" id="about">
    <div class="section-head reveal">
      <div>
        <div class="section-num">01 – About</div>
        <h2 style="margin-top: 12px">
          I turn complex flows into<br />
          <span style="color: var(--accent)">quiet, fast interfaces.</span>
        </h2>
      </div>
    </div>
    <div class="about-grid">
      <div>
        <p
          v-for="(para, i) in D.about"
          :key="i"
          :class="['lead reveal', `d${i + 1}`]"
          style="margin-bottom: 18px"
        >
          {{ para }}
        </p>
        <div class="now-row reveal d3">
          <span class="chip solid">Now · Frontend Dev @ Journeyfront</span>
          <span class="chip">Hyderabad, IN · UTC+5:30</span>
        </div>
      </div>
      <div class="about-stats reveal d2">
        <div v-for="s in D.stats" :key="s.label" class="stat-card glass">
          <div class="stat-num">{{ s.num }}</div>
          <div class="stat-label">{{ s.label }}</div>
          <div class="stat-sub">{{ s.sub }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
