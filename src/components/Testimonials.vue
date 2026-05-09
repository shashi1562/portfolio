<script setup>
import D from '../data.js'
</script>

<template>
  <section class="container" id="kind-words">
    <div class="section-head reveal">
      <div>
        <div class="section-num">07 – Colleagues say</div>
        <h2 style="margin-top: 12px">What colleagues say.</h2>
      </div>
    </div>
    <div class="quotes">
      <figure
        v-for="(t, i) in D.testimonials"
        :key="i"
        :class="['quote-card glass reveal', `d${i + 1}`]"
      >
        <span class="mark">"</span>
        <blockquote>{{ t.quote }}</blockquote>
        <figcaption class="who">
          <span class="ava">{{ t.ava }}</span>
          <div>
            <div class="who-name">{{ t.name }}</div>
            <div class="who-role">{{ t.role }}</div>
          </div>
        </figcaption>
      </figure>
    </div>
  </section>
</template>
