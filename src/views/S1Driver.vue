<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ArrowLeft, MessageSquare, MapPin, Clock, User } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import Banner from '@/components/Banner.vue'

const store = useAppStore()
const showMessagePreview = ref(false)
const previewMessage = ref('')

onMounted(() => {
  setTimeout(() => {
    showMessagePreview.value = true
    simulatePassengerMessage()
  }, 2000)
})

const simulatePassengerMessage = () => {
  const messages = ['好的我看到你了', '地面吧，不赶时间']
  let currentIndex = 0
  const typeMessage = () => {
    if (currentIndex >= messages.length) return
    const msg = messages[currentIndex]
    let charIndex = 0
    previewMessage.value = ''
    const interval = setInterval(() => {
      if (charIndex < msg.length) {
        previewMessage.value += msg[charIndex]
        charIndex++
      } else {
        clearInterval(interval)
        currentIndex++
        setTimeout(typeMessage, 1500)
      }
    }, 80)
  }
  typeMessage()
}

const goToS2Driver = () => {
  store.resetMessages()
  store.setPage('S2Driver')
}

const goToS0Home = () => {
  store.clearIdentity()
  store.setPage('S0Home')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col">
    <div class="h-11 bg-white flex items-center px-4 border-b border-border">
      <button 
        @click="goToS0Home"
        class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-text-primary" />
      </button>
      <span class="ml-2 font-medium text-text-primary">订单</span>
    </div>
    
    <div class="flex-1 overflow-y-auto">
      <Banner 
        title="心声桥已自动开启" 
        subtitle="乘客为听障用户，请使用语音或快捷短语沟通"
        type="success"
      />
      
      <div class="p-4 space-y-4">
        <div class="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
          <div class="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
            <User class="w-8 h-8 text-info" />
          </div>
          <div class="flex-1">
            <div class="font-semibold text-text-primary">乘客：小杨</div>
            <div class="flex items-center gap-3 mt-1 text-sm text-text-secondary">
              <span>听障用户 · 需沟通辅助</span>
            </div>
            <div class="flex items-center gap-2 mt-1 text-sm text-text-tertiary">
              <Clock class="w-3.5 h-3.5" />
              <span>预计 {{ store.driverInfo.arrivalTime }} 分钟到达</span>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <div class="flex items-start gap-3">
            <MapPin class="w-4 h-4 text-success-light shrink-0 mt-0.5" />
            <div class="flex-1">
              <div class="text-xs text-text-tertiary mb-0.5">上车点</div>
              <div class="text-sm font-medium text-text-primary">{{ store.rideInfo.pickup }}</div>
            </div>
          </div>
          <div class="flex items-start gap-3 mt-3">
            <div class="w-1 h-6 bg-border ml-1.5"></div>
          </div>
          <div class="flex items-start gap-3 mt-3">
            <MapPin class="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <div class="flex-1">
              <div class="text-xs text-text-tertiary mb-0.5">目的地</div>
              <div class="text-sm font-medium text-text-primary">{{ store.rideInfo.destination }}</div>
            </div>
          </div>
        </div>
        
        <div 
          v-if="showMessagePreview"
          class="bg-white rounded-2xl p-4 shadow-sm fade-in"
        >
          <div class="flex items-center gap-2 mb-2">
            <div class="w-2 h-2 rounded-full bg-success-light animate-pulse"></div>
            <span class="text-sm text-text-secondary">乘客发来消息</span>
          </div>
          <div class="text-sm text-text-primary font-medium">
            "{{ previewMessage }}"<span class="animate-pulse">|</span>
          </div>
        </div>
        
        <button 
          @click="goToS2Driver"
          class="w-full py-4 bg-gradient-to-r from-success-light to-success text-white rounded-2xl font-semibold text-lg shadow-lg shadow-success-light/30 active:scale-95 transition-transform"
        >
          开始行程
        </button>
      </div>
    </div>
    
    <div class="bg-white border-t border-border p-4">
      <button 
        @click="goToS2Driver"
        class="w-full py-3 bg-primary/10 rounded-xl flex items-center justify-center gap-2 text-primary font-medium active:bg-primary/20 transition-colors"
      >
        <MessageSquare class="w-4 h-4" />
        <span>发送消息</span>
      </button>
    </div>
  </div>
</template>
