<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import AppIcon from './AppIcon.vue'
import D from '../data.js'

const props = defineProps({ open: Boolean })
const emit = defineEmits(['close'])

const q = ref('')
const active = ref(0)
const inputRef = ref(null)

const workSub = D.projects
  .slice(0, 3)
  .map((p) => p.title)
  .join(', ')

const items = [
  { key: '1', label: 'Hero', sub: 'Top of page', href: '#top' },
  { key: '2', label: 'About', sub: 'Background and stats', href: '#about' },
  { key: '3', label: 'Tech stack', sub: 'Frameworks, styling, tools', href: '#stack' },
  { key: '4', label: 'Selected work', sub: workSub, href: '#work' },
  { key: '5', label: 'Experience', sub: 'Journeyfront – 2022', href: '#experience' },
  { key: '6', label: 'Process', sub: 'How I ship', href: '#process' },
  { key: '7', label: 'Education', sub: 'Degrees and certifications', href: '#education' },
  { key: '8', label: 'Contact', sub: 'Form + direct details', href: '#contact' },
  { key: 'M', label: 'Email Shashi', sub: D.person.email, href: `mailto:${D.person.email}` },
]

const filtered = computed(() =>
  items.filter((i) =>
    (i.label + ' ' + i.sub).toLowerCase().includes(q.value.toLowerCase())
  )
)

watch(() => props.open, async (val) => {
  if (val) {
    q.value = ''
    active.value = 0
    await nextTick()
    inputRef.value?.focus()
  }
})

function navigate(item) {
  emit('close')
  if (item.href.startsWith('#')) {
    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    window.location.href = item.href
  }
}

function onKey(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = Math.min(active.value + 1, filtered.value.length - 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = Math.max(active.value - 1, 0)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const item = filtered.value[active.value]
    if (item) navigate(item)
  } else if (e.key === 'Escape') {
    emit('close')
  }
}
</script>

<template>
  <div
    :class="['cmdk-back', open && 'open']"
    @click="emit('close')"
    role="dialog"
    aria-modal="true"
    aria-label="Command palette"
  >
    <div class="cmdk" @click.stop @keydown="onKey">
      <input
        ref="inputRef"
        v-model="q"
        @input="active = 0"
        placeholder="Jump to a section, copy email…"
      />
      <div class="cmdk-list">
        <div v-if="filtered.length === 0" class="cmdk-item" style="color: var(--fg-dim)">
          No matches.
        </div>
        <div
          v-for="(item, i) in filtered"
          :key="item.label"
          :class="['cmdk-item', i === active && 'active']"
          @mouseenter="active = i"
          @click="navigate(item)"
        >
          <span class="ki">{{ item.key }}</span>
          <div style="display: flex; flex-direction: column; gap: 2px; flex: 1">
            <span class="label">{{ item.label }}</span>
            <span class="sub">{{ item.sub }}</span>
          </div>
          <AppIcon name="arrow" />
        </div>
      </div>
      <div class="cmdk-foot">
        <span><span class="kbd">↑</span> <span class="kbd">↓</span> navigate</span>
        <span><span class="kbd">↵</span> open</span>
        <span><span class="kbd">esc</span> close</span>
      </div>
    </div>
  </div>
</template>
