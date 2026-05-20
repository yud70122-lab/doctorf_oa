<template>
  <!-- 推荐人设置 -->
  <div>
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="110px">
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
                  <el-form-item label="患者电话" prop="patientPhone">
                    <el-input
                      v-model="queryParams.patientPhone"
                      placeholder="请输入患者电话"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者身份证" prop="patientIdCard">
                    <el-input
                      v-model="queryParams.patientIdCard"
                      placeholder="请输入患者身份证"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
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
          <el-card class="" shadow="never">
            <el-row :gutter="10" class="mb8">
              <el-col :span="1.5">
                <el-button
                  type="primary"
                  plain
                  icon="Plus"
                  @click="handleAdd"
                  v-hasPermi="['dataManagement:referrer:add']"
                >
                  新增
                </el-button>
              </el-col>
            </el-row>

            <el-table :data="list" style="width: 100%" v-loading="loading">
              <el-table-column label="患者姓名" align="center" fixed="left" width="120" prop="patientName" />
              <el-table-column label="患者电话" align="center" width="120" prop="patientPhone" />
              <el-table-column label="患者身份证" align="center" width="220" prop="patientIdCard" />
              <el-table-column label="消费类型" align="center" width="180" prop="costType">
                <template #default="scope">
                  <span>{{ scope.row.costType === '0' ? '折扣' : '积分' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="眼镜片数" align="center" width="120" prop="glassesNum" />
              <el-table-column label="折扣" align="center" prop="pointNum" />
              <el-table-column label="积分" align="center" prop="pointScore" />
              <el-table-column
                label="消费用途"
                align="center"
                prop="whyUse"
                width="220"
                :show-overflow-tooltip="true"
              />
              <el-table-column
                label="消费日期"
                align="center"
                prop="createTime"
                width="220"
                :show-overflow-tooltip="true"
              />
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
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="280"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleUpdate(scope.row)"
                    v-hasPermi="['dataManagement:referrer:edit']"
                  >
                    修改
                  </el-button>
                  <!-- <el-button
                    link
                    type="primary"
                    icon="Delete"
                    @click="handleDelete(scope.row)"
                    v-hasPermi="['dataManagement:referrer:remove']"
                  >
                    删除
                  </el-button> -->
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
          </el-card>
        </el-col>
      </el-row>
      <!-- 选择推荐人 -->
      <el-dialog :title="'选择'" v-model="opent" width="650px" append-to-body :close-on-click-modal="false">
        <div>
          <el-col>
            <el-form :model="queryPatientParams" ref="queryPatientRef" :inline="true" label-width="100px">
              <el-form-item :label="'推荐人'" prop="pointPatientName">
                <el-input
                  v-model="queryPatientParams.pointPatientName"
                  placeholder="请输入推荐人姓名"
                  clearable
                  style="width: 240px"
                />
              </el-form-item>
              <el-form-item>
                <el-button @click="resetPatientQuery">重置</el-button>
                <el-button type="primary" @click="handlePatientQuery">查询</el-button>
              </el-form-item>
            </el-form>
          </el-col>
          <el-col>
            <el-table :data="patientList" style="width: 100%">
              <el-table-column width="55" align="center" />
              <el-table-column :label="'推荐人姓名'" align="center" fixed="left" prop="pointPatientName" />
              <el-table-column
                :label="'荐人电话'"
                align="center"
                prop="pointPatientPhone"
                :show-overflow-tooltip="true"
              />
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="80"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleChoose(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                  >
                    选择
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col style="padding-right: 8px">
            <pagination
              v-show="tuijianrenTotal > 0"
              :total="tuijianrenTotal"
              v-model:page="queryPatientParams.pageNum"
              v-model:limit="queryPatientParams.pageSize"
              @pagination="getPatientList"
            />
          </el-col>
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="onCancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 消费 -->
      <el-dialog :title="'消费'" v-model="open" width="650px" append-to-body :close-on-click-modal="false">
        <el-form :model="xiaofeiForm" ref="ruleForm" :inline="true" label-width="100px">
          <el-form-item label="推荐人姓名" prop="patientName" class="mr24">
            <el-input @focus="handChange(true)" v-model="xiaofeiForm.patientName" placeholder="请输入推荐人姓名" />
          </el-form-item>
          <el-form-item :label="'片数'" prop="glassesNum">
            <el-input v-model="xiaofeiForm.glassesNum" placeholder="请输入片数" />
          </el-form-item>
          <el-form-item :label="'消费用途'" prop="whyUse">
            <el-input v-model="xiaofeiForm.whyUse" placeholder="请输入消费用途" />
          </el-form-item>
          <el-form-item label="消费类型" prop="costType" class="mr24">
            <el-select v-model="xiaofeiForm.costType" placeholder="请选择" class="w100i">
              <el-option v-for="item in option" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="消费日期" prop="createTime" class="mr24">
            <el-date-picker
              v-model="xiaofeiForm.createTime"
              type="datetime"
              value-format="YYYY-MM-DD HH:mm:ss"
              placeholder=""
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancel">取 消</el-button>
            <el-button @click="ok" type="primary">确 认</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="xiaofei">
import useDictStore from '@/store/modules/dict'
import { costListApi, addCostApi, updateCostApi, delCostApi } from '@/api/system/cost'
import { listPatient } from '@/api/system/patient'
import { listPoint } from '@/api/system/pointValue'
import { useRoute } from 'vue-router'
import { ref } from '@vue/reactivity'
const route = useRoute()
const { proxy } = getCurrentInstance()

const list = ref([])
const open = ref(false)
const loading = ref(false)
const total = ref(0)
const opent = ref(false)
const tuijianrenTotal = ref(0)
const patientList = ref([])
const title = ref('')

const option = ref([
  {
    value: '0',
    label: '折扣'
  },
  {
    value: '1',
    label: '积分'
  }
])

const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    patientName: null,
    patientPhone: null,
    patientIdCard: null
  },
  queryPatientParams: {
    pageNum: 1,
    pageSize: 10,
    pointPatientName: null
  },
  xiaofeiForm: {
    patientName: '',
    glassesNum: null,
    whyUse: '',
    patientId: null
  }
})
const { queryParams, queryPatientParams, xiaofeiForm } = toRefs(data)
function handleChoose(row) {
  console.log('row:::::::::::::', row)
  xiaofeiForm.value.patientName = row.pointPatientName
  xiaofeiForm.value.patientId = row.pointPatientId
  opent.value = false
}
function onCancel() {
  opent.value = false
}
/** 患者搜索按钮操作 */
function handlePatientQuery() {
  queryPatientParams.value.pageNum = 1
  getPatientList()
}
/** 患者重置按钮操作 */
function resetPatientQuery() {
  proxy.resetForm('queryPatientRef')
  handlePatientQuery()
}
/** 查询患者列表 */
function getPatientList() {
  listPoint(proxy.addDateRange(queryPatientParams.value)).then(response => {
    patientList.value = response.rows
    tuijianrenTotal.value = response.total
  })
}
// 选择患者弹窗
function handChange(isTuijianren = false) {
  opent.value = true
  getPatientList()
}
/** 查询列表 */
function getList() {
  loading.value = true
  costListApi(queryParams.value).then(response => {
    list.value = response.rows
    total.value = response.total
    loading.value = false
  })
}
getList()
/** 取消按钮 */
function cancel() {
  open.value = false
  resetQuery()
}
function ok() {
  if (xiaofeiForm.value.glassesNum) {
    xiaofeiForm.value.glassesNum = parseInt(xiaofeiForm.value.glassesNum)
  }
  if (xiaofeiForm.value.id) {
    updateCostApi(xiaofeiForm.value).then(res => {
      if (res?.code == 200) {
        proxy.$modal.msgSuccess('修改成功')
        open.value = false
        getList()
      }
    })
  } else {
    addCostApi(xiaofeiForm.value).then(res => {
      if (res?.code == 200) {
        proxy.$modal.msgSuccess('新增成功')
        open.value = false
        getList()
      }
    })
  }
}
/** 表单重置 */
function resetQuery() {
  proxy.resetForm('queryRef')
  getList()
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 新增按钮操作 */
function handleAdd() {
  resetQuery()
  xiaofeiForm.value = {}
  open.value = true
}
/** 修改按钮操作 */
function handleUpdate(row) {
  xiaofeiForm.value = row
  open.value = true
}

/** 删除按钮操作 */
function handleDelete(row) {
  const referreId = row.id || ''
  proxy.$modal
    .confirm('是否删除？')
    .then(function () {
      return delCostApi(referreId)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

getList()
</script>
<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
</style>
