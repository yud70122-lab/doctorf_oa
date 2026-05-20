<!-- 今日来诊 -->
<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="130px">
            <div class="flex-row">
              <div>
                <el-form-item label="挂号号码" prop="regNo">
                  <el-input
                    v-model="queryParams.regNo"
                    placeholder="请输入挂号号码"
                    clearable
                    style="width: 240px"
                    @keyup.enter="handleQuery"
                  />
                </el-form-item>
                <el-form-item label="患者姓名" prop="name">
                  <el-input
                    v-model="queryParams.name"
                    placeholder="请输入患者姓名"
                    clearable
                    style="width: 240px"
                    @keyup.enter="handleQuery"
                  />
                </el-form-item>
                <el-form-item label="患者电话" prop="phone">
                  <el-input
                    v-model="queryParams.phone"
                    placeholder="请输入患者电话"
                    clearable
                    style="width: 240px"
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
                <el-form-item label="是否已设置预约" prop="booked" label-width="130px">
                  <el-select
                    v-model="queryParams.booked"
                    placeholder="请选择"
                    @keyup.enter="handleQuery"
                    style="width: 240px"
                    clearable
                  >
                    <el-option
                      v-for="item in bookedOpt"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="来诊时间" prop="dateRange">
                  <el-date-picker
                    v-model="dateRange"
                    style="width: 240px"
                    type="daterange"
                    range-separator="-"
                    value-format="YYYY-MM-DD"
                  />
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
        <el-card class="newuser-card" shadow="always">
          <el-table :data="typeList" style="width: 100%" v-loading="loading">
            <el-table-column label="挂号号码" fixed="left" align="center" prop="regNo" />
            <el-table-column label="患者病历编号" align="center" prop="logNo" min-width="180" />
            <el-table-column label="患者姓名" align="center" prop="name" :show-overflow-tooltip="true" />
            <el-table-column
              label="患者电话"
              align="center"
              prop="phone"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column label="性别" align="center" prop="sex" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="年龄" align="center" prop="age" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column
              label="出生年月日"
              min-width="180"
              align="center"
              prop="born"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="患者身份证"
              min-width="180"
              align="center"
              prop="idCard"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="是否已设置预约"
              align="center"
              prop="booked"
              min-width="180"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <span>{{ scope.row.booked == 1 ? '是' : '否' }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="挂号日期"
              align="center"
              prop="regDate"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="已缴纳的挂号费"
              min-width="180"
              align="center"
              prop="regFee"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="已缴纳的检查费"
              min-width="180"
              align="center"
              prop="checkFee"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="预约提醒"
              min-width="180"
              align="center"
              prop="reservationDocName"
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
                <el-button v-if="scope.row.booked == 0" link type="primary" icon="" @click="handleYuyue(scope.row)">
                  去预约
                </el-button>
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
  </div>
</template>

<script setup name="ClinicRoom">
import { visitTodayStatisticslist } from '@/api/system/visitTodayStatisticsApi'
import useSettingsStore from '@/store/modules/settings'
import moment from 'moment'
import useUserStore from '@/store/modules/user'
import { useRouter } from 'vue-router'
const router = useRouter()
const userStore = useUserStore()

const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance()

const typeList = ref([])
const loading = ref(true)
const total = ref(0)
const showSearch = ref(true)
const dateRange = ref([moment(new Date()).format('YYYY-MM-DD'), moment(new Date()).format('YYYY-MM-DD')])
const bookedOpt = ref([
  {
    value: 0,
    label: '否'
  },
  {
    value: 1,
    label: '是'
  }
])
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    start: `${moment(new Date()).format('YYYY-MM-DD')} 00:00:00`,
    end: `${moment(new Date()).format('YYYY-MM-DD')} 23:59:59`,
    regNo: null,
    name: null,
    phone: null,
    booked: null
  }
})

watch(
  () => settingsStore.dispatchState,
  () => {
    getList()
  }
)

const { queryParams } = toRefs(data)
const depOpt = ref([])
function initSelect() {
  depOpt.value = userStore.erjiDeptInfo
}
initSelect()
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryRef')
  queryParams.value.pageNum = 1
  dateRange.value = []
  getList(1)
}
/** 查询列表 */
function getList(flag) {
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.start = `${dateRange.value[0]} 00:00:00`
    queryParams.value.end = `${dateRange.value[1]} 23:59:59`
  } else {
    queryParams.value.start = ''
    queryParams.value.end = ''
  }

  loading.value = true
  visitTodayStatisticslist(proxy.addDateRange(queryParams.value)).then(response => {
    typeList.value = response.rows.map(el => ({
      ...el
    }))
    total.value = response.total
    loading.value = false
  })
}
getList()

function handleYuyue(data) {
  router.push({
    path: '/business/appointment',
    query: {
      isHandel: '2',
      patientId: data.patientId,
      patientName: data.name,
      patientPhone: data.phone,
      patientIdCard: data.idCard,
      regId: data.id
    }
  })
}
</script>
<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
.newuser-card {
  position: relative;
}
</style>
