<template>
  <div>
    <div class="app-container">
      <el-row>
        <!--医生-->
        <el-col :span="8" class="card-box">
          <el-card class="form_card" shadow="never">
            <div class="head-container">
              <el-input
                v-model="searchForm.docName"
                placeholder="请输入医生姓名"
                clearable
                prefix-icon="Search"
                style="margin-bottom: 20px; width: 220px"
              />
              <el-date-picker
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                v-model="searchForm.dateList"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
            </div>
            <div class="head-btn">
              <el-button type="primary" @click="search">搜索</el-button>
              <el-button type="primary" icon="Plus" @click="addRelation">新增</el-button>
            </div>
            <div class="head-container">
              <el-table
                highlight-current-row
                v-loading="rLoading"
                min-width="160"
                :data="relationList"
                @current-change="handleCurrentChange"
              >
                <el-table-column
                  label="医生姓名"
                  align="center"
                  key="docName"
                  prop="docName"
                  :show-overflow-tooltip="true"
                />
                <el-table-column
                  label="部门"
                  align="center"
                  key="deptName"
                  prop="deptName"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    {{ roomMap[scope.row.deptId] }}
                  </template>
                </el-table-column>
                <el-table-column label="操作" align="center" width="100" class-name="small-padding fixed-width">
                  <template #default="scope">
                    <el-button link type="primary" icon="Delete" @click.stop="handleDeleteR(scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <pagination
                v-show="relTotal > 0"
                :total="relTotal"
                layout="prev, pager, next"
                v-model:page="relPa.pageNum"
                v-model:limit="relPa.pageSize"
                @pagination="getRelationList"
              />
            </div>
          </el-card>
        </el-col>

        <!--预约日期-->
        <el-col :span="8">
          <el-col class="card-box">
            <el-card class="date-box" shadow="never">
              <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                  <el-button type="primary" plain icon="Plus" @click="handleAddDate">新增预约日期</el-button>
                </el-col>
              </el-row>

              <el-table v-loading="loading" :data="dateList" highlight-current-row @current-change="handleDateChange">
                <el-table-column
                  label="预约日期"
                  :show-overflow-tooltip="true"
                  align="center"
                  key="preDate"
                  prop="preDate"
                  min-width="160"
                />
                <el-table-column label="操作" align="center" width="160" class-name="small-padding fixed-width">
                  <template #default="scope">
                    <el-button link type="primary" icon="Edit" @click.stop="handleAddTime(scope.row)">时段</el-button>

                    <el-button link type="primary" icon="Delete" @click.stop="handleDelDete(scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
              <pagination
                v-show="dateTotal > 0"
                :total="dateTotal"
                layout="prev, pager, next"
                v-model:page="datePa.pageNum"
                v-model:limit="datePa.pageSize"
                @pagination="getDateList"
              />
            </el-card>
          </el-col>
        </el-col>

        <!--预约时段-->
        <el-col :span="8">
          <el-col class="card-box">
            <el-card class="time-box" shadow="never">
              <el-row :gutter="10" class="mb8">
                <el-col :span="1.5"></el-col>
              </el-row>
              <el-table v-loading="loading" :data="timeList">
                <el-table-column
                  label="预约时段"
                  :show-overflow-tooltip="true"
                  align="center"
                  key="preTime"
                  prop="preTime"
                  min-width="160"
                />
                <el-table-column label="操作" align="center" width="100" class-name="small-padding fixed-width">
                  <template #default="scope">
                    <el-button link type="primary" icon="Delete" @click.stop="handleShiduanDel(scope.row)">删除</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-card>
          </el-col>
        </el-col>
      </el-row>

      <!-- 科室&医生关联关系弹窗 -->
      <el-dialog
        :title="relationTitle"
        v-model="relationOpen"
        width="600px"
        append-to-body
        :close-on-click-modal="false"
      >
        <el-form ref="relationRef" :model="relationForm" :rules="rules" label-width="80px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="科室名称" prop="deptId">
                <el-select clearable v-model="relationForm.deptId" placeholder="选择科室" @change="roomChange">
                  <el-option v-for="item in roomList" :key="item.id" :label="item.room" :value="item.id" />
                </el-select>
              </el-form-item>
              <el-form-item label="医生姓名" prop="docId">
                <el-select clearable v-model="relationForm.docId" placeholder="选择医生">
                  <el-option v-for="item in docList" :key="item.docId" :label="item.docName" :value="item.docId" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="submitRelationForm">确 定</el-button>
            <el-button @click="relationOpen = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 新增预约日期 -->
      <el-dialog title="预约日期" v-model="openDate" width="600px" append-to-body :close-on-click-modal="false">
        <el-form ref="dateFormRef" :model="dateForm" :rules="dateRules" label-width="80px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="预约日期" prop="preDate">
                <el-date-picker
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                  v-model="dateForm.preDate"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="请选择开始日期"
                  end-placeholder="请选择结束日期"
                  :size="size"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click.stop="submitDate">确 定</el-button>
            <el-button @click.stop="openDate = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 新增时段 -->
      <el-dialog title="预约时段" v-model="openTime" width="600px" append-to-body :close-on-click-modal="false">
        <el-form ref="timeFormRef" :model="timeForm" :rules="timeRules" label-width="80px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="预约时段" prop="preTime">
                <el-select v-model="timeForm.preTime" multiple placeholder="请选择" style="width: 240px">
                  <el-option v-for="item in timeOptions" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="submitTime">确 定</el-button>
            <el-button @click="openTime = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="DoctorBook">
