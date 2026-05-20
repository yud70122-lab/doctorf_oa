<template>
  <!-- 就诊大屏 -->
  <div>
    <div class="main">
      <el-card class="main-card">
        <!-- <div class="header flex-row just-between align-center">
          <div :span="6" class="font35 fontW600">范大夫视光门诊</div>
          <div :span="9" class="font35 fontW600">诊区三楼</div>
          <div :span="9" class="font22 fontW600 time-body">
            <span>{{ nowDate }}</span>
            <div style="padding-left: 5px">{{ nowTime }}</div>
          </div>
        </div> -->

        <div class="middle flex-column">
          <el-row class="title flex-row text-center font30">
            <el-col :span="5">诊室</el-col>
            <el-col :span="10">就诊中</el-col>
            <el-col :span="9">排队中</el-col>
          </el-row>
          <div style="height: calc(100% - 60px); margin-top: 5px">
            <el-row
              :gutter="20"
              class="flex-row text-center font20 row-item"
              v-for="(item, index) in dataList"
              :key="index"
            >
              <el-col class="contant" :span="5">
                <div class="room-name name-text">{{ item.room }}</div>
              </el-col>
              <el-col class="contant" :span="10">
                <div class="room-name scrolling-text" v-if="item.jiuzhen.includes(',')" style="text-align: left">
                  <span>{{ item.jiuzhen }}</span>
                </div>
                <div v-else class="room-name" style="text-align: center">
                  <span>{{ item.jiuzhen }}</span>
                </div>
              </el-col>
              <el-col class="contant" :span="9">
                <div class="room-name scrolling-text" style="text-align: left">
                  <span>{{ item.paidui }}</span>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
        <div class="foot">
          <div class="text-body">
            <div style="display: flex; align-items: center">
              <div class="tip"></div>
              <span style="font-size: 32px">请{{ patientInfo.regNo }}{{ patientInfo.room }}就诊</span>
            </div>
            <div style="padding-left: 5px; display: flex; align-items: center; font-size: 28px">
              <span>{{ nowDate }}</span>
              <span style="padding-left: 5px">{{ nowTime }}</span>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>
<script setup name="Index">
import moment from 'moment'
import { largeListApi } from '@/api/system/wait'
import useSettingsStore from '@/store/modules/settings'
import SockJS from 'sockjs-client'
import Stomp from 'stompjs'
import { onMounted } from 'vue'
import Speech from 'speak-tts'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()

const settingsStore = useSettingsStore()
const nowTime = ref('')
const nowDate = ref('')
const dataList = ref([])

const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 999,
    patientName: null,
    patientStatus: null,
    waitTime: moment(new Date()).format('YYYY-MM-DD'),
    room: ''
  }
})
const { queryParams } = toRefs(data)
const { proxy } = getCurrentInstance()
const patientInfo = ref({})
const roomMap = ref({
  '诊室1-1': '诊室一拖一',
  '诊室1-2': '诊室一拖二',
  '诊室3-1': '诊室三拖一',
  '诊室3-2': '诊室三拖二'
})

onMounted(() => {
  initWebsocket()
  speechInit()
  setInterval(() => {
    getNowDate()
    getNowTime()
  }, 1000)
})
watch(
  () => settingsStore.dispatchState,
  () => {
    getList()
  }
)
function getNowDate() {
  const week = moment().day()
  let data = ''
  switch (week) {
    case 1:
      data = '星期一'
      break
    case 2:
      data = '星期二'
      break
    case 3:
      data = '星期三'
      break
    case 4:
      data = '星期四'
      break
    case 5:
      data = '星期五'
      break
    case 6:
      data = '星期六'
      break
    case 0:
      data = '星期日'
      break
  }
  const date = moment().format('YYYY-MM-DD')
  data += ' ' + date
  nowDate.value = data
}

function getNowTime() {
  const time = moment().format('HH:mm:ss')
  nowTime.value = ' ' + time
}

function formatName(val) {
  if (val.length === 2) {
    return val.substr(0, 1) + '*'
  }
  const regExp = /([\u4E00-\u9FA5]{1})([\u4E00-\u9FA5]*)([\u4E00-\u9FA5]{1})/

  return val.replace(regExp, '$1*$3')
}

