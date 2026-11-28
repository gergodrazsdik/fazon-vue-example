<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "FzCardHeader" });

const props = withDefaults(
  defineProps<{
    /** The title's heading level, a whole number from 2 to 6. */
    level?: number;
  }>(),
  { level: 3 },
);

defineSlots<{
  /** The title text. */
  default(): unknown;
  /** A description shown below the title. */
  description?(): unknown;
}>();

const tag = computed(() => {
  const n = Math.round(Number(props.level));
  return `h${Number.isFinite(n) ? Math.min(6, Math.max(2, n)) : 3}`;
});
</script>

<template>
  <div data-part="Header">
    <component :is="tag" class="title"><slot /></component>
    <p v-if="$slots.description" class="description"><slot name="description" /></p>
  </div>
</template>

<style scoped>
[data-part="Header"] {
  display: flex;
  flex-direction: column;
  gap: var(--fz-space-gap-xs);
}

.title {
  margin: 0;
  color: var(--fz-color-text-primary);
  font-family: var(--fz-font-family-body);
  font-size: var(--fz-font-size-title);
  font-weight: var(--fz-font-weight-strong);
  line-height: var(--fz-line-height-tight);
}

.description {
  margin: 0;
  color: var(--fz-color-text-secondary);
  font-family: var(--fz-font-family-body);
  font-size: var(--fz-font-size-small);
  font-weight: var(--fz-font-weight-body);
  line-height: var(--fz-line-height-body);
}
</style>
