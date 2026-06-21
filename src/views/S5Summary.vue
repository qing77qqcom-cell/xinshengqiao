<script setup lang="ts">
import { ref } from 'vue'
import { ArrowLeft, Star, User, Shield, Check, Zap, Clock, Pause, Phone } from 'lucide-vue-next'
import { useAppStore } from '@/stores/app'

const store = useAppStore()
const feedback = ref<'good' | 'neutral' | 'bad' | null>(null)

const selectFeedback = (type: 'good' | 'neutral' | 'bad') => {
  feedback.value = type
}

const goToS0Home = () => {
  store.clearIdentity()
  store.setPage('S0Home')
}
</script>

<template>
  <div class="h-screen bg-bg-page flex flex-col overflow-hidden">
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
        <!-- 司机信息 -->
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <div class="flex items-center gap-4 mb-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <User class="w-6 h-6 text-info" />
            </div>
            <div class="flex-1">
              <div class="font-semibold text-text-primary">司机：王师傅</div>
              <div class="flex items-center gap-2 mt-1">
                <Star class="w-4 h-4 text-warning fill-warning" />
                <span class="text-sm text-text-secondary">4.9 分</span>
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

        <!-- 心声桥服务统计 -->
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

        <!-- 翻译反馈 -->
        <div class="bg-white rounded-2xl p-4 shadow-sm">
          <div class="font-medium text-text-primary mb-3">本次翻译是否准确？</div>
          <div class="flex items-center justify-center gap-6">
            <button
              @click="selectFeedback('good')"
              class="flex flex-col items-center gap-1 p-3 rounded-xl transition-all"
              :class="[feedback === 'good' ? 'bg-success-light/10 text-success-light' : 'text-text-tertiary active:bg-gray-50']"
            >
              <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span class="text-sm">准确</span>
            </button>
            <button
              @click="selectFeedback('neutral')"
              class="flex flex-col items-center gap-1 p-3 rounded-xl transition-all"
              :class="[feedback === 'neutral' ? 'bg-warning/10 text-warning' : 'text-text-tertiary active:bg-gray-50']"
            >
              <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm">一般</span>
            </button>
            <button
              @click="selectFeedback('bad')"
              class="flex flex-col items-center gap-1 p-3 rounded-xl transition-all"
              :class="[feedback === 'bad' ? 'bg-danger-light/10 text-danger-light' : 'text-text-tertiary active:bg-gray-50']"
            >
              <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
              </svg>
              <span class="text-sm">不准</span>
            </button>
          </div>
        </div>

        <!-- 无障碍出行勋章 -->
        <div class="bg-success-light/10 rounded-2xl p-4 border border-success-light/20">
          <div class="flex items-center gap-2 mb-2">
            <Check class="w-4 h-4 text-success-light" />
            <span class="font-medium text-success-light">无障碍出行勋章</span>
          </div>
          <p class="text-sm text-text-secondary">您已成功使用心声桥完成出行，感谢您的信任与支持！</p>
        </div>
      </div>
    </div>

    <div class="bg-white border-t border-border p-4">
      <div class="flex items-center gap-4">
        <button class="flex-1 py-3 bg-gray-50 rounded-xl flex items-center justify-center gap-2 text-text-secondary font-medium active:bg-gray-100">
          <Star class="w-5 h-5" />
          <span>评价司机</span>
        </button>
        <button class="flex-1 py-3 bg-gray-50 rounded-xl flex items-center justify-center gap-2 text-text-secondary font-medium active:bg-gray-100">
          <Phone class="w-5 h-5" />
          <span>联系客服</span>
        </button>
      </div>
    </div>
  </div>
</template>
