<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-07-14 16:52:49
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\advisory-room\writtenConsent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 医生详情介绍 -->
<template>
  <div class="app-container s-body">
    <el-card class="doc-card" shadow="never">
      <div>
        <el-row>
          <el-col>
            <el-form :model="queryDocParams" ref="queryDocRef" :inline="true" label-width="80px" @submit.native.prevent>
              <el-form-item label="医生姓名" prop="docName">
                <el-input
                  v-model="queryDocParams.docName"
                  placeholder="请输入医生姓名"
                  clearable
                  style="width: 240px"
                />
              </el-form-item>
              <el-form-item>
                <el-button @click="resetDocQuery">重置</el-button>
                <el-button type="primary" @click="handleDocQuery">查询</el-button>
              </el-form-item>
            </el-form>
          </el-col>
        </el-row>
        <el-row>
          <el-col>
            <el-button type="primary" @click="handleAdd">新增</el-button>
          </el-col>
        </el-row>
        <el-col>
          <el-table :data="docList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column label="医生姓名" align="center" fixed="left" prop="docName" />
            <el-table-column label="医生职称" align="center" prop="docTitle" :show-overflow-tooltip="true" />
            <el-table-column label="科室" align="center" prop="deptName" :show-overflow-tooltip="true" />
            <el-table-column label="医生介绍" align="center" prop="docIntroduction" :show-overflow-tooltip="true" />
            <el-table-column label="医生擅长" align="center" prop="docDesc" :show-overflow-tooltip="true" />
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              min-width="120"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <el-button link type="primary" icon="Edit" @click="handleEdit(scope.row)">编辑</el-button>
                <el-button link type="primary" icon="Delete" @click="handleDel(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="totalDoc > 0"
            :total="totalDoc"
            :pager-count="3"
            v-model:page="queryDocParams.pageNum"
            v-model:limit="queryDocParams.pageSize"
            @pagination="getDocList"
          />
        </el-col>
      </div>
    </el-card>
    <el-dialog :title="title" v-model="openForm" width="650px" append-to-body :close-on-click-modal="false">
      <div class="body">
        <el-form label-position="right" label-width="80px" :model="form" :rules="insRules" style="width: 600px">
          <el-form-item label="医生姓名" prop="docName" class="mr24">
            <el-input @focus="handChangeDoc" v-model="form.docName" placeholder="请输入医生姓名" />
          </el-form-item>
          <el-form-item label="科室" prop="deptId" class="mr24">
            <el-select v-model="form.deptId" placeholder="Select" size="large" style="width: 240px">
              <el-option v-for="item in roomList" :key="item.id" :label="item.roomName" :value="item.id" />
            </el-select>
          </el-form-item>

          <el-form-item label="职称/职务" prop="docTitle" class="mr24">
            <el-input v-model="form.docTitle" placeholder="请输入医生职称" />
          </el-form-item>
          <el-form-item label="擅长" prop="docDesc" class="mr24">
            <el-input
              v-model="form.docDesc"
              maxlength="500"
              show-word-limit
              type="textarea"
              placeholder="请输入医生擅长项"
            />
          </el-form-item>
          <el-form-item label="介绍" prop="docIntroduction" class="mr24">
            <el-input
              v-model="form.docIntroduction"
              maxlength="500"
              show-word-limit
              type="textarea"
              placeholder="请输入医生介绍"
            />
          </el-form-item>
          <el-form-item label="挂号费" prop="regFee" class="mr24">
            <el-input-number
              v-model="form.regFee"
              style="width: 100%"
              :precision="2"
              :step="0.1"
              :min="0"
              placeholder="请输入挂号费"
            />
          </el-form-item>
          <el-form-item label="上传附件" prop="fileList">
            <ImageUpload ref="fileUpload" :modelValue="fileList" :limit="1" @uploadChange="onchange" />
          </el-form-item>
        </el-form>
        <el-row class="card-btn">
          <el-button type="primary" @click="submitForm">提交</el-button>
        </el-row>
      </div>
    </el-dialog>
    <!-- 选择医生 -->
    <el-dialog :title="title" v-model="open" width="650px" append-to-body :close-on-click-modal="false">
      <div>
        <el-col>
          <el-table :data="docTwoList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column label="医生姓名" align="center" fixed="left" prop="userName" />
            <el-table-column label="医生电话" align="center" prop="phonenumber" :show-overflow-tooltip="true" />
            <!-- <el-table-column label="科室" align="center" fixed="left" prop="deptName" /> -->
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              min-width="80"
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
            v-model:page="queryDocParamsTwo.pageNum"
            v-model:limit="queryDocParamsTwo.pageSize"
            @pagination="getDocListTwo"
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
</template>

