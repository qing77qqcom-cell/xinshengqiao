<script setup lang="ts">
interface Props {
  active?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  active: true
})
</script>

<template>
  <div class="flex items-center gap-0.5">
    <div 
      class="w-1 bg-success-light rounded-full"
      :class="[props.active ? 'wave-active' : '']"
      :style="{ height: '8px', animationDelay: '0s' }"
    ></div>
    <div 
      class="w-1 bg-success-light rounded-full"
      :class="[props.active ? 'wave-active' : '']"
      :style="{ height: '16px', animationDelay: '0.1s' }"
    ></div>
    <div 
      class="w-1 bg-success-light rounded-full"
      :class="[props.active ? 'wave-active' : '']"
      :style="{ height: '8px', animationDelay: '0.2s' }"
    ></div>
  </div>
</template>
