import { defineStore } from 'pinia'

export const commonPinia = defineStore('commonCounter', {
  state: () => ({
    count: 0,
    pageUnload: true,
    themeName: 'light' as 'dark' | 'light',
    lang: 'en',
    mdEditStatus: false,
    loginStatus: false,
    userInfo: {
      uid: '',
      username: ''
    } as { uid: string; username: string }
  }),
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    }
  },
  getters: {
    doubleCount: state => state.count * 2
  }
})
export const PmPinia = defineStore('PmCounter', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    }
  },
  getters: {
    doubleCount: state => state.count * 2
  }
})
