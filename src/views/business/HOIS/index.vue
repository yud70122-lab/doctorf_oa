<template>
  <div>
    <!-- 指派 -->
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="130px">
              <div class="flex-row">
                <div>
                  <el-form-item label="患者姓名" prop="patientName">
                    <el-input
                      v-model="queryParams.patientName"
                      placeholder="请输入患者姓名"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="检查状态" prop="patientStatus">
                    <el-select clearable v-model="queryParams.patientStatus">
                      <el-option v-for="item in statusArr" :key="item.value" :label="item.label" :value="item.value" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="就诊诊室" prop="room">
                    <el-input
                      v-model="queryParams.room"
                      placeholder="请输入就诊诊室"
                      style="width: 240px"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="部门" prop="deptId" label-width="130px">
                    <el-select
                      v-model="queryParams.deptId"
                      placeholder="请选择"
                      @keyup.enter="handleQuery"
                      style="width: 240px"
                      clearable
                    >
                      <el-option
                        v-for="item in depOpt"
                        :key="item.deptId"
                        :label="item.deptName"
                        :value="item.deptId"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item class="ml24">
                    <el-button @click="resetQuery">重置</el-button>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                  </el-form-item>
                </div>
              </div>
            </el-form>
          </el-card>
        </el-col>
        <el-col class="card-box">
          <el-card class="" shadow="never">
            <el-row :gutter="10" class="mb8">
              <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table :data="typeList" style="width: 100%" v-loading="loading">
              <el-table-column label="编号" align="center" min-width="160" fixed="left" prop="patientLogNo" />
              <el-table-column label="病历类型" min-width="120" align="center" prop="patientLogType" />
              <el-table-column label="患者姓名" min-width="120" align="center" prop="patientName" />
              <el-table-column label="性别" min-width="80" align="center" prop="patientSex" />
              <el-table-column label="年龄" min-width="80" align="center" prop="patientAge" />
              <el-table-column label="出生年月日" min-width="160" align="center" prop="patientBorn"></el-table-column>
              <el-table-column label="联系电话" align="center" width="120" prop="patientPhone"></el-table-column>
              <el-table-column label="就诊诊室" width="220" align="center" prop="room" />
              <el-table-column
                label="检查状态"
                width="120"
                align="center"
                prop="patientStatusTxt"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="说明"
                width="220"
                align="center"
                prop="preContent"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="备注"
                width="220"
                align="center"
                prop="remarkTem"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="280"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button
                    v-if="scope.row.patientStatus == '0'"
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleAssign(scope.row)"
                  >
                    指派
                  </el-button>
                  <el-button link type="primary" icon="Delete" @click="handleCancel(scope.row)">取消挂号</el-button>
                  <el-button link type="primary" icon="Search" @click="handleLook(scope.row)">查看医嘱</el-button>
                </template>
              </el-table-column>
            </el-table>
            <pagination
              :total="total"
              v-model:page="queryParams.pageNum"
              v-model:limit="queryParams.pageSize"
              @pagination="getList"
            />
          </el-card>
        </el-col>
      </el-row>
      <!-- 指派对话框 -->
      <el-dialog title="指派" v-model="waitOpen" width="600px" append-to-body :close-on-click-modal="false">
        <!-- :rules="rules" -->
        <el-form ref="dataRef" :model="waitForm" label-width="120px">
          <el-form-item label="指派科室-人员" prop="waitIdList" class="mr24">
            <el-cascader :props="waitProps" v-model="waitForm.waitIdList" @change="change"></el-cascader>
          </el-form-item>
          <el-form-item label="是否优先" prop="first" class="mr24">
            <el-radio-group v-model="waitForm.first" class="ml-4">
              <el-radio :label="1" size="large">是</el-radio>
              <el-radio :label="0" size="large">否</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="医嘱" prop="assignContent" class="mr24">
            <el-input
              type="textarea"
              placeholder=""
              :rows="3"
              v-model="waitForm.assignContent"
              :autosize="{ minRows: 1, maxRows: 3 }"
              show-word-limit
              style="width: 220px"
            ></el-input>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="waitSubmitForm">确 定</el-button>
            <el-button @click="waitCancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 添加或修改参数配置对话框 -->
      <el-dialog :title="title" v-model="open" width="600px" append-to-body :close-on-click-modal="false">
        <el-form ref="dataRef" :model="form" :rules="rules" label-width="120px">
          <el-form-item label="进入队列时间" prop="waitTime" class="mr24">
            <el-date-picker
              clearable
              v-model="form.waitTime"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm:ss"
              class="w100i"
              placeholder="请选择进入队列时间"
            ></el-date-picker>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="submitForm">确 定</el-button>
            <el-button @click="cancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 查看医嘱 -->
      <el-dialog title="查看医嘱" v-model="yizhuOpen" width="600px" append-to-body :close-on-click-modal="false">
        <el-table :data="yizhuList" style="width: 100%" v-loading="loading">
          <el-table-column label="医生" width="120" align="center" prop="yiSheng" />
          <el-table-column label="医嘱" min-width="220" align="center" prop="yiZhu" />
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="yizhuOpen = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="Dict">
import useDictStore from '@/store/modules/dict'
import { listWait, getWait, delWait, addWait, updateWait, consultingWaitListApi, cancelApi } from '@/api/system/wait'
import { onMounted } from 'vue'
// import { onUnmounted } from "vue";
import Speech from 'speak-tts'
import { listUser, deptTreeSelect } from '@/api/system/user'
import moment from 'moment'
import useUserStore from '@/store/modules/user'
import { ElMessageBox } from 'element-plus'
import SockJS from 'sockjs-client'
import Stomp from 'stompjs'
const { proxy } = getCurrentInstance()
// const { sys_normal_disable } = proxy.useDict("sys_normal_disable");

