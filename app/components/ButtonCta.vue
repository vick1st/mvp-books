<template>
  <button v-if="!to && !href" class="btn btn-primary" v-bind="$attrs">
    <slot />
  </button>
  <NuxtLink v-else-if="to" :to="to" class="btn btn-primary" v-bind="$attrs">
    <slot />
  </NuxtLink>
  <a v-else :href="href" target="_blank" rel="noopener noreferrer" class="btn btn-primary" v-bind="$attrs">
    <slot />
  </a>
</template>

<script setup>
defineProps(['to', 'href'])
</script>
