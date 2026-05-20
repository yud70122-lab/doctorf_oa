<template>
  <div :class="classObj" class="app-wrapper" :style="{ '--current-color': theme }">
    <div v-if="device === 'mobile' && sidebar.opened" class="drawer-bg" @click="handleClickOutside" />
    <sidebar v-if="!sidebar.hide" class="sidebar-container" />
    <div :class="{ hasTagsView: needTagsView, sidebarHide: sidebar.hide }" class="main-container">
      <div :class="{ 'fixed-header': fixedHeader }">
        <navbar @setLayout="setLayout" />
        <tags-view v-if="needTagsView" />
      </div>
      <app-main />
      <settings ref="settingRef" />
    </div>
  </div>
</template>

<script setup>
import { useWindowSize } from '@vueuse/core'
import Sidebar from './components/Sidebar/index.vue'
import { AppMain, Navbar, Settings, TagsView } from './components'
import SockJS from 'sockjs-client'
import Stomp from 'stompjs'

import useAppStore from '@/store/modules/app'
import { onMounted } from 'vue'
import Speech from 'speak-tts'
import useSettingsStore from '@/store/modules/settings'
const appStore = useAppStore()

const settingsStore = useSettingsStore()
const theme = computed(() => settingsStore.theme)
const sidebar = computed(() => useAppStore().sidebar)
const device = computed(() => useAppStore().device)
const needTagsView = computed(() => settingsStore.tagsView)
const fixedHeader = computed(() => settingsStore.fixedHeader)
const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === 'mobile'
}))

const { width, height } = useWindowSize()
const WIDTH = 992 // refer to Bootstrap's responsive design

function toggleSideBar() {
  appStore.toggleSideBar()
}

toggleSideBar()

watchEffect(() => {
  if (device.value === 'mobile' && sidebar.value.opened) {
    useAppStore().closeSideBar({ withoutAnimation: false })
  }
  if (width.value - 1 < WIDTH) {
    useAppStore().toggleDevice('mobile')
    useAppStore().closeSideBar({ withoutAnimation: true })
  } else {
    useAppStore().toggleDevice('desktop')
  }
})

function handleClickOutside() {
  useAppStore().closeSideBar({ withoutAnimation: false })
}

const settingRef = ref(null)
function setLayout() {
  settingRef.value.openSetting()
}

// const initWebsocket = () => {
//   // 链接websocket
//   let socket = new SockJS('http://47.93.58.109:9527/socket-js-stomp')
//   let stompClient = Stomp.over(socket)
//   const headers = {
//     'user-type': 'doc_ui',
//     'user-id': 1
//   }
//   stompClient.connect(headers, {}, function (frame) {
//     stompClient.subscribe('/topic/call', function (message) {
//       console.log('/stompClient:::::::::::::::::::::::::::::qqqqqqqqqqqqqqqqqqqqq')
//       const temp = JSON.parse(message.body)
//       speech.value.speak({ text: `请${temp.regNo}号患者到${temp.room}就诊` }).then(() => {
//         console.log('读取成功')
//       })
//     })
//     stompClient.subscribe('/topic/dispatch', function (message) {
//       settingsStore.changeDispatchState()
//     })
//     stompClient.subscribe('/topic/reservation', function (res) {
//       settingsStore.changeDispatchState()
//     })
//     stompClient.subscribe('/topic/remindh', function (res) {
//       settingsStore.changeDispatchState()
//     })
//   })
// }
// const speech = ref(null)
// function speechInit() {
//   speech.value = new Speech()
//   speech.value.setLanguage('zh-CN')
//   speech.value.init().then(() => {
//     console.log('语音播报初始化完成...')
//   })
// }
onMounted(() => {
  // initWebsocket()
  // speechInit()
})
</script>

<style lang="scss" scoped>
@import '@/assets/styles/mixin.scss';
@import '@/assets/styles/variables.module.scss';

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$base-sidebar-width});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.sidebarHide .fixed-header {
  width: 100%;
}

.mobile .fixed-header {
  width: 100%;
}
</style>