const typeList = ref([])
const open = ref(false)
const waitOpen = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref('')
const dateRange = ref([])
const userStore = useUserStore()
const regNoStr = ref('')
const yizhuOpen = ref(false)

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    patientName: null,
    patientStatus: null,
    // waitTime: moment(new Date()).format('YYYY-MM-DD'),
    room: ''
  },
  rules: {
    waitTime: [{ required: true, message: '进入队列时间不能为空', trigger: 'blur' }]
  },
  waitForm: {
    room: '',
    waitIdList: [],
    first: 0,
    assignContent: ''
  }
})

const statusArr = ref([
  {
    label: '排队中',
    value: '0'
  },
  {
    label: '进行中',
    value: '1'
  },
  {
    label: '已完成',
    value: '2'
  }
])
const depOpt = ref([])
const yizhuList = ref([])
function initSelect() {
  depOpt.value = userStore.erjiDeptInfo
}
initSelect()

// onUnmounted(() => {});

// 语音播报
const speech = ref(null)
function speechInit() {
  speech.value = new Speech()
  speech.value.setLanguage('zh-CN')
  speech.value.init().then(() => {
    console.log('语音播报初始化完成...')
  })
}
function handleAssign(row) {
  regNoStr.value = row.regNo
  form.value.id = row.id
  waitOpen.value = true
  waitForm.value = row
  waitForm.value.assignContent = ''
  waitForm.value.waitIdList = []
}
// 取消挂号
const handleCancel = data => {
  ElMessageBox.confirm('是否取消挂号？', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning'
  })
    .then(() => {
      loading.value = true
      cancelApi(data.id).then(res => {
        loading.value = false
        if (res?.code == 200) {
          proxy.$modal.msgSuccess('取消成功')
          getList()
        }
      })
    })
    .catch(() => {})
}
const handleLook = data => {
  yizhuOpen.value = true
  let arr = []
  if (data.assignContent) {
    arr = data.assignContent.split(';')
  }
  let arrNew = []
  arr.forEach(el => {
    if (el?.length > 0) {
      let index = el.indexOf(':')
      arrNew.push({ yiSheng: el.slice(0, index), yiZhu: el.slice(index + 1) })
    }
  })
  yizhuList.value = arrNew
}

