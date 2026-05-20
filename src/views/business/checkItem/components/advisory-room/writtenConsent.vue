<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-13 10:00:02
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\advisory-room\writtenConsent.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 知情同意书签字 -->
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
          <el-row class="qianzi" v-if="patientInfo.imgUrl">
            <el-image style="width: 150px; height: 50px" :src="patientInfo.imgUrl" fit="fill" :disabled="!isEdit" />
          </el-row>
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

<script setup name="writtenConsent">
import UploadFile from '@/components/FileUpload/index.vue'
import { getImgApi } from '@/api/system/form'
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

const patientInfo = ref({
  fileList: []
})
watch(
  () => props.data,
  val => {
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = JSON.parse(JSON.stringify(val))
    }
  },
  {
    immediate: true
  }
)
function getImg() {
  return new Promise(resolve => {
    let param = {
      docId: userStore.userId
    }
    getImgApi(param).then(res => {
      let url = ''
      if (res?.code === 200 && res.rows?.length > 0) {
        url = res.rows[0].fileUrl || ''
      } else {
        url = ''
      }
      resolve(url)
    })
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    fileList: []
  }
}
const onchange = val => {
  patientInfo.value.fileList = val
}

/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  getImg().then(res => {
    patientInfo.value.imgUrl = res
    emit('update')
  })
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    imgUrl: patientInfo.value.imgUrl,
    docName: patientInfo.value.docName
  }
  const contant = { writtenConsent: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.qianzi {
  justify-content: flex-end;
  margin-bottom: 20px;
  margin-top: 20px;
}
:deep(.el-image__error) {
  background: white;
  color: black;
}
</style>
