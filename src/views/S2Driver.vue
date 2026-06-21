<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { ArrowLeft, Volume2, VolumeX, AlertTriangle } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import Bubble from '@/components/Bubble.vue'

const store = useAppStore()
const messagesContainer = ref<HTMLElement | null>(null)

const allMessages = computed(() => store.messages)

watch(() => store.messages, async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}, { deep: true })

const toggleListening = () => {
  store.toggleDriverListening()
}

const sendPhrase = (text: string) => {
  store.addMessage(text, 'driver')
}

const goToS1Driver = () => {
  store.setPage('S1Driver')
}

const goToS2EDriver = () => {
  store.triggerEmergency()
  store.setPage('S2EDriver')
}

const goToS5Driver = () => {
  store.setPage('S5Driver')
}
</script>

<template>
  <div class="h-screen bg-bg-page flex flex-col overflow-hidden">
    <div class="h-11 bg-white flex items-center px-4 border-b border-border">
      <button 
        @click="goToS1Driver"
        class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-text-primary" />
      </button>
      <div class="flex items-center gap-2 ml-2">
        <div class="w-2 h-2 rounded-full bg-success-light animate-pulse"></div>
        <span class="font-medium text-text-primary">行程中</span>
      </div>
      <button 
        @click="goToS2EDriver"
        class="ml-auto p-2 rounded-full hover:bg-danger/10 transition-colors"
      >
        <AlertTriangle class="w-5 h-5 text-danger" />
      </button>
    </div>
    
    <div class="px-4 py-3 flex items-center justify-between border-b border-border"
      :class="[store.driverListening ? 'bg-gradient-to-r from-success-light/10 to-success/5' : 'bg-warning/10']">
      <div class="flex items-center gap-2">
        <Volume2 v-if="store.driverListening" class="w-4 h-4 text-success-light" />
        <VolumeX v-else class="w-4 h-4 text-warning" />
        <span class="text-sm font-medium"
          :class="[store.driverListening ? 'text-success-light' : 'text-warning']">
          {{ store.driverListening ? '实时听取语音，为乘客翻译' : '已暂停实时听取' }}
        </span>
      </div>
      <div class="text-xs text-text-tertiary">目的地 {{ store.rideInfo.destination }}</div>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4" ref="messagesContainer">
      <div v-if="allMessages.length === 0" class="text-center py-12">
        <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
          <Volume2 class="w-8 h-8 text-text-tertiary" />
        </div>
        <p class="text-sm text-text-tertiary">等待消息...</p>
      </div>
      
      <div v-else>
        <div class="text-xs text-text-tertiary mb-2 font-medium">乘客语音 → 文字（实时显示）</div>
        
        <Bubble 
          v-for="msg in allMessages.filter(m => m.sender === 'passenger')"
          :key="msg.id"
          :content="msg.content"
          :sender="msg.sender"
          :timestamp="msg.timestamp"
          :broadcasted="msg.broadcasted"
          perspective="driver"
        />
        
        <div class="text-xs text-text-tertiary my-4 font-medium">我的回复 → 文字转语音给乘客</div>
        
        <Bubble 
          v-for="msg in allMessages.filter(m => m.sender === 'driver')"
          :key="msg.id"
          :content="msg.content"
          :sender="msg.sender"
          :timestamp="msg.timestamp"
          :broadcasted="msg.broadcasted"
          perspective="driver"
        />
      </div>
    </div>
    
    <div class="bg-bg-page p-4 pb-2 space-y-3">
      <button
        @click="toggleListening"
        class="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold text-lg transition-all select-none"
        :class="[
          store.driverListening
            ? 'bg-gradient-to-r from-success-light/20 to-success/10 text-success-light border border-success-light/30'
            : 'bg-gradient-to-r from-warning/20 to-warning/10 text-warning border border-warning/30'
        ]"
      >
        <Volume2 v-if="store.driverListening" class="w-6 h-6" />
        <VolumeX v-else class="w-6 h-6" />
        <span>{{ store.driverListening ? '实时听取语音，为乘客翻译' : '继续实时听取语音' }}</span>
      </button>
      
      <button
        v-if="store.driverListening"
        @click="toggleListening"
        class="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold text-lg bg-gray-100 text-text-secondary active:bg-gray-200 transition-all"
      >
        <VolumeX class="w-6 h-6" />
        <span>暂停实时听取语音，并通知乘客</span>
      </button>
      
      <div class="bg-white rounded-2xl p-4 shadow-sm">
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
      
      <div class="bg-warning/10 rounded-2xl p-4 border border-warning/20">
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
    
    <div class="bg-white border-t border-border p-4">
      <button 
        @click="goToS5Driver"
        class="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl font-semibold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
      >
        到达目的地
      </button>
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
