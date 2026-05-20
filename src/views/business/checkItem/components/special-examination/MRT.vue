<!-- MRT检查 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body">
        <el-form :inline="true" label-position="right" label-width="80px" :model="patientInfo">
          <el-form-item label="上传附件" class="font14" style="margin-bottom: 0px">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :limit="5"
              :disabled="!isEdit"
              @uploadChange="onchange"
            />
          </el-form-item>
          <div
            style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
            v-if="showDoc"
          >
            就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
          </div>
          <el-row class="card-btn" v-if="showBtn">
            <el-button @click="resetQuery">重置</el-button>
            <el-button type="primary" @click="submitForm">提交</el-button>
          </el-row>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script setup name="MRT">
import UploadFile from '@/components/FileUpload/index.vue'
import { formatFile } from '../../../../../utils/index.js'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const emit = defineEmits(['update'])
const props = defineProps({
  id: {
    type: [String, Number],
    default: ''
  },
  data: {
    type: Object,
    default: () => ({})
  },
  showBtn: {
    type: Boolean,
    default: true
  },
  isEdit: {
    type: Boolean,
    default: true
  },
  showDoc: {
    type: Boolean,
    default: false
  }
})

const patientInfo = ref({
  fileList: [],
  docName: ''
})
watch(
  () => props.data,
  val => {
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = val
    } else {
      resetQuery()
    }
  },
  {
    immediate: true
  }
)
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    fileList: [],
    docName: ''
  }
}
const onchange = val => {
  patientInfo.value.fileList = val
}
/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name

  emit('update')
}
function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    docName: patientInfo.value.docName
  }
  const contant = { mrt: sq }

  return contant
}
defineExpose({
  getDataFun
})
</script>

<style></style>
