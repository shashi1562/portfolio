<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import AppIcon from "./AppIcon.vue";

const props = defineProps({ theme: String });
const emit = defineEmits(["toggle-theme", "open-cmdk"]);

const shrunk = ref(false);

function onScroll() {
  shrunk.value = window.scrollY > 30;
}

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onUnmounted(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <div :class="['nav-wrap', shrunk && 'shrunk']">
    <nav class="nav" aria-label="Primary">
      <a href="#top" class="wordmark"> <span class="dot" />Shashi L. </a>
      <div class="nav-links">
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </div>
      <div class="nav-actions">
        <button
          class="kbd-btn"
          @click="emit('open-cmdk')"
          aria-label="Open command palette"
        >
          <span>Jump to</span>
          <span class="keys">
            <span class="kbd">⌘</span><span class="kbd">K</span>
          </span>
        </button>
        <button
          class="icon-btn"
          @click="emit('toggle-theme')"
          aria-label="Toggle theme"
        >
          <AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" />
        </button>
        <a
          href="#contact"
          class="btn btn-primary"
          style="padding: 9px 16px; font-size: 13.5px"
        >
          Get in touch <AppIcon name="arrow" />
        </a>
      </div>
    </nav>
  </div>
</template>