<script setup name="doctorIntroduce">
import { addDocIntroduceApi, doctorListApi, editDocIntroduceApi, deleteDocIntroduceApi } from '@/api/doctor/index'
import { listRoom } from '@/api/system/room'
import useUserStore from '@/store/modules/user'
import { getDepListUser } from '@/api/system/user'
import { ref } from 'vue'
const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const docList = ref([])
const docTwoList = ref([])
const roomList = ref([])

const title = ref('')
const openForm = ref(false)
const open = ref(false)

const totalDoc = ref(0)
const total = ref(0)
const fileList = ref([])
const queryDocParams = ref({
  docName: undefined,
  pageNum: 1,
  pageSize: 10
})
const queryDocParamsTwo = ref({
  pageNum: 1,
  pageSize: 10
})

const insRules = {
  docName: [{ required: true, trigger: 'blur', message: '请输入医生姓名' }],
  deptId: [{ required: true, trigger: 'blur', message: '请选择科室' }]
  // regFee: [{ required: true, trigger: 'change', message: '请输入挂号费' }]
}
const form = ref({})
/** 查询科室列表 */
function getRoomList() {
  listRoom({ pageNum: 1, pageSize: 999 }).then(response => {
    roomList.value = response.rows || []
  })
}
getRoomList()
function handleAdd() {
  openForm.value = true
  form.value = {}
  getDocListTwo()
}
function getDocListTwo() {
  let param = {
    pageNum: queryDocParamsTwo.value.pageNum,
    pageSize: queryDocParamsTwo.value.pageSize,
    status: 0
  }
  getDepListUser(param).then(response => {
    docTwoList.value = []
    if (response?.code == 200 && response?.rows?.length > 0) {
      docTwoList.value = response.rows || []
      // response.rows.forEach(element => {
      //   if (element?.depts?.length > 0) {
      //     element.depts.forEach(item => {
      //       item.userName = element.userName
      //       item.userId = element.userId
      //       item.phonenumber = element.phonenumber
      //       docTwoList.value.push(item)
      //     })
      //   }
      // })
    }
    total.value = response.total
  })
}
// 选择医生弹窗
function handChangeDoc() {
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
  let param = {
    docName: queryDocParams.value.docName,
    pageNum: queryDocParams.value.pageNum,
    pageSize: queryDocParams.value.pageSize
  }
  doctorListApi(param).then(response => {
    docList.value = response.rows
    totalDoc.value = response.total
  })
}
function handleChooseDoc(row) {
  form.value.docId = row.userId
  form.value.docName = row.userName
  open.value = false
}
function onCancelDoc() {
  open.value = false
}
const onchange = val => {
  fileList.value = val
}
/** 提交按钮 */
function submitForm() {
  if (!form.value.docId) {
    proxy.$modal.msgError('医生不能为空')
    return
  }
  if (!form.value.deptId) {
    proxy.$modal.msgError('科室不能为空')
    return
  }
  // if (!form.value.regFee) {
  //   proxy.$modal.msgError('挂号费不能为空')
  //   return
  // }
  if (fileList.value && fileList.value.length > 0) {
    form.value.docImage = fileList.value[0].url || ''
  }

  if (!form.value.id) {
    addDocIntroduceApi(form.value).then(res => {
      if (res?.code === 200) {
        openForm.value = false
        proxy.$modal.msgSuccess('医生介绍保存成功')

        getDocList()
      }
    })
  } else {
    let param = {
      id: form.value.id,
      userName: form.value.userName,
      docTitle: form.value.docTitle,
      docIntroduction: form.value.docIntroduction,
      docDesc: form.value.docDesc,
      regFee: form.value.regFee,
      docImage: form.value.docImage
    }
    editDocIntroduceApi(param).then(res => {
      if (res?.code === 200) {
        openForm.value = false
        proxy.$modal.msgSuccess('修改成功')

        getDocList()
      }
    })
  }
}
function handleEdit(data) {
  fileList.value = []
  form.value = {}
  form.value = { ...data }
  if (data.docImage) {
    fileList.value.push({
      url: data.docImage
    })
  }
  openForm.value = true
}
function handleDel(row) {
  deleteDocIntroduceApi(row.id).then(res => {
    if (res?.code === 200) {
      openForm.value = false
      proxy.$modal.msgSuccess('修改成功')

      getDocList()
    }
  })
}
getDocList()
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
