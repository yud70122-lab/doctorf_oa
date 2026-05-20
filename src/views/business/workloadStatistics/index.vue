<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-30 22:01:07
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-10 16:10:17
 * @FilePath: \doctorf_oa\src\views\business\workloadStatistics\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 工作量统计 -->
<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="100px">
            <div class="flex-row">
              <div>
                <el-form-item label="就诊时间" prop="dateRange">
                  <el-date-picker
                    v-model="dateRange"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始时间"
                    value-format="YYYY-MM-DD"
                    end-placeholder="结束时间"
                    :size="size"
                  />
                </el-form-item>
                <el-form-item label="医生姓名" prop="docName">
                  <el-input
                    v-model="queryParams.docName"
                    placeholder="请输入医生姓名"
                    clearable
                    style="width: 240px"
                    @keyup.enter="handleQuery"
                  />
                </el-form-item>
                <el-form-item label="诊室" prop="room">
                  <el-select clearable v-model="queryParams.room" placeholder="">
                    <el-option
                      v-for="item in roomOpt"
                      :key="item.dictLabel"
                      :label="item.dictLabel"
                      :value="item.dictLabel"
                    />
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
        <el-card class="newuser-card" shadow="always">
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button
                type="warning"
                plain
                icon="Download"
                @click="handleExport"
                v-hasPermi="['system:remind:export']"
              >
                导出
              </el-button>
            </el-col>
          </el-row>
          <el-table :data="typeList" style="width: 100%" v-loading="loading">
            <el-table-column
              label="挂号号码"
              align="center"
              prop="regNo"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column label="医生姓名" align="center" prop="docName" :show-overflow-tooltip="true" />
            <el-table-column label="诊室" align="center" prop="room" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column
              label="患者姓名"
              align="center"
              prop="patientName"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="患者电话"
              align="center"
              prop="patientPhone"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="患者身份证号"
              align="center"
              prop="patientIdCard"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="是否新患者"
              align="center"
              prop="newPatient"
              :show-overflow-tooltip="true"
            ></el-table-column>
            <el-table-column
              label="就诊时间"
              align="center"
              prop="visitTime"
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
import { workloadStatisticslist } from '@/api/system/workloadStatisticsApi'
import { getDicts } from '@/api/system/dict/data'
import useSettingsStore from '@/store/modules/settings'
import moment from 'moment'
const settingsStore = useSettingsStore()

const { proxy } = getCurrentInstance()

const typeList = ref([])
const loading = ref(true)
const total = ref(0)
const dateRange = ref([])
const showSearch = ref(true)
const roomOpt = ref([])

const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    docId: null,
    start: '',
    end: '',
    room: ''
  }
})

watch(
  () => settingsStore.dispatchState,
  () => {
    getList()
  }
)

const { queryParams } = toRefs(data)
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
    docId: null,
    start: '',
    end: ''
  }
  proxy.resetForm('queryRef')
  handleQuery()
}
function initSelect() {
  getDicts('f_room').then(async resp => {
    if (resp && resp.code === 200) {
      roomOpt.value = resp.data
    }
  })
}
initSelect()
/** 查询列表 */
function getList() {
  loading.value = true
  if (dateRange.value && dateRange.value.length > 0) {
    queryParams.value.start = `${dateRange.value[0]} 00:00:00`
    queryParams.value.end = `${dateRange.value[1]}  23:59:59`
  }
  queryParams.value.delFlag = '0'
  workloadStatisticslist(queryParams.value).then(response => {
    response.rows.forEach(item => {
      item.newPatient = item.newPatient === '1' ? '是' : '否'
    })
    typeList.value = response.rows.map(el => ({
      ...el
    }))
    total.value = response.total
    loading.value = false
  })
}
getList()
/** 导出按钮操作 */
function handleExport() {
  proxy.download(
    'doc/visit/export',
    {
      ...queryParams.value
    },
    `dict_${new Date().getTime()}.xlsx`
  )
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
