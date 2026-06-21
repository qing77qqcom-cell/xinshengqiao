<script setup lang="ts">

import { ArrowLeft, Star, User, Shield, Check, Zap, Clock, Pause } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()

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
      <span class="ml-2 font-medium text-text-primary">行程结束</span>
    </div>
    
    <div class="flex-1 overflow-y-auto">
      <div class="bg-gradient-to-br from-success-light to-success p-6 text-white">
        <div class="flex items-center gap-2 mb-2">
          <Check class="w-6 h-6" />
          <span class="text-lg font-semibold">行程完成</span>
        </div>
        <p class="text-white/80 text-sm">感谢您使用心声桥服务</p>
      </div>
      
      <div class="p-4 -mt-4 space-y-4">
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <User class="w-6 h-6 text-info" />
            </div>
            <div class="flex-1">
              <div class="font-semibold text-text-primary">乘客：小杨</div>
              <div class="flex items-center gap-2 mt-1">
                <Star class="w-4 h-4 text-warning fill-warning" />
                <span class="text-sm text-text-secondary">5.0 分</span>
              </div>
            </div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 py-4 border-y border-border">
            <div class="text-center">
              <div class="text-lg font-bold text-text-primary">{{ store.rideInfo.distance }}</div>
              <div class="text-xs text-text-tertiary">里程(km)</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-bold text-text-primary">{{ store.rideInfo.duration }}</div>
              <div class="text-xs text-text-tertiary">时长(分钟)</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-bold text-primary">¥{{ store.rideInfo.cost }}</div>
              <div class="text-xs text-text-tertiary">费用</div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <div class="flex items-center gap-2 mb-3">
            <Shield class="w-4 h-4 text-success-light" />
            <span class="font-medium text-text-primary">心声桥服务统计</span>
          </div>
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Zap class="w-4 h-4 text-info" />
                <span class="text-sm text-text-secondary">翻译次数</span>
              </div>
              <span class="font-semibold text-text-primary">{{ store.rideInfo.translateCount }} 次</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Star class="w-4 h-4 text-warning" />
                <span class="text-sm text-text-secondary">沟通顺畅度</span>
              </div>
              <span class="font-semibold text-text-primary">{{ store.rideInfo.smoothness }}%</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Clock class="w-4 h-4 text-success-light" />
                <span class="text-sm text-text-secondary">实时听取翻译时段</span>
              </div>
              <span class="font-semibold text-text-primary">{{ store.rideInfo.listeningPeriod }}</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Clock class="w-4 h-4 text-success-light" />
                <span class="text-sm text-text-secondary">实时听取翻译时长</span>
              </div>
              <span class="font-semibold text-text-primary">{{ store.rideInfo.listeningDuration }}</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Pause class="w-4 h-4 text-warning" />
                <span class="text-sm text-text-secondary">暂停翻译次数</span>
              </div>
              <span class="font-semibold text-text-primary">{{ store.rideInfo.pauseCount }} 次</span>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Pause class="w-4 h-4 text-warning" />
                <span class="text-sm text-text-secondary">暂停翻译时段</span>
              </div>
              <span class="font-semibold text-text-primary text-xs">{{ store.rideInfo.pausePeriods }}</span>
            </div>
          </div>
        </div>
        
        <div class="bg-success-light/10 rounded-2xl p-4 border border-success-light/20">
          <div class="flex items-center gap-2 mb-2">
            <Check class="w-4 h-4 text-success-light" />
            <span class="font-medium text-success-light">无障碍出行勋章</span>
          </div>
          <p class="text-sm text-text-secondary">您已成功协助听障乘客完成出行，感谢您的耐心与帮助！</p>
        </div>
        
        <button 
          @click="goToS0Home"
          class="w-full py-4 bg-gradient-to-r from-primary to-primary-light text-white rounded-2xl font-semibold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
        >
          返回首页
        </button>
      </div>
    </div>
  </div>
</template>
