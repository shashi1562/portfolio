<script setup>
import D from '../data.js'
</script>

<template>
  <section class="container" id="stack">
    <div class="section-head reveal">
      <div>
        <div class="section-num">02 – Tech stack</div>
        <h2 style="margin-top: 12px">Battle-tested toolkit.</h2>
      </div>
      <p style="max-width: 320px">
        Vue-first by craft, framework-agnostic by mindset. The chips below are what I reach for — most days.
      </p>
    </div>
    <div class="stack-grid">
      <div
        v-for="(cluster, i) in D.stack"
        :key="cluster.label"
        :class="['stack-cluster glass reveal', `d${i + 1}`]"
      >
        <header>
          <h3>{{ cluster.label }}</h3>
          <span class="count">{{ String(cluster.items.length).padStart(2, '0') }}</span>
        </header>
        <div class="chips">
          <span v-for="item in cluster.items" :key="item" class="chip">{{ item }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
