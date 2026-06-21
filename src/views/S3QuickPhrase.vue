<script setup lang="ts">
import { ArrowLeft, X } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

const handlePhrase = (phrase: typeof store.quickPhrases[0]) => {
  store.sendPhrase(phrase)
  store.setPage('S2')
}

const goToS2 = () => {
  store.setPage('S2')
}
</script>

<template>
  <div class="min-h-screen bg-bg-page flex flex-col">
    <div class="h-11 bg-white flex items-center px-4 border-b border-border">
      <button 
        @click="goToS2"
        class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-text-primary" />
      </button>
      <span class="ml-2 font-medium text-text-primary">快捷短语</span>
      <button 
        @click="goToS2"
        class="ml-auto p-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <X class="w-5 h-5 text-text-tertiary" />
      </button>
    </div>
    
    <div class="flex-1 overflow-y-auto p-4">
      <div class="bg-white rounded-2xl p-4 shadow-sm">
        <div class="flex items-center justify-center py-2 mb-4">
          <div class="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
        
        <div class="space-y-3">
          <button 
            v-for="phrase in store.quickPhrases"
            :key="phrase.id"
            @click="handlePhrase(phrase)"
            class="w-full py-4 rounded-xl text-left text-base font-medium transition-all active:scale-[0.98]"
            :class="[
              phrase.isEmergency 
                ? 'bg-danger-light/10 text-danger-light border border-danger-light/30' 
                : 'bg-gray-50 text-text-primary active:bg-gray-100'
            ]"
          >
            {{ phrase.content }}
          </button>
          
          <button 
            class="w-full py-4 rounded-xl text-left text-base font-medium text-text-tertiary active:bg-gray-50"
          >
            ＋ 添加自定义短语
          </button>
        </div>
      </div>
    </div>
    
    <div class="p-4">
      <button 
        @click="goToS2"
        class="w-full py-3 bg-gray-100 text-text-secondary rounded-xl font-medium active:bg-gray-200"
      >
        关闭
      </button>
    </div>
  </div>
</template>
