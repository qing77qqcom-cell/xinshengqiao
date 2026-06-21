<script setup lang="ts">
import { ref } from 'vue'
import { User, Car, Shield } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const selectedRole = ref<'passenger' | 'driver' | null>(null)

const selectPassenger = () => {
  selectedRole.value = 'passenger'
  store.setIdentity('passenger')
  setTimeout(() => {
    store.setPage('S0')
  }, 300)
}

const selectDriver = () => {
  selectedRole.value = 'driver'
  store.setIdentity('driver')
  setTimeout(() => {
    store.setPage('S1Driver')
  }, 300)
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-primary via-primary-light to-warning flex flex-col items-center justify-center p-6">
    <!-- Logo -->
    <div class="text-center mb-10">
      <div class="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center mx-auto mb-4 bounce-animation">
        <Shield class="w-10 h-10 text-white" />
      </div>
      <h1 class="text-3xl font-bold text-white mb-2">心声桥</h1>
      <p class="text-white/80 text-sm">AI 实时双向翻译 · 无障碍沟通</p>
    </div>

    <!-- Role Cards -->
    <div class="w-full space-y-4">
      <!-- Passenger Card -->
      <button
        @click="selectPassenger"
        class="w-full p-6 bg-white/10 backdrop-blur-lg rounded-3xl border-2 border-transparent transition-all duration-300 spring-animation"
        :class="[selectedRole === 'passenger' ? 'border-white bg-white/20 scale-[1.02] shadow-lg' : 'hover:bg-white/15']"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <User class="w-7 h-7 text-white" />
          </div>
          <div class="flex-1 text-left">
            <h3 class="text-xl font-bold text-white mb-1">我是乘客</h3>
            <p class="text-white/70 text-sm">需要沟通辅助，接收语音转文字</p>
          </div>
          <div class="w-6 h-6 rounded-full border-2 border-white/50 flex items-center justify-center"
            :class="[selectedRole === 'passenger' ? 'bg-white' : '']"
          >
            <svg v-if="selectedRole === 'passenger'" class="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </button>

      <!-- Driver Card -->
      <button
        @click="selectDriver"
        class="w-full p-6 bg-white/10 backdrop-blur-lg rounded-3xl border-2 border-transparent transition-all duration-300 spring-animation"
        :class="[selectedRole === 'driver' ? 'border-white bg-white/20 scale-[1.02] shadow-lg' : 'hover:bg-white/15']"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <Car class="w-7 h-7 text-white" />
          </div>
          <div class="flex-1 text-left">
            <h3 class="text-xl font-bold text-white mb-1">我是司机</h3>
            <p class="text-white/70 text-sm">为乘客提供语音播报服务</p>
          </div>
          <div class="w-6 h-6 rounded-full border-2 border-white/50 flex items-center justify-center"
            :class="[selectedRole === 'driver' ? 'bg-white' : '']"
          >
            <svg v-if="selectedRole === 'driver'" class="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </button>
    </div>

    <!-- Footer -->
    <div class="mt-12 text-center">
      <p class="text-white/60 text-xs">滴滴出行 · 无障碍出行计划</p>
    </div>
  </div>
</template>

<style scoped>
.bounce-animation {
  animation: bounceIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes bounceIn {
  0% { transform: scale(0); opacity: 0; }
  60% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}
</style>
