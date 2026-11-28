<script setup lang="ts">
defineOptions({ name: "FzCardBody" });

defineSlots<{
  /** The body content. */
  default(): unknown;
}>();
</script>

<template>
  <div data-part="Body"><slot /></div>
</template>

<style scoped>
[data-part="Body"] {
  min-width: 0;
}
</style>
