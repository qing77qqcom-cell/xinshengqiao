<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, Phone, X, AlertTriangle, Check, Clock } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const showCancelConfirm = ref(false)

const cancelEmergency = () => {
  store.cancelEmergency()
  store.goBack()
}

const goToPrevious = () => {
  store.goBack()
}

const call110 = () => {
  alert('正在拨打110...')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col relative">
    <div class="h-11 bg-gradient-to-r from-danger-light to-danger flex items-center px-4 pulse-danger">
      <button 
        @click="goToPrevious"
        class="p-2 -ml-2 rounded-full hover:bg-white/20 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-white" />
      </button>
      <span class="ml-2 font-medium text-white">行程中</span>
      <div class="flex items-center gap-2 ml-auto">
        <AlertTriangle class="w-4 h-4 text-white" />
        <span class="text-sm font-medium text-white">紧急求助已触发</span>
      </div>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4">
      <div class="bg-white rounded-2xl p-6 shadow-lg mb-4">
        <div class="flex items-center gap-2 mb-4">
          <AlertTriangle class="w-8 h-8 text-danger-light" />
          <span class="text-2xl font-bold text-danger-light">紧急求助已发送！</span>
        </div>
        
        <div class="space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 rounded-full bg-success-light/20 flex items-center justify-center">
              <Check class="w-4 h-4 text-success-light" />
            </div>
            <span class="text-sm text-text-primary">已通知紧急联系人：张女士（最高优先级）</span>
          </div>
          
          <div class="flex items-center gap-3">
            <div class="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
              <Clock class="w-4 h-4 text-warning" />
            </div>
            <span class="text-sm text-text-primary">平台安全客服响应中... (<span class="text-danger-light font-semibold">{{ store.countdown }}s</span>)</span>
          </div>
        </div>
      </div>
      
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-info/20 flex items-center justify-center">
            <svg class="w-4 h-4 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <div class="text-xs text-text-tertiary mb-0.5">当前位置</div>
            <div class="text-sm font-medium text-text-primary">朝阳区XX路与YY路交叉口</div>
            <div class="text-xs text-success-light mt-0.5">已发送给紧急联系人</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="bg-white border-t border-border p-4 pb-8">
      <div class="flex items-center gap-4">
        <button 
          @click="call110"
          class="flex-1 py-3.5 bg-danger-light text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg shadow-danger-light/30 active:scale-95 transition-transform"
        >
          <Phone class="w-5 h-5" />
          <span>直接拨打110</span>
        </button>
        <button 
          @click="showCancelConfirm = true"
          class="flex-1 py-3.5 bg-gray-100 text-text-secondary rounded-xl font-semibold flex items-center justify-center gap-2 active:bg-gray-200 transition-colors"
        >
          <X class="w-5 h-5" />
          <span>取消求助</span>
        </button>
      </div>
    </div>
    
    <Transition name="modal">
      <div 
        v-if="showCancelConfirm"
        class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 fade-in"
        @click.self="showCancelConfirm = false"
      >
        <div class="bg-white rounded-2xl p-6 w-[80%] max-w-sm bounce-animation">
          <div class="text-lg font-semibold text-text-primary mb-2">确认取消求助？</div>
          <div class="text-sm text-text-secondary mb-6">取消后将停止紧急通知，请确认您已安全。</div>
          <div class="flex items-center gap-4">
            <button 
              @click="showCancelConfirm = false"
              class="flex-1 py-2.5 bg-gray-100 text-text-secondary rounded-xl font-medium active:bg-gray-200"
            >
              继续求助
            </button>
            <button 
              @click="cancelEmergency"
              class="flex-1 py-2.5 bg-primary text-white rounded-xl font-medium active:scale-95"
            >
              确认取消
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .bg-white,
.modal-leave-to .bg-white {
  transform: scale(0.9);
}
</style>
