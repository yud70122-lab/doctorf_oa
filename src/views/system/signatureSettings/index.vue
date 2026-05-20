<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-11-12 17:16:31
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\advisory-room\writtenConsent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 上传医生签名 -->
<template>
  <div class="app-container s-body">
    <el-card class="update-log" shadow="never">
      <div class="body">
        <el-form :inline="true" label-position="right" label-width="80px" :model="patientInfo">
          <el-form-item label="上传附件" class="font14" style="margin-bottom: 0px">
            <ImageUpload ref="fileUpload" :modelValue="patientInfo.fileList" :limit="1" @uploadChange="onchange" />
          </el-form-item>
          <el-form-item label="医生姓名" prop="docName" class="mr24">
            <el-input @focus="handChangeDoc" v-model="form.docName" placeholder="请输入医生姓名" />
          </el-form-item>
        </el-form>
        <el-row class="card-btn">
          <el-button type="primary" @click="submitForm" :disabled="!patientInfo.fileList.length">提交</el-button>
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
            <el-table-column label="医生姓名" align="center" fixed="left" prop="userName" />
            <el-table-column label="医生电话" align="center" prop="phonenumber" :show-overflow-tooltip="true" />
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
</template>

<script setup name="signatureSettings">
import UploadFile from '@/components/FileUpload/index.vue'
import { getImgApi, addImgApi } from '@/api/system/form'
import { formatFile } from '@/utils/index.js'
import useUserStore from '@/store/modules/user'
import { listUser } from '@/api/system/user'
const { proxy } = getCurrentInstance()
const userStore = useUserStore()
const docList = ref([])
const title = ref('')
const open = ref(false)
const total = ref(0)
const patientInfo = ref({
  fileList: []
})
const queryDocParams = ref({
  pageNum: 1,
  pageSize: 10,
  userName: null,
  phone: null,
  idCard: null,
  black: null,
  newPatient: null
})
const form = ref({})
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
    pageNum: queryDocParams.value.pageNum,
    pageSize: queryDocParams.value.pageSize
  }
  listUser(param).then(response => {
    docList.value = response.rows
    total.value = response.total
  })
}
function handleChooseDoc(row) {
  console.log('row', row)
  form.value.docId = row.userId
  form.value.docName = row.userName
  open.value = false
}
function onCancelDoc() {
  open.value = false
}

const onchange = val => {
  patientInfo.value.fileList = val
  if (patientInfo.value.fileList.length > 0) {
    form.value.fileUrl = patientInfo.value.fileList[0].url
  } else {
    form.value.fileUrl = ''
  }
}

/** 提交按钮 */
function submitForm() {
  if (!form.value.docId) {
    proxy.$modal.msgError('医生不能为空')
    return
  }
  if (!form.value.fileUrl) {
    proxy.$modal.msgError('签名图片不能为空')
    return
  }
  addImgApi(form.value).then(res => {
    if (res?.code === 200) {
      proxy.$modal.msgSuccess('签名保存成功')
    }
  })
}
getDocList()
</script>

<style lang="scss" scoped>
.s-body {
  width: 100%;
  height: 100%;
}
</style>