import { listRoom } from '@/api/system/room'
import { doctorListApi } from '@/api/doctor/index'
import {
  addRelationBook,
  getDocListApi,
  getDateListApi,
  delRelationBook,
  delDateApi,
  _docBookList,
  updateRelationBook
} from '@/api/system/form'
import moment from 'moment'
const { proxy } = getCurrentInstance()
const docList = ref([])
const roomList = ref([])
const roomMap = ref({})
const relationList = ref([])
const dateList = ref([])
const dateTotal = ref(0)
const relTotal = ref(0)
const relationOpen = ref(false)
const loading = ref(false)
const rLoading = ref(false)
const relationTitle = ref('')
const selectRow = ref({})
const selectDate = ref({})
const openDate = ref(false)
const openTime = ref(false)
const timeList = ref([])
const timeTotal = ref(0)
const timeOptions = ref([
  {
    label: '08:00',
    value: '08:00'
  },
  {
    label: '08:15',
    value: '08:15'
  },
  {
    label: '08:30',
    value: '08:30'
  },
  {
    label: '08:45',
    value: '08:45'
  },
  {
    label: '09:00',
    value: '09:00'
  },
  {
    label: '09:15',
    value: '09:15'
  },
  {
    label: '09:30',
    value: '09:30'
  },
  {
    label: '09:45',
    value: '09:45'
  },
  {
    label: '10:00',
    value: '10:00'
  },
  {
    label: '10:15',
    value: '10:15'
  },
  {
    label: '10:30',
    value: '10:30'
  },
  {
    label: '10:45',
    value: '10:45'
  },
  {
    label: '11:00',
    value: '11:00'
  },
  {
    label: '11:15',
    value: '11:15'
  },
  {
    label: '11:30',
    value: '11:30'
  },
  {
    label: '11:45',
    value: '11:45'
  },
  {
    label: '12:00',
    value: '12:00'
  },
  {
    label: '12:15',
    value: '12:15'
  },
  {
    label: '12:30',
    value: '12:30'
  },
  {
    label: '12:45',
    value: '12:45'
  },
  {
    label: '13:00',
    value: '13:00'
  },
  {
    label: '13:15',
    value: '13:15'
  },
  {
    label: '13:30',
    value: '13:30'
  },
  {
    label: '13:45',
    value: '13:45'
  },
  {
    label: '14:00',
    value: '14:00'
  },
  {
    label: '14:15',
    value: '14:15'
  },
  {
    label: '14:30',
    value: '14:30'
  },
  {
    label: '14:45',
    value: '14:45'
  },
  {
    label: '15:00',
    value: '15:00'
  },
  {
    label: '15:15',
    value: '15:15'
  },
  {
    label: '15:30',
    value: '15:30'
  },
  {
    label: '15:45',
    value: '15:45'
  },
  {
    label: '16:00',
    value: '16:00'
  },
  {
    label: '16:15',
    value: '16:15'
  },
  {
    label: '16:30',
    value: '16:30'
  },
  {
    label: '16:45',
    value: '16:45'
  },
  {
    label: '17:00',
    value: '17:00'
  },
  {
    label: '17:15',
    value: '17:15'
  },
  {
    label: '17:30',
    value: '17:30'
  },
  {
    label: '17:45',
    value: '17:45'
  },
  {
    label: '18:00',
    value: '18:00'
  },
  {
    label: '18:15',
    value: '18:15'
  },
  {
    label: '18:30',
    value: '18:30'
  },
  {
    label: '18:45',
    value: '18:45'
  },
  {
    label: '19:00',
    value: '19:00'
  },
  {
    label: '19:15',
    value: '19:15'
  },
  {
    label: '19:30',
    value: '19:30'
  },
  {
    label: '19:45',
    value: '19:45'
  },
  {
    label: '20:00',
    value: '20:00'
  },
  {
    label: '20:15',
    value: '20:15'
  },
  {
    label: '20:30',
    value: '20:30'
  },
  {
    label: '21:00',
    value: '21:00'
  }
])

