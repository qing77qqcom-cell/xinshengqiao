<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowLeft, Phone, MapPin, AlertTriangle, User } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const countdown = ref(30)
let countdownInterval: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  countdown.value = 30
  countdownInterval = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--
    }
  }, 1000)
})

onUnmounted(() => {
  if (countdownInterval) {
    clearInterval(countdownInterval)
  }
})

const cancelEmergency = () => {
  store.cancelEmergency()
  store.setPage('S2Driver')
}

const goToS2Driver = () => {
  store.cancelEmergency()
  store.setPage('S2Driver')
}
</script>

<template>
  <div class="min-h-screen bg-danger flex flex-col">
    <div class="h-11 bg-danger/90 flex items-center px-4 border-b border-white/10">
      <button 
        @click="goToS2Driver"
        class="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-white" />
      </button>
      <span class="ml-2 font-medium text-white">紧急求助</span>
    </div>
    
    <div class="flex-1 overflow-y-auto p-6">
      <div class="text-center mb-8">
        <div class="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 pulse-danger">
          <AlertTriangle class="w-12 h-12 text-white" />
        </div>
        <h2 class="text-2xl font-bold text-white mb-2">紧急求助已触发</h2>
        <p class="text-white/70">系统正在通知紧急联系人</p>
      </div>
      
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl p-4 mb-4">
        <div class="flex items-center justify-center gap-2 mb-4">
          <span class="text-white/70 text-sm">自动拨打倒计时</span>
        </div>
        <div class="text-center">
          <span class="text-6xl font-bold text-white">{{ countdown }}</span>
          <span class="text-white/70 text-lg">秒</span>
        </div>
      </div>
      
      <button 
        @click="cancelEmergency"
        class="w-full py-4 bg-white/10 backdrop-blur-lg rounded-2xl font-semibold text-white active:bg-white/20 transition-colors"
      >
        取消求助（倒计时结束前）
      </button>
      
      <div class="mt-6 space-y-3">
        <button 
          class="w-full py-4 bg-white/10 backdrop-blur-lg rounded-2xl font-semibold text-white active:bg-white/20 transition-colors flex items-center justify-center gap-3"
        >
          <Phone class="w-5 h-5" />
          <span>立即拨打紧急联系人</span>
        </button>
        
        <button 
          class="w-full py-4 bg-white/10 backdrop-blur-lg rounded-2xl font-semibold text-white active:bg-white/20 transition-colors flex items-center justify-center gap-3"
        >
          <Phone class="w-5 h-5" />
          <span>拨打110</span>
        </button>
        
        <button 
          class="w-full py-4 bg-white/10 backdrop-blur-lg rounded-2xl font-semibold text-white active:bg-white/20 transition-colors flex items-center justify-center gap-3"
        >
          <Phone class="w-5 h-5" />
          <span>拨打120</span>
        </button>
      </div>
      
      <div class="mt-6 bg-white/10 backdrop-blur-lg rounded-2xl p-4">
        <div class="text-sm font-medium text-white mb-3">紧急联系人</div>
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <User class="w-6 h-6 text-white" />
          </div>
          <div class="flex-1">
            <div class="font-medium text-white">张女士（母亲）</div>
            <div class="text-sm text-white/70">已绑定</div>
          </div>
          <button class="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <Phone class="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
      
      <div class="mt-6 bg-white/10 backdrop-blur-lg rounded-2xl p-4">
        <div class="text-sm font-medium text-white mb-3">当前位置</div>
        <div class="flex items-start gap-3">
          <MapPin class="w-4 h-4 text-white shrink-0 mt-0.5" />
          <div class="text-sm text-white/80">北京市海淀区中关村大街1号</div>
        </div>
      </div>
    </div>
  </div>
</template>
