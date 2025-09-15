<template>
  <button 
    :class="['x-button', { primary: type === 'primary' }]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  type?: 'default' | 'primary'
}

withDefaults(defineProps<Props>(), {
  type: 'default'
});

defineEmits<{
  click: [event: MouseEvent]
}>();
</script>

<style scoped>
/* 组件样式在 lib/style.css 中定义 */
</style>
