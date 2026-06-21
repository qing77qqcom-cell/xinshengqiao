<script setup lang="ts">
import { ref, watch, nextTick, onMounted } from 'vue'
import { ArrowLeft, Smile, AlertTriangle, Send, Car } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'
import Bubble from '@/components/Bubble.vue'
import Waveform from '@/components/Waveform.vue'

const store = useAppStore()
const inputText = ref('')
const messagesContainer = ref<HTMLElement | null>(null)
const showQuickPhrase = ref(false)

watch(() => store.messages, async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}, { deep: true })

onMounted(() => {
  store.resetMessages()
})

const sendMessage = () => {
  if (!inputText.value.trim()) return
  store.addMessage(inputText.value.trim(), 'passenger')
  inputText.value = ''
  
  setTimeout(() => {
    store.simulateTyping('好的，马上就到')
  }, 1500)
}

const handleQuickPhrase = (phrase: typeof store.quickPhrases[0]) => {
  store.sendPhrase(phrase)
  showQuickPhrase.value = false
}

const goToEmergency = () => {
  store.triggerEmergency()
  store.setPage('S2E')
}

const goToS1 = () => {
  store.setPage('S1')
}

const goToS4 = () => {
  store.setPage('S4')
}

const goToS5 = () => {
  store.setPage('S5')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col">
    <div class="h-11 bg-gradient-to-r from-success-light to-success flex items-center px-4">
      <button 
        @click="goToS1"
        class="p-2 -ml-2 rounded-full hover:bg-white/20 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-white" />
      </button>
      <span class="ml-2 font-medium text-white">行程中</span>
      <div class="flex items-center gap-2 ml-auto">
        <Waveform :active="store.isListening" />
        <span class="text-sm font-medium text-white">心声桥 · 实时翻译中</span>
        <button
          @click="goToS4"
          class="ml-2 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          title="切换司机视角"
        >
          <Car class="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
    
    <div class="px-4 py-2 border-b border-border"
      :class="[store.driverListening ? 'bg-success-light/10' : 'bg-warning/10']">
      <div class="flex items-center gap-2">
        <svg v-if="store.driverListening" class="w-4 h-4 text-success-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
        <svg v-else class="w-4 h-4 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
        <span class="text-sm font-medium"
          :class="[store.driverListening ? 'text-success-light' : 'text-warning']">
          {{ store.driverListening ? '司机已开通实时听取翻译' : '司机已暂停实时听取' }}
        </span>
      </div>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4" ref="messagesContainer">
      <div class="text-xs text-text-tertiary mb-2 font-medium">司机语音 → 文字（实时显示）</div>
      
      <Bubble 
        v-for="msg in store.messages.filter(m => m.sender === 'driver')"
        :key="msg.id"
        :content="msg.content"
        :sender="msg.sender"
        :timestamp="msg.timestamp"
        :broadcasted="msg.broadcasted"
      />
      
      <div class="text-xs text-text-tertiary my-4 font-medium">我的回复 → 文字转语音给司机</div>
      
      <Bubble 
        v-for="msg in store.messages.filter(m => m.sender === 'passenger')"
        :key="msg.id"
        :content="msg.content"
        :sender="msg.sender"
        :timestamp="msg.timestamp"
        :broadcasted="msg.broadcasted"
      />
      
      <div 
        v-if="store.isListening"
        class="flex items-center gap-2 p-3 bg-blue-50 rounded-xl mb-3"
      >
        <Waveform active />
        <span class="text-sm text-text-secondary">[正在听...]</span>
      </div>
    </div>
    
    <div class="bg-white border-t border-border p-4 pb-2">
      <div class="flex items-center gap-3 mb-3">
        <button 
          @click="showQuickPhrase = !showQuickPhrase"
          class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-text-secondary hover:bg-gray-200 transition-colors"
        >
          <Smile class="w-5 h-5" />
        </button>
        <button 
          @click="goToEmergency"
          class="w-10 h-10 rounded-full bg-danger-light/10 flex items-center justify-center text-danger-light hover:bg-danger-light/20 transition-colors"
        >
          <AlertTriangle class="w-5 h-5" />
        </button>
        
        <div class="flex-1 relative">
          <input 
            v-model="inputText"
            @keyup.enter="sendMessage"
            type="text"
            placeholder="输入文字，将转为语音播报..."
            class="w-full h-10 pl-4 pr-12 bg-gray-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-success-light/50"
          />
          <button 
            @click="sendMessage"
            class="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-success-light flex items-center justify-center active:scale-90 transition-transform"
          >
            <Send class="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>
      
      <button 
        @click="goToS5"
        class="w-full py-3 bg-gradient-to-r from-primary to-primary-light text-white rounded-xl font-semibold active:scale-95 transition-transform"
      >
        结束行程
      </button>
    </div>
    
    <Transition name="slide-up">
      <div 
        v-if="showQuickPhrase"
        class="fixed bottom-0 left-0 right-0 max-w-[393px] mx-auto bg-white rounded-t-3xl shadow-2xl z-50 slide-up"
      >
        <div class="flex items-center justify-center py-3">
          <div class="w-10 h-1 bg-gray-300 rounded-full"></div>
        </div>
        <div class="px-4 pb-8">
          <div class="font-medium text-text-primary mb-4">快捷短语</div>
          <div class="space-y-3">
            <button 
              v-for="phrase in store.quickPhrases"
              :key="phrase.id"
              @click="handleQuickPhrase(phrase)"
              class="w-full py-3 rounded-xl text-left text-sm font-medium transition-colors"
              :class="[
                phrase.isEmergency 
                  ? 'bg-danger-light/10 text-danger-light' 
                  : 'bg-gray-50 text-text-primary active:bg-gray-100'
              ]"
            >
              {{ phrase.content }}
            </button>
            <button 
              class="w-full py-3 rounded-xl text-left text-sm font-medium text-text-tertiary active:bg-gray-50"
            >
              ＋ 添加自定义短语
            </button>
          </div>
          <button 
            @click="showQuickPhrase = false"
            class="w-full py-3 mt-4 bg-gray-100 rounded-xl text-text-secondary font-medium active:bg-gray-200"
          >
            关闭
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.35s ease-out;
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
</style>