const data = reactive({
  searchForm: {
    docName: undefined,
    dateList: []
  },
  relationForm: {
    deptId: undefined,
    docId: undefined
  },
  dateForm: {
    preDate: undefined
  },
  timeForm: {
    preTime: undefined
  },
  relPa: {
    pageNum: 1,
    pageSize: 10
  },
  datePa: {
    pageNum: 1,
    pageSize: 10
  },
  timePa: {
    pageNum: 1,
    pageSize: 50
  },
  rules: {
    deptId: [{ required: true, message: '科室不能为空', trigger: 'blur' }],
    docId: [{ required: true, message: '医生不能为空', trigger: 'blur' }]
  },
  dateRules: {
    preDate: [{ required: true, message: '日期不能为空', trigger: 'change' }]
  },
  timeRules: {
    preTime: [{ required: true, message: '时段不能为空', trigger: 'change' }]
  }
})
const { relPa, datePa, relationForm, rules, dateRules, dateForm, timeForm, timePa, searchForm } = toRefs(data)

/** 查询科室列表 */
function getRoomMap() {
  loading.value = true
  listRoom({
    pageNum: 1,
    pageSize: 999
  }).then(response => {
    loading.value = false
    if (response.rows && response.rows.length > 0) {
      response.rows.forEach(item => {
        roomMap.value[item.id] = item.room
      })
    }
  })
}
getRoomMap()

function roomChange() {
  getDocList()
}
/** 查询医生列表 */
function getDocList() {
  loading.value = true
  doctorListApi({ pageNum: 1, pageSize: 999, deptId: relationForm.value.deptId }).then(res => {
    loading.value = false
    docList.value = res.rows || []
  })
}
/** 查询科室列表 */
function getRoomList() {
  loading.value = true
  listRoom({ pageNum: 1, pageSize: 999 }).then(response => {
    loading.value = false
    roomList.value = response.rows || []
  })
}

// 创建关联关系-打开弹窗
function addRelation() {
  proxy.resetForm('relationRef')
  relationOpen.value = true
  relationForm.value.deptId = undefined
  relationForm.value.docId = undefined
  relationTitle.value = '关联医生'
}
function search() {
  relPa.value.pageNum = 1
  getRelationList()
}
/** 查询关联关系列表-预约医生列表 */
function getRelationList() {
  loading.value = true
  let param = {
    ...searchForm.value,
    ...relPa.value
  }
  if (searchForm.value.dateList && searchForm.value.dateList.length) {
    param.start = searchForm.value.dateList[0]
    param.end = searchForm.value.dateList[1]
  }
  getDocListApi(param).then(response => {
    loading.value = false
    relTotal.value = response.total
    relationList.value = response.rows || []
  })
}

