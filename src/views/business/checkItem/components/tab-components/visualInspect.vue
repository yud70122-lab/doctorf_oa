<!-- 视力检查 -->
<template>
  <div class="visual-inspect">
    <el-card shadow="never">
      <div class="item-body">
        <div class="item-row">
          <div class="table-title-body">
            <span class="item-table-text">眼别</span>
          </div>
          <div class="item-table flex-center">
            <div class="row-label">R</div>
          </div>
          <div class="item-table flex-center">
            <div class="row-label">L</div>
          </div>
        </div>
        <div class="item-row">
          <div class="table-title-body">
            <span class="item-table-text">远视力</span>
          </div>
          <div class="item-table">
            <div class="table-row">
              <div class="row-label">裸眼：</div>
              <el-input v-model="patientInfo.distantNakedL" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">框架：</div>
              <el-input v-model="patientInfo.distantFrameL" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">片上：</div>
              <el-input v-model="patientInfo.distantOnL" placeholder="" :disabled="!isEdit" clearable />
            </div>
          </div>
          <div class="item-table">
            <div class="table-row">
              <div class="row-label">裸眼：</div>
              <el-input v-model="patientInfo.distantNakedR" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">框架：</div>
              <el-input v-model="patientInfo.distantFrameR" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">片上：</div>
              <el-input v-model="patientInfo.distantOnR" placeholder="" :disabled="!isEdit" clearable />
            </div>
          </div>
        </div>
        <div class="item-row item-mr">
          <div class="table-title-body">
            <span class="item-table-text">近视力</span>
          </div>
          <div class="item-table">
            <div class="table-row">
              <div class="row-label">裸眼：</div>
              <el-input v-model="patientInfo.nearNakedL" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">框架：</div>
              <el-input v-model="patientInfo.nearFrameL" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">片上：</div>
              <el-input v-model="patientInfo.nearOnL" placeholder="" :disabled="!isEdit" clearable />
            </div>
          </div>
          <div class="item-table">
            <div class="table-row">
              <div class="row-label">裸眼：</div>
              <el-input v-model="patientInfo.nearNakedR" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">框架：</div>
              <el-input v-model="patientInfo.nearFrameR" placeholder="" :disabled="!isEdit" clearable />
            </div>
            <div class="table-row">
              <div class="row-label">片上：</div>
              <el-input v-model="patientInfo.nearOnR" placeholder="" :disabled="!isEdit" clearable />
            </div>
          </div>
        </div>
        <div class="check-body">
          <el-row>
            <el-col :span="24">
              <el-form-item label="镜片：划痕：">
                <el-radio-group v-model="patientInfo.lensScratch" :disabled="!isEdit">
                  <el-radio label="-">( - )</el-radio>
                  <el-radio label="+">( + )</el-radio>
                  <el-radio label="++">( ++ )</el-radio>
                  <el-radio label="+++">( +++ )</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="镜架：">
                <el-checkbox-group v-model="patientInfo.eyeglassFrame" :disabled="!isEdit">
                  <el-checkbox label="正常">正常</el-checkbox>
                  <el-checkbox label="脱色">脱色</el-checkbox>
                  <el-checkbox label="变形">变形</el-checkbox>
                  <el-checkbox label="裂痕">裂痕</el-checkbox>
                  <el-checkbox label="其他">
                    其他
                    <!-- <el-input
                      placeholder="请输入"
                      v-model="patientInfo.qita"
                      style="width: 250px"
                      type="textarea"
                      maxlength="200"
                      show-word-limit
                      autosize
                      :disabled="!isEdit"
                    ></el-input> -->
                  </el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row v-if="patientInfo.eyeglassFrame && patientInfo.eyeglassFrame.includes('其他')">
            <div class="textarea-body">
              <el-input
                placeholder="请输入"
                v-model="patientInfo.qita"
                style="width: 100%"
                type="textarea"
                maxlength="200"
                show-word-limit
                autosize
                :disabled="!isEdit"
              ></el-input>
            </div>
          </el-row>
        </div>
        <div
          style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
          v-if="showDoc"
        >
          就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
        </div>
        <el-row class="card-btn" v-if="showBtn" style="padding-top: 15px">
          <el-button @click="resetQuery">重置</el-button>
          <el-button type="primary" @click="submitForm">提交</el-button>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup name="visualInspect">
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
  distantNakedL: '',
  distantFrameL: '',
  distantOnL: '',
  distantNakedR: '',
  distantFrameR: '',
  distantOnR: '',
  nearNakedL: '',
  nearFrameL: '',
  nearOnL: '',
  nearNakedR: '',
  nearFrameR: '',
  nearOnR: '',
  lensScratch: '',
  eyeglassFrame: [],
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
  },
  {
    immediate: true
  }
)

/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    distantNakedL: '',
    distantFrameL: '',
    distantOnL: '',
    distantNakedR: '',
    distantFrameR: '',
    distantOnR: '',
    nearNakedL: '',
    nearFrameL: '',
    nearOnL: '',
    nearNakedR: '',
    nearFrameR: '',
    nearOnR: '',
    lensScratch: '',
    eyeglassFrame: [],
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
  let sq = {
    distantNakedL: patientInfo.value.distantNakedL,
    distantFrameL: patientInfo.value.distantFrameL,
    distantOnL: patientInfo.value.distantOnL,
    distantNakedR: patientInfo.value.distantNakedR,
    distantFrameR: patientInfo.value.distantFrameR,
    distantOnR: patientInfo.value.distantOnR,
    nearNakedL: patientInfo.value.nearNakedL,
    nearFrameL: patientInfo.value.nearFrameL,
    nearOnL: patientInfo.value.nearOnL,
    nearNakedR: patientInfo.value.nearNakedR,
    nearFrameR: patientInfo.value.nearFrameR,
    nearOnR: patientInfo.value.nearOnR,
    lensScratch: patientInfo.value.lensScratch,
    eyeglassFrame: patientInfo.value.eyeglassFrame,
    qita: patientInfo.value.qita,
    docName: patientInfo.value.docName
  }
  const contant = { visualInspect: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style scoped>
.visual-inspect {
}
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
.flex-center {
  display: flex;
  justify-content: center;
}
.textarea-body {
  margin-left: 100px;
  margin-top: 15px;
  width: 100%;
}
</style>
