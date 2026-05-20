<template>
  <div class="app-container home">
    <el-row>
      <el-col class="card-box" :span="8" v-for="(item, index) in dataList" :key="index" @click="handleJump(item.key)">
        <el-card class="update-log">
          <template v-slot:header>
            <div class="clearfix">
              <span class="font14">{{ item.title }}</span>
            </div>
          </template>
          <div class="body flex-row just-between text-center align-center">
            <div class="flex-column">
              <div class="pad10 font24">
                {{ item.count }}
              </div>
              <div class="pad10 font14">
                {{ item.name }}
              </div>
            </div>
            <div class="pad10">
              <img :src="item.icon" style="width: 80px" alt="" />
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <div class="gong-zuo" v-show="show" @click="handleHidden">
      <el-card>
        <template #header>
          <Odometer style="width: 1em; height: 1em; vertical-align: middle" />
          <span style="vertical-align: middle">工作量</span>
        </template>
        <div
          class="el-table el-table--enable-row-hover el-table--medium"
          style="overflow-x: auto"
          @click="handleJump('5')"
        >
          <div ref="usedmemorya" style="height: 420px; width: 1200px" />
        </div>
      </el-card>
    </div>
    <el-row>
      <el-col :span="12" class="card-box" @click="handleJump('4')">
        <el-card>
          <template #header>
            <PieChart style="width: 1em; height: 1em; vertical-align: middle" />
            <span style="vertical-align: middle">新用户</span>
          </template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <div ref="commandstats" style="height: 420px" />
          </div>
        </el-card>
      </el-col>

      <el-col :span="12" class="card-box">
        <el-card>
          <template #header>
            <Odometer style="width: 1em; height: 1em; vertical-align: middle" />
            <span style="vertical-align: middle">工作量</span>
            <!-- 添加多选带筛选下拉列表 -->
            <!-- <el-select
              v-model="selectedDoctors"
              multiple
              collapse-tags
              filterable
              placeholder="筛选医生"
              style="width: 200px; margin-left: 10px"
              @change="handleDoctorChange"
            >
              <el-option
                v-for="doctor in doctorOptions"
                :key="doctor.userId"
                :label="doctor.userName"
                :value="doctor.userId"
              ></el-option>
            </el-select> -->
          </template>
          <div
            class="el-table el-table--enable-row-hover el-table--medium"
            style="overflow-x: auto"
            @click="handleJump('5')"
          >
            <!-- 工作量图表容器 -->
            <div ref="usedmemory" id="usedmemory" style="width: 100%; height: 300px"></div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="Index">
import icon_time from '/src/assets/icons/svg/time.svg'
import { getCache } from '@/api/monitor/cache'
import * as echarts from 'echarts'
import { listReservation } from '@/api/system/reservation'
import { newuserlistApi } from '@/api/system/newuserApi'
import { workloadStatisticslist } from '@/api/system/workloadStatisticsApi'
import { listRemind } from '@/api/system/remind'
import { listReg } from '@/api/system/reg'
import { useRouter } from 'vue-router'
import moment from 'moment'
import { listStatisticsApi } from '@/api/system/statistics'
import { listUser } from '@/api/system/user'
import { getDicts } from '@/api/system/dict/data'
const router = useRouter()

const cache = ref([])
const commandstats = ref(null)
const usedmemory = ref(null)
const usedmemorya = ref(null)
const { proxy } = getCurrentInstance()
const queryDocParams = ref({
  userName: ''
})
const dataList = ref([
  {
    title: '今日预约',
    name: '预约数',
    icon: icon_time,
    count: 0,
    key: '1'
  },
  {
    title: '今日提醒',
    name: '提醒数',
    icon: icon_time,
    count: 0,
    key: '2'
  },
  {
    title: '今日来诊',
    name: '就诊人数',
    icon: icon_time,
    count: 0,
    key: '3'
  }
])

const show = ref(false)
const chartInstance = ref(null)
workPrepareData() // 调用工作量数据准备函数刷新图表
function handleHidden() {
  show.value = false
}

function handleShow() {
  show.value = true
}
// 跳转
function handleJump(key) {
  if (key === '1') {
    router.push({ path: 'business/appointment' })
  } else if (key === '2') {
    router.push({ path: 'business/reminder' })
  } else if (key === '3') {
    router.push({ path: 'dataManagement/visitTodayStatistics' })
  } else if (key === '4') {
    router.push({ path: 'dataManagement/newUserStatistics' })
  } else if (key === '5') {
    router.push({ path: 'dataManagement/workloadStatistics' })
  }
}