// 创建关联关系
function submitRelationForm() {
  let arr = docList.value.filter(item => {
    return item.docId == relationForm.value.docId
  })
  let param = {
    id: relationForm.value.id,
    docId: relationForm.value.docId,
    docName: arr[0].docName,
    deptId: relationForm.value.deptId
  }
  addRelationBook(param).then(response => {
    proxy.$modal.msgSuccess('新增成功')
    relationOpen.value = false
    getRelationList()
  })
}

function handleCurrentChange(row) {
  selectRow.value = row
  datePa.value.pageNum = 1
  datePa.value.pageSize = 10
  getDateList()
}
// 删除关联关系
function handleDeleteR(row) {
  proxy.$modal
    .confirm('是否确认删除用')
    .then(function () {
      return delRelationBook({ docId: row.docId })
    })
    .then(() => {
      selectRow.value = {}
      dateList.value = []
      getRelationList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}
function getDateList() {
  if (!selectRow.value.docId || !selectRow.value.docId) {
    return
  }
  getDateListApi({ docId: selectRow.value.docId, ...datePa.value }).then(response => {
    dateTotal.value = response.total
    dateList.value = response.rows || []
  })
}

function getDateInfo(begin, end) {
  return new Promise((reslove, reject) => {
    let arr = []
    let str_b = begin.split('-')
    let str_e = end.split('-')
    let date_b = new Date()
    date_b.setUTCFullYear(str_b[0], str_b[1] - 1, str_b[2])
    let date_e = new Date()
    date_e.setUTCFullYear(str_e[0], str_e[1] - 1, str_e[2])
    let unixDb = date_b.getTime() - 24 * 60 * 60 * 1000
    let unixDe = date_e.getTime() - 24 * 60 * 60 * 1000
    for (let j = unixDb; j <= unixDe; ) {
      j = j + 24 * 60 * 60 * 1000
      arr.push(moment(new Date(parseInt(j))).format('YYYY-MM-DD'))
    }

    reslove(arr)
  })
}

// 新增日期
function handleAddDate() {
  if (!selectRow.value.docId) {
    proxy.$modal.msgError('请选择医生')

    return
  }
  openDate.value = true
  dateForm.value.preDate = undefined
  selectDate.value = {}
}

function submitDate() {
  if (!dateForm.value.preDate || !dateForm.value.preDate.length) {
    proxy.$modal.msgSuccess('日期不能为空')

    return
  }

  getDateInfo(dateForm.value.preDate[0], dateForm.value.preDate[1]).then(res => {
    let arr = res
    arr.forEach((item, i) => {
      getDateListApi({ docId: selectRow.value.docId, pageNum: 1, pageSize: 10, start: item, end: item }).then(
        response => {
          if (response?.code == '200' && response.rows && response.rows.length > 0) {
            delDateApi({
              deptId: selectRow.value.deptId,
              docId: selectRow.value.docId,
              docName: selectRow.value.docName,
              preDate: item
            }).then(res => {
              let param = {
                deptId: selectRow.value.deptId,
                docId: selectRow.value.docId,
                docName: selectRow.value.docName,
                preDate: item
              }
              addRelationBook(param).then(response => {
                if (i == arr.length - 1) {
                  proxy.$modal.msgSuccess('新增成功')
                  openDate.value = false
                  getDateList()
                }
              })
            })
          } else {
            let param = {
              deptId: selectRow.value.deptId,
              docId: selectRow.value.docId,
              docName: selectRow.value.docName,
              preDate: item
            }
            addRelationBook(param).then(response => {
              if (i == arr.length - 1) {
                proxy.$modal.msgSuccess('新增成功')
                openDate.value = false
                getDateList()
              }
            })
          }
        }
      )
    })
  })
}

// 删除日期
function handleDelDete(row) {
  proxy.$modal
    .confirm('是否确认删除用')
    .then(function () {
      let params = {
        deptId: selectRow.value.deptId,
        docId: selectRow.value.docId,
        docName: selectRow.value.docName,
        preDate: row.preDate
      }
      if (row.preTime !== undefined && row.preTime !== null && row.preTime !== '' && row.preTime !== 'undefined') {
        params.preTime = row.preTime
      }
      return delDateApi(params)
    })
    .then(() => {
      selectDate.value = {}
      timeList.value = []
      proxy.$modal.msgSuccess('删除成功')
      getDateList()
    })
    .catch(() => {})
}

// 删除日期
function handleShiduanDel(row) {
  const dateNew = row
  proxy.$modal
    .confirm('是否确认删除用')
    .then(function () {
      let params = {
        deptId: selectRow.value.deptId,
        docId: selectRow.value.docId,
        docName: selectRow.value.docName,
        preDate: row.preDate,
      }
      if (row.preTime !== undefined && row.preTime !== null && row.preTime !== '' && row.preTime !== 'undefined') {
        params.preTime = row.preTime
      }
      return delDateApi(params)
    })
    .then(() => {
      selectDate.value = {}
      timeList.value = []
      proxy.$modal.msgSuccess('删除成功')
      handleDateChange(dateNew)
    })
    .catch(() => {})
}

// 日期行点击
function handleDateChange(row) {
  console.log('row:::::::::::', row)
  if (!row) {
    return
  }
  selectDate.value = row
  timePa.value.pageNum = 1
  timePa.value.pageSize = 50
  getTimeList()
}

// 新增时段
function handleAddTime(row) {
  selectDate.value = row
  timePa.value.pageNum = 1
  timePa.value.pageSize = 50
  getTimeList(1)
  openTime.value = true
  timeForm.value.preTime = undefined
}
function getTimeList(isEdit) {
  if (!selectRow.value.docId || !selectRow.value.docId) {
    return
  }
  _docBookList({ docId: selectRow.value.docId, preDate: selectDate.value.preDate, ...timePa.value }).then(response => {
    if (response.rows && response.rows.length > 0) {
      timeList.value = response.rows || []
    }
  })
}

function submitTime() {
  console.log('timeForm.value.preTime:::::::::::', timeForm.value.preTime)
  if (!timeForm.value.preTime || !timeForm.value.preTime.length) {
    proxy.$modal.msgError('时段不能为空')

    return
  }
  timeForm.value.preTime.forEach((item, i) => {
    if (timeList.value && timeList.value.length == 1 && !timeList.value[0].preTime && i == 0) {
      let param = {
        deptId: selectRow.value.deptId,
        docId: selectRow.value.docId,
        docName: selectRow.value.docName,
        preDate: selectDate.value.preDate,
        preTime: item,
        id: timeList.value[0].id
      }
      updateRelationBook(param).then(response => {
        openTime.value = false
        getTimeList()
      })
    } else {
      let param = {
        deptId: selectRow.value.deptId,
        docId: selectRow.value.docId,
        docName: selectRow.value.docName,
        preDate: selectDate.value.preDate,
        preTime: item
      }
      addRelationBook(param).then(response => {
        if (i == timeForm.value.preTime.length - 1) {
          proxy.$modal.msgSuccess('新增成功')
          openTime.value = false
          getTimeList()
        }
      })
    }
  })
}

function handleDelTime(row) {
  proxy.$modal
    .confirm('是否确认删除用')
    .then(function () {
      const params = {
        deptId: selectRow.value.deptId,
        docId: selectRow.value.docId,
        docName: selectRow.value.docName,
        preDate: selectDate.value.preDate
      }
      if (row.preTime !== undefined && row.preTime !== null && row.preTime !== '' && row.preTime !== 'undefined') {
        params.preTime = row.preTime
      }
      return delDateApi(params)
    })
    .then(() => {
      getDateList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

getRelationList()
getRoomList()
// getDocList()
</script>
<style lang="scss" scoped>
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
.head-btn {
  padding: 10px;
}
.date-box {
  position: relative;
}
.time-box {
  padding-top: 32px;
}
.head-container {
  position: relative;
}
</style>
