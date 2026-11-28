<script setup lang="ts">
import { Comment, Fragment, isVNode, Text } from "vue";

defineOptions({ name: "FzSpinner", inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg";
    /** Visually hidden text the status announces when the default slot is empty. Not used when the default slot has content. */
    label?: string;
  }>(),
  { size: "md", label: "Loading" },
);

const slots = defineSlots<{
  /** Visible text beside the indicator that says what is loading, such as "Loading results". It is also what the status announces. */
  default?(): unknown;
}>();

/** Whether slot output shows anything: a false v-if or blank text leaves the slot empty. */
function hasContent(node: unknown): boolean {
  if (Array.isArray(node)) return node.some(hasContent);
  if (!isVNode(node)) return false;
  if (node.type === Comment) return false;
  if (node.type === Text) return String(node.children).trim() !== "";
  if (node.type === Fragment) return hasContent(node.children);
  return true;
}

// Called from the template, so each render looks at the slot's current output.
const hasText = () => hasContent(slots.default?.());
</script>

<template>
  <span v-bind="$attrs" role="status" data-part="Spinner" :data-size="props.size">
    <span class="indicator" aria-hidden="true">
      <svg class="ring" viewBox="0 0 24 24" fill="none" stroke="currentColor" focusable="false">
        <path d="M21 12a9 9 0 1 1-9-9" stroke-width="3" stroke-linecap="round" />
      </svg>
    </span>
    <span v-if="hasText()" class="text"><slot /></span>
    <span v-else class="hidden-label">{{ props.label }}</span>
  </span>
</template>

<style scoped>
/* The colour and the font family come from the surrounding text. */
[data-part="Spinner"] {
  --_font-size: var(--fz-font-size-body);
  --_icon-size: var(--fz-size-icon-md);

  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--fz-space-gap-sm);
  max-width: 100%;
  font-size: var(--_font-size);
  line-height: var(--fz-line-height-body);
}

[data-size="sm"] {
  --_font-size: var(--fz-font-size-small);
  --_icon-size: var(--fz-size-icon-sm);
}

[data-size="lg"] {
  --_font-size: var(--fz-font-size-large);
  --_icon-size: var(--fz-size-icon-lg);
}

.indicator {
  display: flex;
  flex: none;
  align-items: center;
}

/*
 * A zero-width space makes the indicator's box as tall as one line of text, so the ring is centred
 * on the first line however many lines the text takes.
 */
.indicator::before {
  content: "\200b";
}

.ring {
  width: var(--_icon-size);
  height: var(--_icon-size);
  animation-name: spin;
  animation-duration: var(--fz-motion-duration-loop);
  animation-timing-function: var(--fz-motion-easing-linear);
  animation-iteration-count: infinite;
}

.text {
  min-width: 0;
  overflow-wrap: anywhere;
}

/* Hidden from sight, read by assistive technology. */
.hidden-label {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  width: 0;
  height: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}

/* The arc stays, as a still indicator. */
@media (prefers-reduced-motion: reduce) {
  .ring {
    animation-name: none;
  }
}
</style>
