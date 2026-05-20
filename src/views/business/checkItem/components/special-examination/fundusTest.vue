<!-- 眼底检查 -->
<template>
  <div class="visual-inspect">
    <div class="item-body">
      <div class="item-row">
        <div class="table-title-body">
          <span class="item-table-text">眼别</span>
        </div>
        <div class="item-table d-f-c">
          <div class="row-label">R</div>
        </div>
        <div class="item-table d-f-c">
          <div class="row-label">L</div>
        </div>
      </div>
      <div class="item-row">
        <div class="table-title-body">
          <span class="item-table-text">玻璃体</span>
        </div>
        <div class="item-table">
          <div class="table-row">
            <el-checkbox-group v-model="patientInfo.vitreumR" :disabled="!isEdit">
              <el-checkbox :label="'正常'">正常</el-checkbox>
              <el-checkbox :label="'其他'">
                其他
                <!-- <el-input
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.qitar"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  :disabled="!isEdit"
                  show-word-limit
                  style="width: 180px"
                  class="m-r-10"
                ></el-input> -->
              </el-checkbox>
            </el-checkbox-group>
          </div>
          <el-input
            :disabled="!isEdit"
            placeholder=""
            v-model="patientInfo.qitar"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%"
          ></el-input>
        </div>
        <div class="item-table">
          <div class="table-row">
            <el-checkbox-group v-model="patientInfo.vitreumL" :disabled="!isEdit">
              <el-checkbox :label="'正常'">正常</el-checkbox>
              <el-checkbox :label="'其他'">
                其他
                <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.qital"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                  class="m-r-10"
                ></el-input> -->
              </el-checkbox>
            </el-checkbox-group>
          </div>
          <el-input
            :disabled="!isEdit"
            placeholder=""
            v-model="patientInfo.qital"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%"
          ></el-input>
        </div>
      </div>
      <div class="item-row item-mr">
        <div class="table-title-body">
          <span class="item-table-text">视网膜</span>
        </div>
        <div class="item-table">
          <div class="table-row">
            <el-checkbox-group v-model="patientInfo.retinaR" :disabled="!isEdit">
              <el-checkbox :label="'正常'">正常</el-checkbox>
              <el-checkbox :label="'豹纹状改变'">豹纹状改变</el-checkbox>
              <el-checkbox :label="'脉络膜环'">脉络膜环</el-checkbox>
              <el-checkbox :label="'视盘边界'">
                视盘边界
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.bianjieR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'色'">
                色
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.seR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'C/D'">
                C/D=
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.cdR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'中心凹反射'">
                中心凹反射
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.zhongxinR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'出血'">
                出血
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.chuxueR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'渗出'">渗出
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.shenchuR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'A/V'">
                A/V=
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.avR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'其他'">
                其他
                <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.qitaRtwo"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                  class="m-r-10"
                ></el-input> -->
              </el-checkbox>
            </el-checkbox-group>
          </div>
          <el-input
            :disabled="!isEdit"
            placeholder=""
            v-model="patientInfo.qitaRtwo"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%"
          ></el-input>
        </div>
        <div class="item-table">
          <div class="table-row">
            <el-checkbox-group v-model="patientInfo.retinaL" :disabled="!isEdit">
              <el-checkbox :label="'正常'">正常</el-checkbox>
              <el-checkbox :label="'豹纹状改变'">豹纹状改变</el-checkbox>
              <el-checkbox :label="'脉络膜环'">脉络膜环</el-checkbox>
              <el-checkbox :label="'视盘边界'">
                视盘边界
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.bianjieL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'色'">
                色
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.seL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'C/D'">
                C/D=
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.cdL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'中心凹反射'">
                中心凹反射
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.zhongxinL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'出血'">
                出血
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.chuxueL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'渗出'">渗出
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.shenchuL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'A/V'">
                A/V=
                <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.avL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input>
              </el-checkbox>
              <el-checkbox :label="'其他'">
                其他
                <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.qitaLtwo"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 120px"
                  class="m-r-10"
                ></el-input> -->
              </el-checkbox>
            </el-checkbox-group>
          </div>
          <el-input
            :disabled="!isEdit"
            placeholder=""
            v-model="patientInfo.qitaLtwo"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%"
          ></el-input>
        </div>
      </div>
      <div class="row m-t-10">
        <el-form :inline="true" label-position="right" label-width="120px" :model="patientInfo">
          <el-form-item label="上传图片" class="font14" style="margin-bottom: 0px">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :limit="5"
              :disabled="!isEdit"
              @uploadChange="onchange"
            />
          </el-form-item>
        </el-form>
      </div>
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
    </div>
  </div>
