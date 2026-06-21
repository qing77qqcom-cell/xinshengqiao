<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Bell, Volume2 } from 'lucide-vue-next'

interface Props {
  title: string
  subtitle?: string
  type?: 'success' | 'warning' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'success'
})

const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 100)
})

const bgColors = {
  success: 'bg-gradient-to-r from-success-light/90 to-success/90',
  warning: 'bg-gradient-to-r from-warning/90 to-primary/90',
  danger: 'bg-gradient-to-r from-danger-light/90 to-danger/90',
}

const iconColors = {
  success: 'text-white',
  warning: 'text-white',
  danger: 'text-white',
}
</script>

<template>
  <div 
    class="mx-3 px-4 py-3 rounded-xl flex items-center gap-3 slide-down"
    :class="[bgColors[props.type]]"
    :style="{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(-20px)' }"
  >
    <div class="flex items-center gap-2">
      <Bell :class="[iconColors[props.type]]" class="w-5 h-5" />
      <Volume2 :class="[iconColors[props.type]]" class="w-5 h-5" />
    </div>
    <div class="flex-1">
      <div :class="[iconColors[props.type]]" class="font-semibold text-sm">{{ props.title }}</div>
      <div 
        v-if="props.subtitle"
        :class="[iconColors[props.type]]" 
        class="text-xs opacity-80 mt-0.5"
      >
        {{ props.subtitle }}
      </div>
    </div>
  </div>
</template>
