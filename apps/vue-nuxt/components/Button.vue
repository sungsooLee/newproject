<script setup lang="ts">
import { type PropType } from "vue";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "xs" | "sm" | "md" | "lg";
type ButtonType = "button" | "submit" | "reset";

const { variant, size, type } = defineProps({
  variant: {
    type: String as PropType<ButtonVariant>,
    default: "primary",
    validator: (value: string) => ["primary", "secondary"].includes(value),
  },
  size: {
    type: String as PropType<ButtonSize>,
    default: "md",
    validator: (value: string) => ["xs", "sm", "md", "lg"].includes(value),
  },
  type: {
    type: String as PropType<ButtonType>,
    default: "button",
    validator: (value: string) => ["button", "submit", "reset"].includes(value),
  },
});
</script>

<template>
  <button :class="['btn', variant, size]" :type="type">
    <slot />
  </button>
</template>
