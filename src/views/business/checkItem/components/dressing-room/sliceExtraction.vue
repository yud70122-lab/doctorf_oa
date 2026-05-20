<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-13 10:04:37
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\dressing-room\sliceExtraction.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 取片 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="log">
        <el-form :inline="true" label-position="right" label-width="100px" :model="patientInfo">
          <el-form-item label="上传镜片参数" class="font14" style="margin-bottom: 0px">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :limit="5"
              :disabled="!isEdit"
              @uploadChange="onchange"
            />
          </el-form-item>
        </el-form>
        <el-checkbox-group v-model="patientInfo.sliceExtractionList" :disabled="!isEdit">
          <el-checkbox v-for="item in checkList" :key="item.dictValue" :label="item.dictValue">
            {{ item.dictLabel }}
          </el-checkbox>
          <el-checkbox label="qita">
            其他
            <!-- <el-input
              placeholder=""
              v-model="patientInfo.qita"
              style="width: 400px"
              class="m-r-10"
              :disabled="!isEdit"
            ></el-input> -->
          </el-checkbox>
        </el-checkbox-group>
        <el-input
          v-if="patientInfo.sliceExtractionList && patientInfo.sliceExtractionList.includes('qita')"
          :disabled="!isEdit"
          placeholder=""
          v-model="patientInfo.qita"
          type="textarea"
          maxlength="200"
          autosize
          show-word-limit
          style="width: 100%"
        ></el-input>
      </div>
      <div
        style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
        v-if="showDoc"
      >
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn" style="margin-top: 15px" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="sliceExtraction">
import UploadFile from '@/components/FileUpload/index.vue'
import { getDicts } from '@/api/system/dict/data'
import { formatFile } from '@/utils/index.js'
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

const checkList = ref([])
const form = ref({
  id: '',
  type: '',
  patientId: props.id,
  patientName: '',
  patientPhone: '',
  patientIdCard: '',
  docId: '',
  docName: '',
  formTime: '',
  formContent: ''
})
const onchange = val => {
  patientInfo.value.fileList = val
}
const patientInfo = ref({
  sliceExtractionList: [],
  fileList: [],
  qita: '',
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
    getCheckList()
  },
  {
    immediate: true
  }
)
function getCheckList() {
  getDicts('qu_pian').then(res => {
    if (res && res.code === 200) {
      checkList.value = res.data || []
    }
  })
}

/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    convergence: '',
    positionOne: '',
    positionTwo: '',
    dominant: '',
    fileList: [],
    qita: '',
    docName: ''
  }
}

/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  emit('update')
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    sliceExtractionList: patientInfo.value.sliceExtractionList,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    qita: patientInfo.value.qita,
    docName: patientInfo.value.docName
  }
  const contant = { sliceExtraction: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
:deep(.el-checkbox-group) {
  display: flex;
  flex-direction: column;
}
</style>
>
