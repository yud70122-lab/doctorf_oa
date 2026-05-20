<template>
  <!-- 患者信息管理 -->
  <div>
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="100px">
              <div class="flex-row just-between">
                <div>
                  <el-form-item label="挂号日期" prop="preDate">
                    <el-date-picker
                      v-model="dateRange"
                      style="width: 240px"
                      type="daterange"
                      range-separator="-"
                      value-format="YYYY-MM-DD"
                    />
                  </el-form-item>
                  <el-form-item label="患者身份证" prop="idCard">
                    <el-input
                      v-model="queryParams.idCard"
                      placeholder="请输入患者身份证"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="是否在线" prop="delFlag">
                    <el-select v-model="queryParams.delFlag" clearable placeholder="请选择是否在线">
                      <el-option
                        v-for="item in delFlagList"
                        :key="item.ids"
                        :label="item.value"
                        :value="item.ids"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item class="ml24">
                    <el-button @click="reset">重置</el-button>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                  </el-form-item>
                </div>
              </div>
            </el-form>
          </el-card>
        </el-col>
      </el-row>
      <el-row class="card-box">
        <el-card style="width: 100%" class="form_card" shadow="never">
          挂号总费用： {{ totalRegFee }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;检查总费用：{{ totalCheckFee }}
        </el-card>
      </el-row>
      <el-table :data="list" style="width: 100%" v-loading="loading">
        <el-table-column label="挂号号码" align="center" width="100" fixed="left" prop="regNo" />
        <el-table-column label="是否在线挂号" align="center" min-width="160" prop="logType">
          <template #default="scope">
            <span>{{ scope.row.delFlag == 3 ? '是' : '否' }}</span>
          </template>
        </el-table-column>
        <el-table-column label="患者姓名" align="center" width="120" prop="name" />
        <el-table-column label="性别" align="center" width="120" prop="sex" />
        <el-table-column label="出生年月日" align="center" width="120" prop="born" />
        <el-table-column label="患者电话" align="center" prop="phone" width="120" :show-overflow-tooltip="true" />
        <el-table-column
          label="患者身份证"
          align="center"
          width="220"
          prop="idCard"
          :show-overflow-tooltip="true"
        ></el-table-column>
        <el-table-column label="挂号费用" align="center" width="120" prop="regFee" />
        <el-table-column label="检查费用" align="center" width="120" prop="checkFee" />
        <el-table-column label="操作" align="center" fixed="right" width="280" class-name="small-padding fixed-width">
          <template #default="scope">
            <el-button
              link
              type="primary"
              icon="Edit"
              @click="handleUpdate(scope.row)"
              v-hasPermi="['dataManagement:patientInfo:edit']"
            >
              修改费用
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getList"
      />
      <!-- 修改费用 -->
      <el-dialog v-model="open" width="600px" :title="'修改费用'" append-to-body :close-on-click-modal="false">
        <el-form :model="form" label-width="110px">
          <el-card>
            <el-row>
              <el-form-item label="挂号费用" prop="name">
                <el-input v-model="form.regFee" placeholder="请输挂号费用" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="检查费用" prop="sex">
                <el-input v-model="form.checkFee" placeholder="请输入检查费用" />
              </el-form-item>
            </el-row>
          </el-card>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="conform">确 定</el-button>
            <el-button @click="cancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="RegistrationList">
import { listReg, getRegFee, updateReg } from '@/api/system/reg'
import { getDicts } from '@/api/system/dict/data'
import moment from 'moment'
import { ref } from 'vue'
const { proxy } = getCurrentInstance()
const list = ref([])
const open = ref(false)
const loading = ref(true)
const total = ref(0)
const totalRegFee = ref(0)
const totalCheckFee = ref(0)
const logTypeMap = ref({})
const info = ref({})
const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    idCard: null,
    delFlag: undefined
  }
})
const dateRange = ref([])
const delFlagList = ref([
  {
    ids: '3',
    value: '是'
  },
  {
    ids: '',
    value: '否'
  }
])

const { queryParams, form } = toRefs(data)
// function initSelect() {
//   getDicts('log_type_list').then(res => {
//     if (res && res.code === 200) {
//       logTypeList.value = res.data || []
//       logTypeList.value.forEach(item => {
//         logTypeMap.value[item.dictValue] = item.dictLabel
//       })
//     }
//   })
// }
// initSelect()

function getRegFeeFun() {
  let startDate = ''
  let endDate = ''
  if (dateRange.value && dateRange.value.length > 0) {
    startDate = `${dateRange.value[0]} 00:00:00`
    endDate = `${dateRange.value[1]} 23:59:59`
  }

  getRegFee({ idCard: queryParams.idCard, start: startDate, end: endDate }).then(res => {
    if (res && res.code === 200 && res.data) {
      totalRegFee.value = res.data.totalRegFee || 0
      totalCheckFee.value = res.data.totalCheckFee || 0
    } else {
      totalRegFee.value = 0
      totalCheckFee.value = 0
    }
  })
}
getRegFeeFun()
/** 查询列表 */
function getList() {
  loading.value = true
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.start = `${dateRange.value[0]} 00:00:00`
    queryParams.value.end = `${dateRange.value[1]} 23:59:59`
  } else {
    queryParams.value.start = ''
    queryParams.value.end = ''
  }

  listReg(queryParams.value).then(response => {
    list.value = response.rows || []
    total.value = response.total
    loading.value = false
  })
}
/** 取消按钮 */
function cancel() {
  open.value = false
}

/** 表单重置 */
function reset() {
  queryParams.value.idCard = ''
  queryParams.value.pageNum = 1
  queryParams.value.pageSize = 10
  dateRange.value = []
  getList()
  getRegFeeFun()
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
  getRegFeeFun()
}

/** 修改按钮操作 */
function handleUpdate(row) {
  open.value = true
  info.value = row
  form.value.regFee = row.regFee
  form.value.checkFee = row.checkFee
}
/** 提交按钮 */
function conform() {
  let data = {
    id: info.value.id,
    regFee: parseFloat(form.value.regFee),
    checkFee: parseFloat(form.value.checkFee)
  }
  updateReg(data).then(res => {
    if (res?.code === 200) {
      proxy.$modal.msgSuccess('修改成功')
      open.value = false
      getList()
      getRegFeeFun()
    }
  })
}

getList()
</script>
<style lang="scss" scoped>
.detail-body {
  // max-height: 545px;
  overflow-y: auto;
}
:deep(.pagination-container) {
  height: 58px;
}
:deep(.pagination-container .el-pagination) {
  right: 34px;
}
</style>
