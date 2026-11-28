<script setup lang="ts">
defineOptions({ name: "FzCard", inheritAttrs: false });

defineSlots<{
  /** CardHeader, CardBody and CardFooter, in this order. */
  default?(): unknown;
}>();
</script>

<template>
  <div v-bind="$attrs" data-part="Card">
    <slot />
  </div>
</template>

<style scoped>
[data-part="Card"] {
  display: flex;
  flex-direction: column;
  gap: var(--fz-space-gap-md);
  box-sizing: border-box;
  width: 100%;
  padding: var(--fz-space-inset-lg);
  border-radius: var(--fz-radius-surface);
  background-color: var(--fz-color-surface-raised);
  box-shadow: var(--fz-shadow-raised);
  color: var(--fz-color-text-primary);
  font-family: var(--fz-font-family-body);
  font-size: var(--fz-font-size-body);
  font-weight: var(--fz-font-weight-body);
  line-height: var(--fz-line-height-body);
  overflow-wrap: anywhere;
}
</style>
