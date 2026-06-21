<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Volume2, Check } from 'lucide-vue-next'

interface Props {
  content: string
  sender: 'driver' | 'passenger'
  timestamp: string
  broadcasted: boolean
  perspective?: 'passenger' | 'driver'
}

const props = defineProps<Props>()
const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 50)
})
</script>

<template>
  <div 
    class="flex mb-3 fade-in"
    :class="[
      (props.perspective === 'driver' ? props.sender === 'passenger' : props.sender === 'driver') ? 'justify-start' : 'justify-end'
    ]"
    :style="{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(10px)' }"
  >
    <div 
      v-if="(props.perspective === 'driver' ? props.sender === 'passenger' : props.sender === 'driver')"
      class="flex items-start gap-2 max-w-[85%]"
    >
      <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm shrink-0">
        {{ props.sender === 'driver' ? '🚗' : '👤' }}
      </div>
      <div class="flex flex-col">
        <div class="flex items-center gap-2 mb-1">
          <span class="text-xs text-text-secondary">{{ props.sender === 'driver' ? '王师傅' : '乘客' }}</span>
          <span class="text-xs text-text-tertiary">{{ props.timestamp }}</span>
        </div>
        <div class="bg-blue-50 text-text-primary px-4 py-2.5 rounded-2xl rounded-tl-md text-sm leading-relaxed">
          "{{ props.content }}"
        </div>
      </div>
    </div>
    
    <div 
      v-else
      class="flex flex-col items-end max-w-[85%]"
    >
      <div class="bg-gradient-to-r from-success-light to-success text-white px-4 py-2.5 rounded-2xl rounded-tr-md text-sm leading-relaxed relative">
        "{{ props.content }}"
        <div class="absolute right-2 top-1/2 -translate-y-1/2">
          <Volume2 class="w-3.5 h-3.5 opacity-80" />
        </div>
      </div>
      <div 
        v-if="props.broadcasted"
        class="flex items-center gap-1 mt-1 text-xs text-success-light"
      >
        <Check class="w-3 h-3" />
        <span>已播报</span>
        <span class="text-text-tertiary">{{ props.timestamp }}</span>
      </div>
    </div>
  </div>
</template>
