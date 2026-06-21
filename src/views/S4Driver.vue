<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { Volume2, Check, Mic, ArrowLeft, Car } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
const store = useAppStore()
const isRecording = ref(false)
const recordingTime = ref(0)
const messagesContainer = ref<HTMLElement | null>(null)
let recordingInterval: ReturnType<typeof setInterval> | null = null
let autoSendTimer: ReturnType<typeof setTimeout> | null = null

const passengerMessages = computed(() =>
  store.messages.filter(m => m.sender === 'passenger')
)

watch(() => store.messages, async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}, { deep: true })

const startRecording = () => {
  isRecording.value = true
  recordingTime.value = 0
  recordingInterval = setInterval(() => {
    recordingTime.value++
  }, 1000)
  // 模拟自动识别并发送（2秒后）
  autoSendTimer = setTimeout(() => {
    if (isRecording.value) {
      stopRecording()
      sendDriverMessage('好的，马上就到')
    }
  }, 2500)
}

const stopRecording = () => {
  isRecording.value = false
  recordingTime.value = 0
  if (recordingInterval) {
    clearInterval(recordingInterval)
    recordingInterval = null
  }
  if (autoSendTimer) {
    clearTimeout(autoSendTimer)
    autoSendTimer = null
  }
}

const sendDriverMessage = (text: string) => {
  store.addMessage(text, 'driver')
}

const sendPhrase = (text: string) => {
  sendDriverMessage(text)
}

const goToS2 = () => {
  store.setPage('S2')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col">
    <!-- 顶部导航 -->
    <div class="h-11 bg-white flex items-center px-4 border-b border-border">
      <button
        @click="goToS2"
        class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-text-primary" />
      </button>
      <div class="flex items-center gap-2 ml-2">
        <Car class="w-4 h-4 text-text-secondary" />
        <span class="font-medium text-text-primary">行程中</span>
      </div>
      <span class="ml-auto text-sm text-text-secondary">乘客：小杨</span>
    </div>

    <!-- 消息区域 -->
    <div class="flex-1 overflow-y-auto p-4" ref="messagesContainer">
      <!-- 空状态 -->
      <div v-if="passengerMessages.length === 0" class="text-center py-12">
        <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
          <Volume2 class="w-8 h-8 text-text-tertiary" />
        </div>
        <p class="text-sm text-text-tertiary">等待乘客消息...</p>
      </div>

      <!-- 乘客消息列表 -->
      <div v-else class="space-y-3">
        <div
          v-for="msg in passengerMessages"
          :key="msg.id"
          class="bg-white rounded-2xl p-4 shadow-sm fade-in"
        >
          <div class="flex items-center gap-2 mb-2">
            <Volume2 class="w-4 h-4 text-success-light" />
            <span class="text-sm font-medium text-text-secondary">乘客说：</span>
          </div>
          <div class="text-text-primary font-medium mb-2">"{{ msg.content }}"</div>
          <div class="flex items-center gap-1 text-xs text-success-light">
            <Check class="w-3 h-3" />
            <span>已播报</span>
            <span class="text-text-tertiary">{{ msg.timestamp }}</span>
          </div>
        </div>
      </div>

      <!-- 分隔提示 -->
      <div class="text-xs text-text-tertiary my-4 font-medium text-center">
        按住说话，自动转文字发给乘客
      </div>

      <!-- 录音按钮 -->
      <button
        @mousedown="startRecording"
        @mouseup="stopRecording"
        @mouseleave="stopRecording"
        @touchstart.prevent="startRecording"
        @touchend.prevent="stopRecording"
        class="w-full py-6 rounded-2xl flex flex-col items-center justify-center gap-2 font-semibold text-lg transition-all select-none"
        :class="[
          isRecording
            ? 'bg-danger-light text-white shadow-lg shadow-danger-light/30 scale-[0.98]'
            : 'bg-gradient-to-r from-gray-100 to-gray-50 text-text-secondary active:scale-[0.98]'
        ]"
      >
        <div class="flex items-center gap-3">
          <Mic class="w-6 h-6" :class="isRecording ? 'animate-pulse' : ''" />
          <span>{{ isRecording ? '🔴 录音中' : '按住说话' }}</span>
        </div>
        <!-- 录音波形 -->
        <div v-if="isRecording" class="flex items-center gap-0.5 mt-1">
          <div
            v-for="i in 5"
            :key="i"
            class="w-1 bg-white/80 rounded-full wave-active"
            :style="{
              height: `${8 + Math.random() * 16}px`,
              animationDelay: `${i * 0.1}s`
            }"
          ></div>
        </div>
        <span v-if="isRecording" class="text-xs font-normal opacity-80">{{ recordingTime }}s</span>
      </button>

      <!-- 常用语 -->
      <div class="bg-white rounded-2xl p-4 shadow-sm mt-4">
        <div class="text-sm font-medium text-text-secondary mb-3">常用语：</div>
        <div class="flex flex-wrap gap-2">
          <button
            @click="sendPhrase('我到楼下了')"
            class="px-4 py-2.5 bg-gray-50 rounded-xl text-sm text-text-primary active:bg-gray-100 active:scale-95 transition-all"
          >
            我到楼下了
          </button>
          <button
            @click="sendPhrase('请系好安全带')"
            class="px-4 py-2.5 bg-gray-50 rounded-xl text-sm text-text-primary active:bg-gray-100 active:scale-95 transition-all"
          >
            请系好安全带
          </button>
          <button
            @click="sendPhrase('到了，带好物品')"
            class="px-4 py-2.5 bg-gray-50 rounded-xl text-sm text-text-primary active:bg-gray-100 active:scale-95 transition-all"
          >
            到了，带好物品
          </button>
          <button
            @click="sendPhrase('请问空调温度合适吗')"
            class="px-4 py-2.5 bg-gray-50 rounded-xl text-sm text-text-primary active:bg-gray-100 active:scale-95 transition-all"
          >
            请问空调温度合适吗
          </button>
        </div>
      </div>

      <!-- 提示卡片 -->
      <div class="bg-warning/10 rounded-2xl p-4 mt-4 border border-warning/20">
        <div class="flex items-start gap-3">
          <div class="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center shrink-0 mt-0.5">
            <svg class="w-3.5 h-3.5 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="text-sm text-text-secondary leading-relaxed">
            <span class="font-medium text-text-primary">提示：</span>
            乘客为听障用户，请尽量面向前方说话，便于乘客读唇辅助。（系统将持续提供实时文字翻译）
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
