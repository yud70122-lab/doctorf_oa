<!--
 * @Author: upeartaker 123@123.com
 * @Date: 2023-06-19 09:03:37
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-08-28 17:06:16
 * @FilePath: \doctorf_oa\src\views\business\outpatientQueue\ClinicRoom.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 特殊检查室门诊队列 -->
<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="" shadow="always">
          <el-row>
            <span>当前叫号：</span>
            <span v-if="typeList.length">
              患者姓名：{{ typeList[0].patientName }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;患者电话：{{
                typeList[0].patientPhone
              }}
            </span>
          </el-row>
        </el-card>
      </el-col>
    </el-row>
    <el-row>
      <el-col class="card-box">
        <el-card class="" shadow="always">
          <el-table :data="typeList" style="width: 100%" v-loading="loading">
            <el-table-column label="编号" align="center" prop="patientLogNo" />
            <el-table-column label="患者姓名" width="120" fixed="left" align="center" prop="patientName" />
            <el-table-column label="性别" width="120" align="center" prop="patientSex" :show-overflow-tooltip="true" />
            <el-table-column label="年龄" width="120" align="center" prop="patientAge" :show-overflow-tooltip="true" />
            <el-table-column
              label="出身年月日"
              width="120"
              align="center"
              prop="patientBorn"
              :show-overflow-tooltip="true"
            />
            <el-table-column
              label="联系电话"
              width="120"
              align="center"
              prop="patientPhone"
              :show-overflow-tooltip="true"
            />
            <el-table-column label="就诊诊室" width="120" align="center" prop="room" :show-overflow-tooltip="true" />
            <el-table-column
              label="检查状态"
              width="120"
              align="center"
              prop="patientStatusTxt"
              :show-overflow-tooltip="true"
            />
            <el-table-column
              label="指派医生"
              width="120"
              align="center"
              prop="assignDocName"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              width="220"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <el-button link type="primary" icon="Edit" @click="handleAssign(scope.row)">指派</el-button>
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
        <el-form-item label="指派科室-人员" prop="waitTime" class="mr24">
          <el-cascader :props="waitProps" v-model="waitForm.waitIdList" @change="change"></el-cascader>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="waitSubmitForm">确 定</el-button>
          <el-button @click="waitCancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="SpecialExaminationRoom">
import useDictStore from '@/store/modules/dict'
import { listWaitAll, addWait } from '@/api/system/wait'
import { onMounted } from 'vue'
import Speech from 'speak-tts'
import useSettingsStore from '@/store/modules/settings'
import moment from 'moment'
import { listUser, deptTreeSelect } from '@/api/system/user'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance()
const waitOpen = ref(false)

const typeList = ref([])
const loading = ref(true)
const total = ref(0)
const regNoStr = ref('')

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 999,
    patientId: null,
    patientStatus: null,
    waitTime: moment(new Date()).format('YYYY-MM-DD'),
    room: '特殊检查室',
    parentId: null
  },
  waitForm: {
    room: '',
    waitIdList: []
  }
})
const temp = ref({
  0: '排队中',
  1: '进行中',
  2: '已完成'
})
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
  waitForm.value.waitIdList = []
}
/** 指派确定按钮 */
function waitSubmitForm() {
  if (!waitForm.value.waitIdList || waitForm.value.waitIdList.length === 0) {
    proxy.$modal.msgError('请选择科室及指派医生！')
    return
  }
  if (waitForm.value.waitIdList.length < 2) {
    waitForm.value.receptionDocId = null
    waitForm.value.receptionDocName = ''
  } else {
    waitForm.value.receptionDocId = waitForm.value.waitIdList[1]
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
}
onMounted(() => {
  speechInit()
})

const { queryParams, form, waitForm } = toRefs(data)

/** 查询列表 */
function getList() {
  loading.value = true
  listWaitAll({
    pageNum: 1,
    pageSize: 999,
    patientStatus: '0',
    room: '特殊检查室',
    waitTime: moment(new Date()).format('YYYY-MM-DD')
  }).then(res => {
    loading.value = false
    typeList.value = res.rows.map(el => ({
      ...el,
      patientStatusTxt: temp.value[el.patientStatus]
      // 0-排队中 1-进行中 2-已完成
    }))
  })
}
getList()
watch(
  () => settingsStore.dispatchState,
  () => {
    getList()
  }
)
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
        resolve(loopFormat(arr))
      }
    })
  })
}

const waitProps = {
  checkStrictly: true,
  lazy: true,
  lazyLoad(node, resolve) {
    const { level } = node
    if (level === 0) {
      getDeptTree().then(res => {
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
            leaf: true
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
