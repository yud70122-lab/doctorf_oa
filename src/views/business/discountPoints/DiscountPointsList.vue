<template>
  <div>
    <!-- 折扣积分查询 -->
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="100px">
              <div class="flex-row">
                <div>
                  <el-form-item label="推荐人姓名" prop="pointPatientName">
                    <el-input
                      v-model="queryParams.pointPatientName"
                      placeholder="请输入推荐人姓名"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="推荐人电话" prop="pointPatientPhone">
                    <el-input
                      v-model="queryParams.pointPatientPhone"
                      placeholder="请输入推荐人电话"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="推荐人证件号" prop="pointPatientIdCard">
                    <el-input
                      v-model="queryParams.pointPatientIdCard"
                      placeholder="请输入推荐人证件号"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                </div>
              </div>
            </el-form>
            <el-row>
              <el-col :span="24" class="btn-box">
                <el-form-item>
                  <el-button type="primary" @click="handleQuery">搜索</el-button>
                  <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
      </el-row>
      <el-row>
        <el-col class="card-box">
          <el-card class="card-box-relative" shadow="never">
            <el-table v-loading="loading" :data="formList">
              <el-table-column label="推荐人姓名" align="center" prop="pointPatientName" />
              <el-table-column label="推荐人电话" align="center" prop="pointPatientPhone" />
              <el-table-column label="推荐人身份证" align="center" prop="pointPatientIdCard" />
              <el-table-column label="未消费片数" align="center" prop="glassesNum" />
              <el-table-column label="最后一次折扣" align="center" prop="systemPoint" />
              <el-table-column
                label="创建人"
                align="center"
                prop="createName"
                width="120"
                :show-overflow-tooltip="true"
              />
              <el-table-column
                label="更新人"
                align="center"
                prop="updateName"
                width="120"
                :show-overflow-tooltip="true"
              />
              <!-- <el-table-column label="折扣" align="center" width="120" prop="pointNum" />
              <el-table-column label="积分" align="center" prop="pointScore" /> -->
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="220"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <!-- <el-button link type="primary" icon="" @click="handleUpdate(scope.row)">修改</el-button> -->
                  <el-button link type="primary" icon="" @click="handleDetail(scope.row)">详情</el-button>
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
    <el-dialog title="修改积分" v-model="open" width="600px" append-to-body :close-on-click-modal="false">
      <el-form ref="dataRef" :model="form" :rules="rules" label-width="110px">
        <el-form-item label="积分" prop="pointScore" class="mr24">
          <el-input v-model="form.pointScore" placeholder="请输入积分" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="Form">
import { listPoint, updatePoint } from '@/api/system/pointValue'
import { useRouter } from 'vue-router'
const router = useRouter()
const { proxy } = getCurrentInstance()
const formList = ref([])
const loading = ref(false)
const total = ref(0)
const open = ref(false)
const showDetail = ref(false)

const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    pointPatientId: null,
    pointPatientName: null,
    pointPatientPhone: null,
    pointPatientIdCard: null
  },
  form: {}
})

const { queryParams, form } = toRefs(data)

/** 表单重置 */
function getList() {
  loading.value = true
  listPoint(queryParams.value).then(response => {
    formList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
    pointPatientId: null,
    pointPatientName: null,
    pointPatientPhone: null,
    pointPatientIdCard: null
  }
  getList()
}
function handleDetail(row) {
  router.push({ path: 'tuijianren', query: { id: row.pointPatientId } })
}
function handleUpdate(row) {
  form.value.id = row.id
  form.value.pointScore = row.pointScore
  open.value = true
}
/** 取消按钮 */
function cancel() {
  form.value = {}
  open.value = false
}
function submitForm() {
  loading.value = true
  updatePoint(form.value).then(response => {
    loading.value = false
    getList()
  })
}
getList()
</script>
<style lang="scss" scoped>
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
:deep(.el-form-item__content) {
  justify-content: center !important;
}
</style>
