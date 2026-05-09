<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Nav from './components/Nav.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Stack from './components/Stack.vue'
import Projects from './components/Projects.vue'
import Experience from './components/Experience.vue'
import Process from './components/Process.vue'
import Education from './components/Education.vue'
import Testimonials from './components/Testimonials.vue'
import Contact from './components/Contact.vue'
import AppFooter from './components/AppFooter.vue'
import CmdK from './components/CmdK.vue'
import Toast from './components/Toast.vue'
import { useTheme } from './composables/useTheme'
import { useReveal } from './composables/useReveal'
import { useToast } from './composables/useToast'

const { theme, toggleTheme } = useTheme()
const { toastMsg, showToast } = useToast()
const cmdkOpen = ref(false)

useReveal()

function handleKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    cmdkOpen.value = !cmdkOpen.value
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Nav :theme="theme" @toggle-theme="toggleTheme" @open-cmdk="cmdkOpen = true" />
  <main id="main">
    <Hero />
    <About />
    <Stack />
    <Projects />
    <Experience />
    <Process />
    <Education />
    <Testimonials />
    <Contact :show-toast="showToast" />
  </main>
  <AppFooter />
  <CmdK :open="cmdkOpen" @close="cmdkOpen = false" />
  <Toast :message="toastMsg" />
</template>