/** 查询列表 */
function getList() {
  largeListApi().then(res => {
    if (res?.code === 200 && res.data) {
      let obj = res.data || {}
      let arr = []
      for (let key in obj) {
        let jiuzhenArr = [],
          paiduiArr = []
        if (obj[key]) {
          obj[key].patientOneList &&
            obj[key].patientOneList.forEach(n => {
              if (jiuzhenArr.length < 3) {
                n.nameStr = formatName(n.name)
                jiuzhenArr.push(`请${n.logNo}号（${n.nameStr}）就诊`)
              }
            })
          if (obj[key].patientZeroList && obj[key].patientZeroList.length) {
            let newArr = JSON.parse(JSON.stringify(obj[key].patientZeroList))
            newArr.reverse()
            newArr.forEach(n => {
              if (paiduiArr.length < 2) {
                n.nameStr = formatName(n.name)
                paiduiArr.push(`${n.logNo}号（${n.nameStr}）`)
              }
            })
          }

          if (!['挂号室', '分诊室', '结束'].includes(key)) {
            arr.push({
              room: key,
              jiuzhen: jiuzhenArr.length ? jiuzhenArr.join(',') : '',
              paidui: paiduiArr.length ? paiduiArr.join(',') : ''
            })
          }
        }
      }
      dataList.value = arr
    }
  })
}
getList()
const initWebsocket = () => {
  // 链接websocket
  let socket = new SockJS('http://47.93.58.109:9527/socket-js-stomp')
  // let socket = new SockJS('http://8.140.253.179:9527/socket-js-stomp')
  // let socket = new SockJS('http://192.168.3.130:9527/socket-js-stomp')
  let stompClient = Stomp.over(socket)
  const headers = {
    'user-type': 'doc_ui',
    'user-id': 1
  }
  stompClient.connect(headers, {}, function (frame) {
    stompClient.subscribe('/topic/call', function (message) {
      const temp = JSON.parse(message.body)
      let nameStr = formatName(temp.patientName)
      patientInfo.value.regNo = `${temp.regNo}号患者${nameStr}到`
      patientInfo.value.room = temp.room
      let roomName = temp.room.replace('-', '杠')
      for (let i = 0, len = 3; i < len; i++) {
        if (roomName.includes('咨询室')) {
          break
        }
        if(userStore.name === 'large' && !roomName.includes('瓦')) {
          speech.value.speak({ text: `请${temp.regNo}号患者${temp.patientName}到${roomName}就诊` }).then(() => {})
        } else if (userStore.name !== 'large' && roomName.includes('瓦')) {
          speech.value.speak({ text: `请${temp.regNo}号患者${temp.patientName}到${roomName}就诊` }).then(() => {})
        }
      }
      getList()
    })
    stompClient.subscribe('/topic/dispatch', function (message) {
      settingsStore.changeDispatchState()
    })
    stompClient.subscribe('/topic/reservation', function (res) {
      settingsStore.changeDispatchState()
    })
    stompClient.subscribe('/topic/remindh', function (res) {
      settingsStore.changeDispatchState()
    })
  })
}
const speech = ref(null)
function speechInit() {
  speech.value = new Speech()
  speech.value.setLanguage('zh-CN')
  speech.value.init().then(() => {
    console.log('语音播报初始化完成...')
  })
}
</script>
<style lang="scss" scoped>
.main {
  box-sizing: border-box;
  display: flex;
  flex-flow: column;
  background: #090998;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 99999;
  padding: 15px;
}
.main-card {
  height: 100%;
  width: 100%;
  background: #090998;
}
.middle {
  height: calc(100% - 80px);
  color: rgb(20, 190, 212);
  padding: 0 20px;
  overflow: auto;
  .title {
    padding: 8px;
    background: #090998;
    color: white;
    font-size: 43px;
    font-weight: 600;
    border-radius: 8px;
    margin-top: 10px;
  }
  .contant {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    .room-name {
      width: 100%;
      color: #fff;
      padding: 6px 10px;
      // overflow: hidden;
      // text-overflow: ellipsis;
      // white-space: nowrap;
      // text-align: center;
    }
  }
}
.header {
  height: 60px;
  color: #fff;
  background-color: #090998;
  padding: 0 24px 0 24px;
  border-radius: 5px;
}
.foot {
  padding: 10px;
  background: aliceblue;
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
  .text-body {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #090998;
    border-radius: 5px;
    color: white;
    padding: 0 20px;
  }
}
.tip {
  width: 20px;
  height: 20px;
  background: #e66c3c;
  border-radius: 50%;
  margin-right: 6px;
}
:deep(.el-card__body) {
  height: 100%;
}
.second {
  height: 60px;
  background: #090998;
  border-radius: 5px;
  margin-top: 10px;
  display: flex;
  align-items: center;
  padding-left: 20px;
  font-size: 28px;
  font-weight: 600;
  color: white;
}
.time-body {
  border: 1px solid;
  height: 50px;
  display: flex;
  align-items: center;
  padding: 20px;
  border-radius: 10px;
  line-height: 30px;
}
.row-item {
  // border: 1px solid white;
  background: #090998;
  margin-bottom: 5px;
  border-radius: 5px;
  height: 10%;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #fff;
}
.font20 {
  font-size: 38px;
  font-weight: 500;
}
.font22 {
  font-size: 22px;
}
.font35 {
  font-size: 40px;
}

.font30 {
  font-size: 46px;
}
.b-l {
  // border-left: 1px solid burlywood;
}
.b-r {
  // border-right: 1px solid burlywood;
}
</style>
<style>
.scrolling-text {
  overflow: hidden;
  white-space: nowrap;
  width: 100%;
}

.scrolling-text span {
  display: inline-block;
  padding-left: 100%;
  animation: marquee 20s linear infinite; /* 调整动画时长和效果 */
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}
.name-text {
  text-align-last: justify;
  text-align: justify;
}
</style>
