<script setup>
import AppIcon from "./AppIcon.vue";
import D from "../data.js";
</script>

<template>
  <section class="container" id="work">
    <div class="section-head reveal">
      <div>
        <div class="section-num">03 – Selected work</div>
        <h2 style="margin-top: 12px">
          Built With Great Teams.<br />
          <span style="color: var(--fg-muted); font-weight: 500"
            >projects I contributed to across companies.</span
          >
        </h2>
      </div>
      <a href="#contact" class="btn"
        >Brief me on yours <AppIcon name="arrow"
      /></a>
    </div>
    <div class="projects-grid">
      <article
        v-for="(project, i) in D.projects"
        :key="project.id"
        :class="[
          'proj-card glass reveal',
          project.feature && 'feature',
          `d${Math.min(i + 1, 3)}`,
        ]"
      >
        <!-- decorative cover -->
        <div class="proj-cover" aria-hidden="true">
          <div class="grid-bg" />
          <div
            class="blob"
            :style="{
              width: '60%',
              height: '70%',
              left: '-10%',
              top: '-20%',
              background: `radial-gradient(circle, ${project.tone[0]}, transparent 60%)`,
            }"
          />
          <div
            class="blob"
            :style="{
              width: '55%',
              height: '65%',
              right: '-15%',
              bottom: '-25%',
              background: `radial-gradient(circle, ${project.tone[1]}, transparent 60%)`,
            }"
          />
        </div>

        <div>
          <div class="proj-mark" :style="{ color: project.tone[0] }">
            {{ project.mark }}
          </div>
          <div style="margin-top: 22px">
            <h3
              :style="{
                fontSize: project.feature
                  ? 'clamp(28px, 3.4vw, 44px)'
                  : 'clamp(22px, 2.4vw, 30px)',
              }"
            >
              {{ project.title }}
            </h3>
            <p style="margin-top: 12px; max-width: 560px">
              {{ project.summary }}
            </p>
            <ul
              v-if="project.bullets"
              :class="['proj-bullets', project.feature && 'proj-bullets--grid']"
            >
              <li
                v-for="bullet in project.bullets"
                :key="bullet"
                class="proj-bullet"
              >
                <span
                  class="proj-bullet-dot"
                  :style="{
                    background: project.tone[0],
                    boxShadow: `0 0 6px ${project.tone[0]}80`,
                  }"
                />
                {{ bullet }}
              </li>
            </ul>
          </div>
          <div class="proj-tags">
            <span class="chip solid">{{ project.role }}</span>
            <span v-for="t in project.tech" :key="t" class="chip">{{ t }}</span>
          </div>
        </div>

        <div class="proj-foot">
          <div>
            <div class="proj-metric" :style="{ color: project.tone[0] }">
              {{ project.metric }}
            </div>
            <div class="proj-metric-label">{{ project.metricLabel }}</div>
          </div>
          <a class="proj-cta">
            {{ project.workedIn }} <AppIcon name="arrow" class="arrow" />
          </a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.proj-bullets {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.proj-bullets--grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 32px;
}

.proj-bullet {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: var(--fg-muted);
  line-height: 1.5;
}

.proj-bullet-dot {
  flex-shrink: 0;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  margin-top: 7px;
}

@media (max-width: 880px) {
  .proj-bullets--grid {
    grid-template-columns: 1fr;
  }
}
</style>
