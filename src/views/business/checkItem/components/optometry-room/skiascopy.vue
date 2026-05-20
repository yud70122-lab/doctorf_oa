<!-- 检影 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body" v-for="(item, index) in patientInfo.skiascopyList" :key="'jy' + index">
        <div class="header m-t-10 m-l-10">
          <div class="row" v-if="isEdit">
            <el-icon :size="20" @click="add"><Plus /></el-icon>
            <el-icon :size="20" @click="del(index)"><Minus /></el-icon>
          </div>
          <div>
            <el-checkbox-group v-model="item.luokuang" :disabled="!isEdit">
              <el-checkbox :label="'1'">裸</el-checkbox>
              <el-checkbox :label="'2'">框</el-checkbox>
              <el-checkbox :label="'3'">
                其他&nbsp;
                <!-- <el-input
                  :disabled="!isEdit"
                  placeholder=""
                  v-model="item.luokuangqita"
                  style="width: 400px"
                  class="m-r-10"
                ></el-input> -->
              </el-checkbox>
            </el-checkbox-group>
          </div>
        </div>
        <div class="row" v-if="item.luokuang && item.luokuang.includes('3')">
          <el-input
            :disabled="!isEdit"
            placeholder="请输入备注"
            v-model="item.luokuangqita"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%; margin-left: 80px"
          ></el-input>
        </div>
        <div class="row m-t-10">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-d">
                  <el-input v-model="item.sdRR" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div class="item-d">
                  <el-input v-model="item.sdRX" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-d">
                  <el-input v-model="item.sdRRTwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div class="item-d">
                  <el-input v-model="item.sdRXTwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="left-body">
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div class="item-d">
                  <el-input v-model="item.sdhLR" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div class="item-d">
                  <el-input v-model="item.sdLX" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div class="item-d">
                  <el-input v-model="item.sdhLRTwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div class="item-d">
                  <el-input v-model="item.sdLXTwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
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

<script setup name="skiascopy">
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
  skiascopyList: [
    {
      slecetTag: '',
      oneR: '',
      oneRX: '',
      oneL: '',
      oneLX: '',
      twoR: '',
      twoRx: '',
      twoL: '',
      twoLx: '',
      luokuang: [],
      luokuangqita: ''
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
function del(index) {
  if (patientInfo.value.skiascopyList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.skiascopyList.splice(index, 1)
}
function add() {
  let len = patientInfo.value.skiascopyList.length
  if (len >= 3) {
    proxy.$modal.msgError('最多可填加三组')
    return
  }
  patientInfo.value.skiascopyList.push({
    slecetTag: '',
    oneR: '',
    oneRX: '',
    oneL: '',
    oneLX: '',
    twoR: '',
    twoRx: '',
    twoL: '',
    twoLx: '',
    luokuang: [],
    luokuangqita: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    skiascopyList: [
      {
        slecetTag: '',
        oneR: '',
        oneRX: '',
        oneL: '',
        oneLX: '',
        twoR: '',
        twoRx: '',
        twoL: '',
        twoLx: '',
        luokuang: [],
        luokuangqita: ''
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
  let sq = {
    skiascopyList: patientInfo.value.skiascopyList,
    docName: patientInfo.value.docName
  }
  const contant = { skiascopy: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  align-items: center;
}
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
    display: flex;
    align-items: center;
    padding: 8px;
    flex-wrap: wrap;
  }
  .item {
    width: 50%;
    display: flex;
    align-items: center;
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
    height: 50px;
    border: 1px solid #e5e5e5;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.item-d {
  width: 100%;
}
.m-t-10 {
  margin-top: 10px;
}
:deep(.el-input__wrapper) {
  width: 70px !important;
}
:deep(.el-icon) {
  margin-right: 15px;
}
.m-l-10 {
  margin-left: 10px;
}
</style>
