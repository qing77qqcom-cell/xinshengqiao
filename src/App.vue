<script setup lang="ts">
import { useAppStore } from '@/stores/app'
import S0Home from '@/views/S0Home.vue'
import S0Settings from '@/views/S0Settings.vue'
import S1RideSuccess from '@/views/S1RideSuccess.vue'
import S1Driver from '@/views/S1Driver.vue'
import S2Translation from '@/views/S2Translation.vue'
import S2Driver from '@/views/S2Driver.vue'
import S2EEmergency from '@/views/S2EEmergency.vue'
import S2EDriver from '@/views/S2EDriver.vue'
import S3QuickPhrase from '@/views/S3QuickPhrase.vue'
import S4Driver from '@/views/S4Driver.vue'
import S5Summary from '@/views/S5Summary.vue'
import S5Driver from '@/views/S5Driver.vue'

const store = useAppStore()

const getPageComponent = () => {
  switch (store.currentPage) {
    case 'S0Home':
      return S0Home
    case 'S0':
      return S0Settings
    case 'S1':
      return S1RideSuccess
    case 'S1Driver':
      return S1Driver
    case 'S2':
      return S2Translation
    case 'S2Driver':
      return S2Driver
    case 'S2E':
      return S2EEmergency
    case 'S2EDriver':
      return S2EDriver
    case 'S3':
      return S3QuickPhrase
    case 'S4':
      return S4Driver
    case 'S5':
      return S5Summary
    case 'S5Driver':
      return S5Driver
    default:
      return S0Home
  }
}
</script>

<template>
  <div class="app-container">
    <Transition name="page" mode="out-in">
      <component :is="getPageComponent()" :key="store.currentPage" />
    </Transition>
  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease-out;
}

.page-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
