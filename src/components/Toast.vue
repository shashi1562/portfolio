<script setup>
defineProps({ message: String })
</script>

<template>
  <div :class="['toast', message && 'show']">{{ message }}</div>
</template>
