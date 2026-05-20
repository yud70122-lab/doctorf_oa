<!-- 试戴 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body m-t-10" v-for="(item, index) in patientInfo.shidaiList" :key="'sd' + index">
        <div class="row m-b-10" v-if="isEdit">
          <el-button type="primary" @click="add">添加表单</el-button>
          <el-button @click="del(index)">删除表单</el-button>
        </div>
        <div class="row m-b-10">
          <div class="row-item">
            <div class="item-p">
              <div class="label-p">品牌：</div>
              <div class="item-d">
                <el-input v-model="item.sdPingpai" placeholder="" class="input-w-180" :disabled="!isEdit"></el-input>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="body-text">R</div>
        </div>
        <div class="row">
          <div class="row-item item-b">
            <div class="item">
              <div class="label-w-20">Fk</div>
              <div class="item-d">
                <el-input
                  v-model="item.sdRfk"
                  placeholder=""
                  class="input-w-50"
                  :disabled="!isEdit"
                  style="width: 100%"
                ></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">TP</div>
              <div class="item-d">
                <el-input v-model="item.sdRt" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">CP</div>
              <div class="item-d">
                <el-input v-model="item.sdRp" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">P</div>
              <div class="item-d">
                <el-input v-model="item.sdRdia" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-40">Dia</div>
              <div class="item-d">
                <el-input v-model="item.sdRgjl" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="body-text">L</div>
        </div>
        <div class="row">
          <div class="row-item item-b">
            <div class="item">
              <div class="label-w-20">Fk</div>
              <div class="item-d">
                <el-input v-model="item.sdLfk" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">TP</div>
              <div class="item-d">
                <el-input v-model="item.sdLt" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">CP</div>
              <div class="item-d">
                <el-input v-model="item.sdLp" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-20">P</div>
              <div class="item-d">
                <el-input v-model="item.sdLdia" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
            <div class="item">
              <div class="label-w-40">Dia</div>
              <div class="item-d">
                <el-input v-model="item.sdLgjl" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
        v-if="showDoc"
      >
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn m-t-10" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="tryOn">
import UploadFile from '@/components/FileUpload/index.vue'
import { formatFile } from '@/utils/index.js'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const emit = defineEmits(['update'])
const { proxy } = getCurrentInstance()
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
  shidaiList: [
    {
      sdPingpai: '',
      sdRfk: '',
      sdRt: '',
      sdRp: '',
      sdRdia: '',
      sdRgjl: '',
      sdLfk: '',
      sdLt: '',
      sdLp: '',
      sdLdia: '',
      sdLgjl: ''
    }
  ],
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
const onchange = val => {
  patientInfo.value.fileList = val
}
function del(index) {
  if (patientInfo.value.shidaiList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.shidaiList.splice(index, 1)
}
function add() {
  let len = patientInfo.value.shidaiList.length
  if (len >= 3) {
    proxy.$modal.msgError('最多可填加三组')
    return
  }
  patientInfo.value.shidaiList.push({
    sdPingpai: '',
    sdRfk: '',
    sdRt: '',
    sdRp: '',
    sdRdia: '',
    sdRgjl: '',
    sdLfk: '',
    sdLt: '',
    sdLp: '',
    sdLdia: '',
    sdLgjl: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    shidaiList: [
      {
        sdPingpai: '',
        sdRfk: '',
        sdRt: '',
        sdRp: '',
        sdRdia: '',
        sdRgjl: '',
        sdLfk: '',
        sdLt: '',
        sdLp: '',
        sdLdia: '',
        sdLgjl: ''
      }
    ],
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
    shidaiList: patientInfo.value.shidaiList,
    docName: patientInfo.value.docName
  }
  const contant = { tryOn: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.row {
  display: flex;
  align-items: center;
  .row-title {
    width: 100%;
    height: 100%;
    text-align: left;
  }
  .left-body {
    width: 50%;
    height: 100%;
    text-align: center;
  }
  .right-body {
    width: 50%;
    min-height: 30px;
    height: 100%;
    text-align: center;
  }
  .row-item {
    width: 100%;
    display: flex;
    align-items: center;
    padding: 8px;
  }
  .item {
    display: flex;
    align-items: center;
    width: 20%;
    .label {
      min-width: 38px;
      margin-right: 2px;
      margin-left: 8px;
    }
  }
  .right-text {
    height: 50px;
    display: flex;
    align-items: center;
    border: 1px solid #e5e5e5;
    div {
      flex-grow: 1;
    }
  }
  .body-text {
    width: 100%;
    height: 50px;
    border: 1px solid #e5e5e5;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.m-t-10 {
  margin-top: 10px;
}
.m-b-10 {
  margin-bottom: 10px;
}
:deep(.el-radio) {
  margin-right: 10px;
}
:deep(.el-input__wrapper) {
  width: 70px !important;
}
.item-d {
  display: flex;
  align-items: center;
  width: calc(100% - 25px);
}
.input-w-180 {
  width: 260px;
}
.input-w-50 {
  width: 42px;
}
.label-w-20 {
  width: 20px;
  margin-right: 2px;
  margin-left: 2px;
}
.label-w-40 {
  width: 40px;
  margin-right: 1px;
  margin-left: 3px;
}
.item-b {
  border: 1px solid #e5e5e5;
}
.input-w-100 {
  width: 120px;
}
.item-p {
  display: flex;
  align-items: center;
}
.label-p {
  width: 60px;
}
</style>