/** 预约 */
function getBookedList() {
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).format('YYYY-MM-DD')
  listReservation({
    start: `${startDate} 00:00:00`,
    end: `${endDate} 23:59:59`
  }).then(res => {
    if (res?.code === 200 && res.total) {
      dataList.value[0].count = res.total
    }
  })
}

/** 提醒 */
function getRemindList() {
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).format('YYYY-MM-DD')
  listRemind({
    start: `${startDate} 00:00:00`,
    end: `${endDate} 23:59:59`
  }).then(res => {
    if (res?.code === 200 && res.total) {
      dataList.value[1].count = res.total
    }
  })
}

/** 今日来诊 */
function getRegList() {
  let startStr = `${moment(new Date()).format('YYYY-MM-DD')} 00:00:00`
  let endStr = `${moment(new Date()).format('YYYY-MM-DD')} 23:59:59`
  listReg({ start: startStr, end: endStr }).then(res => {
    if (res?.code === 200 && res.total) {
      dataList.value[2].count = res.total
    }
  })
}

getBookedList()
getRemindList()
getRegList()
getDocList()

/** 查询医生列表 */
function getDocList() {
  let param = {
    pageNum: 1,
    pageSize: 999
  }
  listUser(param).then(response => {
    doctorOptions.value = response.rows || []
  })
}
// 新用户获取data
function promisefn() {
  return new Promise((resolve, reject) => {
    newuserlistApi().then(response => {
      if (response?.code == 200) {
        resolve(response.data || {})
      }
    })
  })
}

// 新用户准备数据
function prepareData() {
  proxy.$modal.loading('正在加载新用户数据，请稍候！')
  promisefn().then(res => {
    let keyArr = [],
      arr = []
    proxy.$modal.closeLoading()
    if (JSON.stringify(res) != '{}') {
      for (var key in res) {
        keyArr.push(key)
        arr.push(res[key])
      }
    }
    const commandstatsIntance = echarts.init(commandstats.value)
    commandstatsIntance.setOption({
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b} : {c}'
      },
      xAxis: {
        type: 'category',
        data: keyArr
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          data: arr,
          type: 'line',
          markPoint: {
            data: [
              { type: 'max', name: 'Max' },
              { type: 'min', name: 'Min' }
            ]
          }
        }
      ]
    })
  })
}
prepareData()

// 工作量获取data
function workpromisefn(ids) {
  return new Promise((resolve, reject) => {
    let startDate = moment(new Date()).format('YYYY-MM-DD')
    let queryParams = {
      visitTime: startDate,
      delFlag: '0'
    }
    listStatisticsApi(proxy.addDateRange(queryParams), ids).then(response => {
      resolve(response.data || [])
    })
  })
}

// 工作量准备数据
// 添加下拉列表数据
const doctorOptions = ref([])
const selectedDoctors = ref([])

// 在workPrepareData函数中获取医生选项（示例）
function workPrepareData() {
  let docNameData = []
  let visitsData = []
  proxy.$modal.loading('正在加载工作量数据，请稍候！')
  getDicts('sys_show_doctor').then(async resp => {
    if (resp && resp.code === 200) {
      if (resp?.data?.length > 0) {
        let arr = []
        resp.data.forEach(element => {
          arr.push(element.dictValue)
        });
        workpromisefn(arr.join(",")).then(values => {
          values.map(item => {
            docNameData.push(item.nickName)
            visitsData.push(item.visitList.length || 0)
          })
          proxy.$modal.closeLoading()
          if (!chartInstance.value) {
            chartInstance.value = echarts.init(usedmemory.value)
          }
          chartInstance.value.setOption({
            tooltip: {
              trigger: 'item',
              formatter: '{a} <br/>{b} : {c}'
            },
            xAxis: {
              type: 'category',
              data: docNameData,
              axisTick: {
                alignWithLabel: true
              },
              axisLabel: {
                interval: 0
              }
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                data: visitsData,
                type: 'bar',
                showBackground: true,
                backgroundStyle: {
                  color: 'rgba(180, 180, 180, 0.2)'
                },
                barWidth: 30
              }
            ]
          })
        })
      } else {
        chartInstance.value.clear()
      }
    }
  })
}
</script>

<style scoped lang="scss">
.home {
  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }
  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }
  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-family: 'open sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;

    b {
      font-weight: 700;
    }
  }

  .update-log {
    ol {
      display: block;
      list-style-type: decimal;
      margin-block-start: 1em;
      margin-block-end: 1em;
      margin-inline-start: 0;
      margin-inline-end: 0;
      padding-inline-start: 40px;
    }
  }
  .gong-zuo {
    position: fixed;
    z-index: 9999;
    top: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 1s ease-in;
  }
}
</style>
