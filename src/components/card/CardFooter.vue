<script setup lang="ts">
defineOptions({ name: "FzCardFooter" });

defineSlots<{
  /** The actions, usually Buttons or Links. */
  default(): unknown;
}>();
</script>

<template>
  <div data-part="Footer"><slot /></div>
</template>

<style scoped>
[data-part="Footer"] {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--fz-space-gap-sm);
}
</style>
