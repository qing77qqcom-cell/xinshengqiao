import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Message {
  id: number
  content: string
  sender: 'driver' | 'passenger'
  timestamp: string
  broadcasted: boolean
}

export interface QuickPhrase {
  id: number
  content: string
  icon: string
  isEmergency: boolean
}

export const useAppStore = defineStore('app', () => {
  const currentPage = ref('S0Home')
  const previousPage = ref('S0Home')
  const identity = ref<'passenger' | 'driver' | null>(null)
  const communicationEnabled = ref(true)
  const messages = ref<Message[]>([])
  const isListening = ref(false)
  const driverListening = ref(true)
  const emergencyActive = ref(false)
  const countdown = ref(30)
  const quickPhrases = ref<QuickPhrase[]>([
    { id: 1, content: '好的，收到了', icon: 'check', isEmergency: false },
    { id: 2, content: '我在路边，黑色外套', icon: 'map-pin', isEmergency: false },
    { id: 3, content: '请靠边停车', icon: 'car', isEmergency: false },
    { id: 4, content: '我需要帮助！（紧急）', icon: 'alert-circle', isEmergency: true },
  ])
  
  const driverInfo = ref({
    name: '王师傅',
    rating: 4.9,
    plate: '京A·8K3D2',
    car: '黑色 帕萨特',
    arrivalTime: 3,
  })
  
  const rideInfo = ref({
    pickup: 'A座门口',
    destination: '阳光花园 3号楼',
    distance: 8.5,
    duration: 22,
    cost: 29.5,
    translateCount: 12,
    smoothness: 98,
    listeningPeriod: '09:30 - 10:15',
    listeningDuration: '45分钟',
    pauseCount: 2,
    pausePeriods: '09:45-09:48, 10:02-10:05',
  })

  const setPage = (page: string) => {
    previousPage.value = currentPage.value
    currentPage.value = page
  }

  const goBack = () => {
    const temp = currentPage.value
    currentPage.value = previousPage.value
    previousPage.value = temp
  }

  const toggleCommunication = () => {
    communicationEnabled.value = !communicationEnabled.value
  }

  const toggleDriverListening = () => {
    driverListening.value = !driverListening.value
  }

  const addMessage = (content: string, sender: 'driver' | 'passenger') => {
    messages.value.push({
      id: Date.now(),
      content,
      sender,
      timestamp: '刚刚',
      broadcasted: sender === 'passenger',
    })
  }

  const simulateTyping = (content: string, callback?: () => void) => {
    isListening.value = true
    let currentIndex = 0
    const interval = setInterval(() => {
      currentIndex++
      if (currentIndex >= content.length) {
        clearInterval(interval)
        isListening.value = false
        addMessage(content, 'driver')
        callback?.()
      }
    }, 80)
  }

  const triggerEmergency = () => {
    emergencyActive.value = true
    countdown.value = 30
    const interval = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(interval)
      }
    }, 1000)
  }

  const cancelEmergency = () => {
    emergencyActive.value = false
    countdown.value = 30
  }

  const sendPhrase = (phrase: QuickPhrase) => {
    addMessage(phrase.content, 'passenger')
    if (phrase.isEmergency) {
      triggerEmergency()
    }
  }

  const resetMessages = () => {
    messages.value = [
      { id: 1, content: '我到A座门口了，黑色车', sender: 'driver', timestamp: '刚刚', broadcasted: false },
      { id: 2, content: '系好安全带哦', sender: 'driver', timestamp: '10秒前', broadcasted: false },
      { id: 3, content: '好的我看到你了', sender: 'passenger', timestamp: '刚刚', broadcasted: true },
      { id: 4, content: '地面吧，不赶时间', sender: 'passenger', timestamp: '15秒前', broadcasted: true },
      { id: 5, content: '我需要接个电话，能否先关闭实时听取翻译？', sender: 'driver', timestamp: '20秒前', broadcasted: false },
      { id: 6, content: '好的，可以', sender: 'passenger', timestamp: '25秒前', broadcasted: true },
    ]
  }

  const setIdentity = (role: 'passenger' | 'driver') => {
    identity.value = role
  }

  const clearIdentity = () => {
    identity.value = null
  }

  return {
    currentPage,
    previousPage,
    identity,
    communicationEnabled,
    messages,
    isListening,
    driverListening,
    emergencyActive,
    countdown,
    quickPhrases,
    driverInfo,
    rideInfo,
    setPage,
    setIdentity,
    clearIdentity,
    toggleCommunication,
    toggleDriverListening,
    addMessage,
    simulateTyping,
    triggerEmergency,
    cancelEmergency,
    sendPhrase,
    resetMessages,
    goBack,
  }
})