onMounted(() => {
  initWebsocket()
  speechInit()
})

const initWebsocket = () => {
  // 链接websocket
  let socket = new SockJS('http://47.93.58.109:9527/socket-js-stomp')
  // let socket = new SockJS('http://8.140.253.179:9527/socket-js-stomp')
  let stompClient = Stomp.over(socket)
  const headers = {
    'user-type': 'doc_ui',
    'user-id': 1
  }
  stompClient.connect(headers, {}, function (frame) {
    stompClient.subscribe('/topic/call', function (message) {
      getList()
    })
    stompClient.subscribe('/topic/dispatch', function (message) {
      getList()
    })
  })
}

const { queryParams, form, rules, waitForm, yizhuForm } = toRefs(data)

/** 查询列表 */
function getList() {
  loading.value = true
  const temp = {
    0: '排队中',
    1: '进行中',
    2: '已完成'
  }
  consultingWaitListApi(proxy.addDateRange(queryParams.value)).then(response => {
    loading.value = false
    typeList.value = response.rows.map(el => {
      let str = '',
        strSec = ''
      if (el.reservationList && el.reservationList.length > 0) {
        str = el.reservationList[0].preContent
        strSec = el.reservationList[0].remark
      }
      return {
        ...el,
        patientStatusTxt: temp[el.patientStatus],
        preContent: str,
        remarkTem: strSec
        // 0-排队中 1-进行中 2-已完成
      }
    })
    total.value = response.total
  })
}
/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}
/** 表单重置 */
function reset() {
  form.value = {
    id: null,
    patientId: null,
    patientName: null,
    patientPhone: null,
    patientStatus: null,
    waitTime: null,
    room: null,
    adjustTime: null,
    adjustDocId: null,
    adjustDocName: null,
    receptionDocId: null,
    receptionDocName: null,
    assignDocId: null,
    assignDocName: null,
    assignContent: null,
    parentId: null,
    delFlag: null,
    createBy: null,
    createTime: null,
    updateBy: null,
    updateTime: null,
    remark: null
  }
  proxy.resetForm('dataRef')
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = []
  proxy.resetForm('queryRef')
  handleQuery()
}
/** 新增按钮操作 */
function handleAdd() {
  reset()
  open.value = true
  title.value = '添加队列时间'
}
/** 多选框选中数据 */
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length != 1
  multiple.value = !selection.length
}
/** 修改按钮操作 */
function handleUpdate(row) {
  reset()
  const waitIds = row.id || ids.value
  console.log('waitIds :>> ', waitIds)

  getWait(waitIds).then(response => {
    form.value = response.data
    open.value = true
    title.value = '修改队列时间'
  })
}
/** 指派确定按钮 */
function waitSubmitForm() {
  if (!waitForm.value.waitIdList || waitForm.value.waitIdList.length === 0) {
    proxy.$modal.msgError('请选择科室及指派医生！')
    return
  }
  // if (waitForm.value.waitIdList.length < 2) {
  //   waitForm.value.receptionDocId = null
  //   waitForm.value.receptionDocName = ''
  // } else {
  //   waitForm.value.receptionDocId = waitForm.value.waitIdList[waitForm.value.waitIdList.length - 1]
  // }
  if (typeof waitForm.value.waitIdList[waitForm.value.waitIdList.length - 1] === 'number') {
    waitForm.value.receptionDocId = waitForm.value.waitIdList[waitForm.value.waitIdList.length - 1]
  } else {
    waitForm.value.receptionDocId = null
    waitForm.value.receptionDocName = ''
  }
  addWait({
    ...waitForm.value,
    room: waitForm.value.waitIdList[0]
  }).then(res => {
    if (res?.code === 200) {
      proxy.$modal.msgSuccess('指派成功')
      waitOpen.value = false
      getList()
    }
  })
}
/** 指派取消按钮 */
function waitCancel() {
  waitOpen.value = false
  reset()
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['dataRef'].validate(valid => {
    if (valid) {
      if (form.value.id != undefined) {
        updateWait(form.value).then(response => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addWait(form.value).then(response => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}
/** 删除按钮操作 */
function handleDelete(row) {
  console.log('object :>> ', row)
  const waitIds = row.id || ids.value
  proxy.$modal
    .confirm('是否确认取消排队编号为"' + waitIds + '"的数据项？')
    .then(function () {
      return delWait(waitIds)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('取消成功')
    })
    .catch(() => {})
}
/** 导出按钮操作 */
function handleExport() {
  proxy.download(
    'system/wait/export',
    {
      ...queryParams.value
    },
    `dict_${new Date().getTime()}.xlsx`
  )
}
/** 刷新缓存按钮操作 */
function handleRefreshCache() {
  refreshCache().then(() => {
    proxy.$modal.msgSuccess('刷新成功')
    useDictStore().cleanDict()
  })
}
const loopFormat = data => {
  if (!data) {
    return []
  }
  return data.map(el => ({
    ...el,
    value: el.label,
    children: loopFormat(el.children)
  }))
}

/** 查询部门下拉树结构 */
function getDeptTree() {
  return new Promise(resolve => {
    deptTreeSelect({ parentId: userStore.deptArr[0].parentId }).then(response => {
      if (response && response.code === 200) {
        let arr = []
        arr = response.data.filter(item => {
          return item.label !== '结束'
        })
        // const initData = data => {
        //   for (let i = 0, len = data.length; i < len; i++) {
        //     if (data[i].children && data[i].children.length > 0) {
        //       let dataj = data[i].children
        //       for (let j = 0, lenj = dataj.length; j < lenj; j++) {
        //         if (dataj[j].children && dataj[j].children.length > 0) {
        //           let datak = dataj[j].children
        //           for (let k = 0, lenk = datak.length; k < lenk; k++) {
        //             arr.push(datak[k])
        //           }
        //         }
        //       }
        //     }
        //   }
        // }
        // initData(response.data)
        resolve(loopFormat(arr))
      }
    })
  })
}
function change(data) {
  console.log('data:::::::::::::::::::::::', data)
}
getList()
const waitProps = {
  checkStrictly: true,
  lazy: true,
  emitPath: true,
  lazyLoad(node, resolve) {
    const { level } = node
    if (level === 0) {
      getDeptTree().then(res => {
        console.log('getDeptTree:::::::::::::::', res)
        // if (res && res.length > 0) {
        //   const loopFun = data => {
        //     data.forEach(item => {
        //       item.value = item.id
        //       if (item.children?.length > 0) {
        //         loopFun(item.children)
        //       }
        //     })
        //   }
        //   loopFun(res)
        // }
        // console.log('loopFun:::::::::::::::', res)
        resolve(res)
      })
    } else if (node.children.length === 0) {
      listUser({
        pageNum: 1,
        pageSize: 990,
        userName: undefined,
        phonenumber: undefined,
        status: undefined,
        deptId: node.data.id
      }).then(res => {
        console.log('listUser:::::::::', res)
        resolve(
          res.rows.map(el => ({
            ...el,
            value: el.userId,
            label: el.nickName,
            leaf: true,
            isDoc: true,
            isUser: true
          }))
        )
      })
    } else {
      resolve([])
    }
  }
}
</script>
<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
</style>
<style lang="scss" scoped>
:deep(.pagination-container) {
  height: 58px;
}
:deep(.pagination-container .el-pagination) {
  right: 34px;
}
</style>
