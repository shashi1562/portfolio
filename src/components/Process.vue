<script setup>
import D from '../data.js'
</script>

<template>
  <section class="container" id="process">
    <div class="section-head reveal">
      <div>
        <div class="section-num">05 – Process</div>
        <h2 style="margin-top: 12px">
          How a Figma file<br />becomes a shipped page.
        </h2>
      </div>
    </div>
    <div class="process">
      <div
        v-for="(step, i) in D.process"
        :key="step.num"
        :class="['process-step glass reveal', `d${Math.min(i + 1, 4)}`]"
      >
        <div class="num">{{ step.num }}</div>
        <h3>{{ step.title }}</h3>
        <p>{{ step.body }}</p>
      </div>
    </div>
  </section>
</template>
