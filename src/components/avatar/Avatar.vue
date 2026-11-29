<script setup lang="ts">
import { computed, ref, watch } from "vue";

defineOptions({ name: "FzAvatar", inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** The URL of the person's picture. Without it, or when it fails to load, the initials or the glyph show. */
    src?: string;
    /** The person's name. It gives the initials and the accessible name; without it, the avatar is hidden from assistive technology. */
    name?: string;
    size?: "sm" | "md" | "lg";
  }>(),
  { size: "md" },
);

const loaded = ref(false);
const failed = ref(false);

watch(
  () => props.src,
  () => {
    loaded.value = false;
    failed.value = false;
  },
);

const words = computed(() => (props.name ?? "").trim().split(/\s+/).filter(Boolean));

const initials = computed(() => {
  const list = words.value;
  const letter = (word: string | undefined) => Array.from(word ?? "")[0] ?? "";
  if (list.length < 2) return letter(list[0]).toUpperCase();
  return (letter(list[0]) + letter(list[list.length - 1])).toUpperCase();
});

const showImage = computed(() => Boolean(props.src) && !failed.value);
const named = computed(() => words.value.length > 0);
</script>

<template>
  <span
    v-bind="$attrs"
    data-part="Avatar"
    :data-size="props.size"
    :role="named ? 'img' : undefined"
    :aria-label="named ? words.join(' ') : undefined"
    :aria-hidden="named ? undefined : 'true'"
  >
    <span v-if="initials" class="initials" aria-hidden="true">{{ initials }}</span>
    <svg
      v-else
      class="glyph"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="9" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
    </svg>
    <img
      v-if="showImage"
      v-show="loaded"
      class="picture"
      :src="props.src"
      alt=""
      draggable="false"
      @load="loaded = true"
      @error="failed = true"
    />
  </span>
</template>

<style scoped>
[data-part="Avatar"] {
  --_size: var(--fz-size-avatar-md);
  --_font-size: var(--fz-font-size-body);

  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: var(--_size);
  height: var(--_size);
  overflow: hidden;
  border-radius: var(--fz-radius-full);
  background: var(--fz-color-surface-subtle);
  color: var(--fz-color-text-secondary);
  font-family: var(--fz-font-family-body);
  font-size: var(--_font-size);
  font-weight: var(--fz-font-weight-medium);
  line-height: var(--fz-line-height-tight);
  user-select: none;
  vertical-align: middle;
}

[data-size="sm"] {
  --_size: var(--fz-size-avatar-sm);
  --_font-size: var(--fz-font-size-small);
}

[data-size="lg"] {
  --_size: var(--fz-size-avatar-lg);
  --_font-size: var(--fz-font-size-large);
}

.initials {
  white-space: nowrap;
}

.glyph {
  width: 60%;
  height: 60%;
}

.picture {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
</style>
