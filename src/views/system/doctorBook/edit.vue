<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-01-23 15:58:47
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\advisory-room\writtenConsent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 医生详情介绍 -->
<template>
  <el-dialog :title="title" v-model="moduleOpen" width="600px" append-to-body :close-on-click-modal="false">
  <div class="app-container s-body">
    <el-card class="doc-card" shadow="never">
      <div class="body">
        <el-form label-position="right" label-width="100px" :model="bookForm" style="width: 600px">
          <el-form-item label="医生归属部门" prop="deptId">
            <el-tree-select
              v-model="bookForm.deptId"
              :data="deptOptions"
              :props="{ value: 'id', label: 'label', children: 'children' }"
              value-key="id"
              placeholder="请选择归属部门"
              check-strictly
              style="width: 100%"
            />
          </el-form-item>
          <el-form-item label="医生姓名" prop="docName" class="">
            <el-input
              style="width: 100%"
              @focus="handChangeDoc"
              v-model="bookForm.docName"
              placeholder="请输入医生姓名"
            />
          </el-form-item>
          <el-form-item label="就诊时段" prop="docTitle" class="">
            <el-select v-model="bookForm.preTimes" multiple placeholder="Select" style="width: 100%">
              <el-option
                v-for="item in dateOptions"
                :key="item.dictLabel"
                :label="item.dictLabel"
                :value="item.dictLabel"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="就诊日期" prop="dates" class="">
            <el-select v-model="bookForm.dates" multiple placeholder="Select" style="width: 100%">
              <el-option v-for="item in dateList" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>
        </el-form>
        <el-row class="card-btn">
          <el-button type="primary" @click="submitForm">提交</el-button>
        </el-row>
      </div>
    </el-card>
    <!-- 选择医生 -->
    <el-dialog :title="title" v-model="open" width="650px" append-to-body :close-on-click-modal="false">
      <div>
        <el-col>
          <el-form :model="queryDocParams" ref="queryPatientRef" :inline="true" label-width="80px">
            <el-form-item label="医生姓名" prop="userName">
              <el-input v-model="queryDocParams.userName" placeholder="请输入医生姓名" clearable style="width: 240px" />
            </el-form-item>
            <el-form-item>
              <el-button @click="resetDocQuery">重置</el-button>
              <el-button type="primary" @click="handleDocQuery">查询</el-button>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col>
          <el-table :data="docList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column label="医生姓名" align="center" fixed="left" prop="docName" />
            <el-table-column label="职称" align="center" prop="docTitle" :show-overflow-tooltip="true" />
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              width="80"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <el-button link type="primary" icon="Edit" @click="handleChooseDoc(scope.row)">选择</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="total > 0"
            :total="total"
            :pager-count="3"
            v-model:page="queryDocParams.pageNum"
            v-model:limit="queryDocParams.pageSize"
            @pagination="getDocList"
          />
        </el-col>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="onCancelDoc">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
  </el-dialog>
</template>

<script setup name="doctorBookEdit">
import { docBookApi } from '@/api/system/form'
import useUserStore from '@/store/modules/user'
import { getDocApi, deptTreeSelect } from '@/api/system/user'
import { getDicts } from '@/api/system/dict/data'
import moment from 'moment'
const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const docList = ref([])
const title = ref('')
const open = ref(false)
const moduleOpen = ref(false)
const total = ref(0)
const queryDocParams = ref({
  pageNum: 1,
  pageSize: 10
})



const bookForm = ref({})
const deptOptions = ref(undefined)
const dateOptions = ref([])
const dateList = ref([])





function getDate() {
  dateList.value = []
  const currentDate = new Date() // 获取当前日期
  const sevenDays = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(currentDate.getTime() + i * 24 * 60 * 60 * 1000)
    return  moment(`${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`).format('YYYY-MM-DD')
  })
  dateList.value = sevenDays
}
getDate()
/** 查询部门下拉树结构 */
function getDeptTree() {
  deptTreeSelect().then(response => {
    deptOptions.value = response.data
  })
}
getDeptTree()
// 选择医生弹窗
function handChangeDoc() {
  // if (!bookForm.value.deptId) {
  //   proxy.$modal.msgError('请选择部门')

  //   return
  // }
  getDocList()
  title.value = '选择医生'
  open.value = true
}
/** 医生搜索按钮操作 */
function handleDocQuery() {
  queryDocParams.value.pageNum = 1
  getDocList()
}
/** 医生重置按钮操作 */
function resetDocQuery() {
  proxy.resetForm('queryDocRef')
  handleDocQuery()
}
/** 查询医生列表 */
function getDocList() {
  let param = {}
  getDocApi(param).then(response => {
    docList.value = response.rows
    total.value = response.total
  })
}
function handleChooseDoc(row) {
  bookForm.value.docId = row.docId
  bookForm.value.docName = row.docName
  open.value = false
}
function onCancelDoc() {
  open.value = false
}

/** 提交按钮 */
function submitForm() {
  if (!bookForm.value.docId) {
    proxy.$modal.msgError('医生不能为空')
    return
  }
  docBookApi(bookForm.value).then(res => {
    if (res?.code === 200) {
      proxy.$modal.msgSuccess('医生介绍保存成功')
    }
  })
}

function initSelect() {
  getDicts('date_list').then(res => {
    if (res && res.code === 200) {
      dateOptions.value = res.data || []
    }
  })
}


initSelect()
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
