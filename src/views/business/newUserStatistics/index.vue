<!--
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2023-06-30 22:00:26
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-04-29 08:32:38
 * @FilePath: \doctorf_oa\src\views\business\newUserStatistics\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 新用户统计 -->
<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="100px">
            <div class="flex-row">
              <el-row>
                <el-form-item label="就诊时间" prop="dateRange">
                  <el-date-picker
                    v-model="dateRange"
                    style="width: 240px"
                    type="daterange"
                    range-separator="-"
                    value-format="YYYY-MM-DD"
                  />
                </el-form-item>
                <el-form-item label="年龄段">
                  <el-col :span="11">
                    <el-input-number v-model="queryParams.startAge" :min="0" :max="100" />
                  </el-col>
                  <el-col :span="2" class="text-center">
                    <span class="text-gray-500">&nbsp;&nbsp;-</span>
                  </el-col>
                  <el-col :span="11">
                    <el-input-number v-model="queryParams.endAge" :min="0" :max="100" />
                  </el-col>
                </el-form-item>
                <el-form-item label="病历类型" prop="logType">
                  <el-select clearable v-model="queryParams.logType" placeholder="">
                    <el-option
                      v-for="(item, index) in logTypeList"
                      :key="index + 'huiyuana'"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="部门" prop="deptId">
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
              </el-row>
            </div>
          </el-form>
          <el-row>
            <el-form-item class="ml24">
              <el-button @click="resetQuery">重置</el-button>
              <el-button type="primary" @click="handleQuery">查询</el-button>
            </el-form-item>
          </el-row>
        </el-card>
      </el-col>
      <el-col class="card-box">
        <el-card class="newuser-card" shadow="always">
          <el-table :data="typeList" style="width: 100%" v-loading="loading">
            <el-table-column label="病志编号" width="150" fixed="left" align="center" prop="logNo" />
            <el-table-column label="患者姓名" align="center" prop="name" />
            <el-table-column label="病历类型" align="center" prop="logType" />
            <el-table-column label="性别" align="center" prop="sex" />
            <el-table-column label="年龄" align="center" prop="age" />
            <el-table-column label="出生年月日" align="center" prop="born" />
            <el-table-column label="联系电话" align="center" prop="phone" :show-overflow-tooltip="true" />
            <el-table-column
              label="身份证号码"
              align="center"
              prop="idCard"
              :show-overflow-tooltip="true"
            ></el-table-column>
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
  </div>
</template>

<script setup name="ClinicRoom">
import { newuserlist } from '@/api/system/newuserApi'
import useSettingsStore from '@/store/modules/settings'
import moment from 'moment'
import { getDicts } from '@/api/system/dict/data'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance()
const waitOpen = ref(false)

const typeList = ref([])
const loading = ref(true)
const total = ref(0)
const dateRange = ref([])
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    newPatient: 1,
    startAge: null,
    endAge: null,
    deptId: null
  }
})
const logTypeList = ref([])

watch(
  () => settingsStore.dispatchState,
  () => {
    getList()
  }
)

const { queryParams } = toRefs(data)
const depOpt = ref([])
function initSelecta() {
  depOpt.value = userStore.erjiDeptInfo
}
initSelecta()

/** 查询列表 */
function getList() {
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.start = `${dateRange.value[0]} 00:00:00`
    queryParams.value.end = `${dateRange.value[1]} 23:59:59`
  }
  loading.value = true
  newuserlist(proxy.addDateRange(queryParams.value)).then(response => {
    typeList.value = response.rows.map(el => ({
      ...el
    }))
    total.value = response.total
    loading.value = false
  })
}
function initSelect() {
  getDicts('log_type_list').then(res => {
    if (res && res.code === 200) {
      logTypeList.value = res.data || []
    }
  })
}
initSelect()
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = []
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
    newPatient: 1,
    start: null,
    end: null,
    logType: ''
  }
  proxy.resetForm('queryRef')
  handleQuery()
}
getList()
</script>
<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
.newuser-card {
  position: relative;
}
</style>
