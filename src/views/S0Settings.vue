<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, Volume2, ChevronRight, Zap } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const showToast = ref(false)

const toggleSwitch = () => {
  store.toggleCommunication()
  showToast.value = true
  setTimeout(() => {
    showToast.value = false
  }, 2000)
}

const goToS1 = () => {
  store.setPage('S1')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col">
    <div class="h-11 bg-white flex items-center px-4 border-b border-border">
      <button
        @click="goToS1"
        class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-text-primary" />
      </button>
      <span class="ml-2 font-medium text-text-primary">设置</span>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4 space-y-4">
      <div class="bg-white rounded-2xl p-5 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-success-light/20 flex items-center justify-center">
              <Volume2 class="w-5 h-5 text-success-light" />
            </div>
            <div>
              <h2 class="font-semibold text-text-primary">沟通辅助</h2>
              <p class="text-xs text-text-tertiary mt-0.5">帮助听障/语言障碍用户与司机顺畅沟通</p>
            </div>
          </div>
          
          <button 
            @click="toggleSwitch"
            class="relative w-12 h-7 rounded-full transition-colors duration-300"
            :class="[store.communicationEnabled ? 'bg-success-light' : 'bg-gray-300']"
          >
            <span 
              class="absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300"
              :class="[store.communicationEnabled ? 'left-6' : 'left-1']"
            ></span>
          </button>
        </div>
        <p class="text-sm text-text-secondary">行程中将自动启用实时翻译。</p>
      </div>
      
      <Transition name="fade">
        <div v-if="store.communicationEnabled" class="bg-white rounded-2xl p-5 shadow-sm">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-xl bg-info/20 flex items-center justify-center">
              <Zap class="w-5 h-5 text-info" />
            </div>
            <span class="font-medium text-text-primary">开启后将为您：</span>
          </div>
          <ul class="space-y-2 pl-13">
            <li class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="w-1.5 h-1.5 rounded-full bg-success-light shrink-0"></span>
              司机来电自动转为文字提示
            </li>
            <li class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="w-1.5 h-1.5 rounded-full bg-success-light shrink-0"></span>
              司机语音实时转文字显示
            </li>
            <li class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="w-1.5 h-1.5 rounded-full bg-success-light shrink-0"></span>
              您打字自动转为语音播报
            </li>
            <li class="flex items-center gap-3 text-sm text-text-secondary">
              <span class="w-1.5 h-1.5 rounded-full bg-success-light shrink-0"></span>
              紧急求助优先响应
            </li>
          </ul>
        </div>
      </Transition>
      
      <div class="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <h3 class="font-medium text-text-primary">快捷短语管理</h3>
          <p class="text-xs text-text-tertiary">预设常用语句，一键发送</p>
        </div>
        <ChevronRight class="w-5 h-5 text-text-tertiary" />
      </div>
      
      <div class="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
        <div>
          <h3 class="font-medium text-text-primary">紧急联系人</h3>
          <p class="text-xs text-text-tertiary">已绑定：张女士（母亲）</p>
        </div>
        <ChevronRight class="w-5 h-5 text-text-tertiary" />
      </div>
    </div>
    
    <Transition name="toast">
      <div 
        v-if="showToast"
        class="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white px-6 py-3 rounded-xl text-sm font-medium fade-in"
      >
        {{ store.communicationEnabled ? '已开启，下次行程自动生效' : '已关闭' }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.9);
}
</style>
