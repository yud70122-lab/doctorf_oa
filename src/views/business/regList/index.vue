<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-07-14 16:52:49
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\advisory-room\writtenConsent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 小程序挂号列表 -->
<template>
  <div class="app-container s-body">
    <el-card class="doc-card" shadow="never">
      <div>
        <el-row>
          <el-col>
            <el-form :model="searchParams" ref="queryDocRef" :inline="true" label-width="80px" @submit.native.prevent>
              <el-form-item label="患者姓名" prop="name">
                <el-input v-model="searchParams.name" placeholder="请输入患者姓名" clearable style="width: 240px" />
              </el-form-item>
              <el-form-item label="就诊日期" prop="dateRange">
                <el-date-picker
                  v-model="dateRange"
                  type="daterange"
                  start-placeholder="请选择开始日期"
                  end-placeholder="请选择结束日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </el-form-item>
              <el-form-item label="就诊医生" prop="docId">
                <el-select
                  v-model="searchParams.docId"
                  filterable
                  clearable
                  placeholder="请选择医生"
                >
                  <el-option
                    v-for="doctor in doctorOptions"
                    :key="doctor.userId"
                    :label="doctor.userName"
                    :value="doctor.userId"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button @click="resetDocQuery">重置</el-button>
                <el-button type="primary" @click="handleDocQuery">查询</el-button>
              </el-form-item>
            </el-form>
          </el-col>
        </el-row>
        <el-row :gutter="10" class="mb8">
          <el-col :span="1.5">
            <el-button type="warning" plain icon="Download" @click="handleExport">导出</el-button>
          </el-col>
          <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>
        <el-col>
          <el-table :data="patientList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column label="患者病例编号" min-width="80" align="center" fixed="left" prop="logNo" />
            <el-table-column label="患者姓名" align="center"  prop="name" />
            <el-table-column label="手机号码" align="center" prop="phone" :show-overflow-tooltip="true" />
            <el-table-column label="身份证号码" min-width="120"  align="center" prop="idCard" :show-overflow-tooltip="true" />
            <el-table-column label="就诊日期" min-width="120" align="center" prop="regDate" :show-overflow-tooltip="true" />
            <el-table-column label="就诊状态" align="center" :show-overflow-tooltip="true">
              <template #default="scope">
                <span v-if="scope.row.tradeWaterThreeDtoList.length == 1">挂号成功</span>
                <span v-else-if="scope.row.tradeWaterThreeDtoList.length == 2">已取消</span>
                <span v-else>锁号成功</span>
              </template>
            </el-table-column>
            <el-table-column label="就诊医生" align="center" prop="docName" :show-overflow-tooltip="true" />
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="total > 0"
            :total="total"
            :pager-count="3"
            v-model:page="searchParams.pageNum"
            v-model:limit="searchParams.pageSize"
            @pagination="getRatientList"
          />
        </el-col>
      </div>
    </el-card>
  </div>
</template>

<script setup name="doctorIntroduce">
import { getPatientListApi } from '@/api/system/room'
import { listUser } from '@/api/system/user'
import useUserStore from '@/store/modules/user'
import { ref } from 'vue'
const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const patientList = ref([])
const total = ref(0)
const searchParams = ref({
  name: undefined,
  docId: undefined,
  pageNum: 1,
  pageSize: 10
})
const doctorOptions = ref([])
const dateRange = ref([])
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
getDocList()
function handleExport() {
  let param = {
    pageNum: searchParams.value.pageNum,
    pageSize: searchParams.value.pageSize,
    name: searchParams.value.name,
    docId: searchParams.value.docId
  }
  if (dateRange.value && dateRange.value.length > 0) {
    param.start = `${dateRange.value[0]} 00:00:00`
    param.end = `${dateRange.value[1]} 23:59:59`
  } else {
    param.start = undefined
    param.end = undefined
  }
  proxy.download(
    'doc/reg/log/export',
    {
      ...param
    },
    `dict_${new Date().getTime()}.xlsx`
  )
}
function handleDocQuery() {
  searchParams.value.pageNum = 1
  getRatientList()
}

/** 查询科室列表 */
function getRatientList() {
  let param = {
    pageNum: searchParams.value.pageNum,
    pageSize: searchParams.value.pageSize,
    name: searchParams.value.name,
    docId: searchParams.value.docId
  }
  if (dateRange.value && dateRange.value.length > 0) {
    param.start = `${dateRange.value[0]} 00:00:00`
    param.end = `${dateRange.value[1]} 23:59:59`
  } else {
    param.start = undefined
    param.end = undefined
  }
  getPatientListApi(param).then(response => {
    patientList.value = response.rows || []
    total.value = response.total
  })
}
/** 医生重置按钮操作 */
function resetDocQuery() {
  proxy.resetForm('queryDocRef')
  dateRange.value = []
  searchParams.value.name = undefined
  searchParams.value.docId = undefined
  handleDocQuery()
}
getRatientList()
</script>

<style lang="scss" scoped>
.s-body {
  width: 100%;
  height: 100%;
  .doc-card {
    .body {
      width: 100%;
      display: flex;
      justify-content: center;
      flex-direction: column;
      align-items: center;
    }
  }
}
</style>