</template>

<script setup name="fundusTest">
import UploadFile from '@/components/FileUpload/index.vue'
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

const patientInfo = ref({
  vitreumL: [],
  vitreumR: [],
  retinaL: [],
  retinaR: [],
  qitar: '',
  qital: '',
  qitaRtwo: '',
  qitaLtwo: '',
  bianjieR: '',
  seR: '',
  cdR: '',
  zhongxinR: '',
  chuxueR: '',
  shenchuR: '',
  avR: '',
  bianjieL: '',
  seL: '',
  cdL: '',
  zhongxinL: '',
  chuxueL: '',
  shenchuL: '',
  avL: '',
  fileList: [],
  docName: ''
})
const onchange = val => {
  patientInfo.value.fileList = val
}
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
    vitreumL: [],
    vitreumR: [],
    retinaL: [],
    retinaR: [],
    qitar: '',
    qital: '',
    qitaRtwo: '',
    qitaLtwo: '',
    bianjieR: '',
    seR: '',
    cdR: '',
    zhongxinR: '',
    chuxueR: '',
    shenchuR: '',
    avR: '',
    bianjieL: '',
    seL: '',
    cdL: '',
    zhongxinL: '',
    chuxueL: '',
    shenchuL: '',
    avL: '',
    fileList: [],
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
    vitreumL: patientInfo.value.vitreumL,
    vitreumR: patientInfo.value.vitreumR,
    retinaL: patientInfo.value.retinaL,
    retinaR: patientInfo.value.retinaR,
    qitar: patientInfo.value.qitar,
    qital: patientInfo.value.qital,
    qitaRtwo: patientInfo.value.qitaRtwo,
    qitaLtwo: patientInfo.value.qitaLtwo,
    bianjieR: patientInfo.value.bianjieR,
    seR: patientInfo.value.seR,
    cdR: patientInfo.value.cdR,
    zhongxinR: patientInfo.value.zhongxinR,
    chuxueR: patientInfo.value.chuxueR,
    shenchuR: patientInfo.value.shenchuR,
    avR: patientInfo.value.avR,
    bianjieL: patientInfo.value.bianjieL,
    seL: patientInfo.value.seL,
    cdL: patientInfo.value.cdL,
    zhongxinL: patientInfo.value.zhongxinL,
    chuxueL: patientInfo.value.chuxueL,
    shenchuL: patientInfo.value.shenchuL,
    avL: patientInfo.value.avL,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    docName: patientInfo.value.docName
  }
  const contant = { fundusTest: sq }

  return contant
}
defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
:deep(.el-form-item--default) {
  margin: 0px !important;
}
:deep(.el-form-item) {
  margin: 0px !important;
}
.item-title {
  height: 20px;
  font-size: 14px;
  font-weight: 600;
}
.item-body {
  padding-top: 10px;
}
.item-row {
  display: flex;
}
.table-title-body {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20%;
  min-width: 150px;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #e5e5e5;
}
.item-table-text {
  font-size: 14px;
  font-weight: 600px !important;
}
.item-table {
  flex-grow: 1;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #e5e5e5;
}
.table-row {
  display: flex;
  padding: 2px;
  align-items: center;
}
.row-label {
  width: 60px;
}
.item-table-title {
  font-size: 14px;
  font-weight: 600px !important;
}

.time-body {
  padding-top: 15px;
}
.time-item {
  position: relative;
  min-height: 50px;
}
.time-icon-text {
  position: absolute;
  width: 15px;
  height: 15px;
  right: 21px;
  border-radius: 8px;
  top: 3px;
}
.item-mr {
  margin-bottom: 15px;
}
.check-body {
  padding-left: 10px;
  position: relative;
}
.check-line {
  position: absolute;
  height: 50px;
  border-left: 2px solid;
  top: 7px;
  left: 2px;
}
:deep(.el-form-item__label) {
  width: 100px;
  justify-content: flex-start;
}
:deep(.el-checkbox-group) {
  display: flex;
  flex-direction: column;
}
:deep(.el-checkbox__label) {
  display: flex;
  align-items: center;
}
:deep(.el-checkbox) {
  margin-top: 4px;
  margin-bottom: 4px;
}
.m-r-10 {
  margin-left: 10px;
}
.d-f-c {
  display: flex;
  justify-content: center;
}
</style>
