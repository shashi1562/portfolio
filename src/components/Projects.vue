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
          Built With AI.<br />
          <span style="color: var(--fg-muted); font-weight: 500"
            >side projects I shipped solo — every one of them live.</span
          >
        </h2>
      </div>
      <a
        class="btn"
        href="https://github.com/shashi1562?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        >All repos <AppIcon name="arrow"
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
          <div class="proj-top">
            <div class="proj-mark" :style="{ color: project.tone[0] }">
              {{ project.mark }}
            </div>
            <a
              class="proj-live-tag"
              :href="project.live"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Open ${project.title} live`"
            >
              <span
                class="proj-live-dot"
                :style="{
                  background: project.tone[0],
                  boxShadow: `0 0 8px ${project.tone[0]}`,
                }"
              />
              Live
            </a>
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
          <div class="proj-links">
            <a
              class="proj-cta"
              :href="project.live"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo <AppIcon name="arrow" class="arrow" />
            </a>
            <a
              class="proj-cta proj-cta--ghost"
              :href="project.source"
              target="_blank"
              rel="noopener noreferrer"
            >
              <AppIcon name="github" /> Code
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.proj-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.proj-live-tag {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: var(--surface-strong);
  font-family: "JetBrains Mono", monospace;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--fg-muted);
  transition: color var(--t-fast), border-color var(--t-fast);
}

.proj-live-tag:hover {
  color: var(--fg);
  border-color: var(--fg-dim);
}

.proj-live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: proj-pulse 2.4s ease-in-out infinite;
}

@keyframes proj-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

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

.proj-links {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.proj-cta--ghost {
  color: var(--fg-muted);
}

.proj-cta--ghost:hover {
  color: var(--fg);
}

@media (prefers-reduced-motion: reduce) {
  .proj-live-dot {
    animation: none;
  }
}

@media (max-width: 880px) {
  .proj-bullets--grid {
    grid-template-columns: 1fr;
  }
}
</style>
