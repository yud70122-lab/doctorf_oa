<!-- 角膜接触镜片上主观检影 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body">
        <div class="row">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.rr" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;&nbsp;X&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.rx" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.rrtwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;&nbsp;X&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.rxtwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="left-body">
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.lr" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;&nbsp;X&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.lx" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.lrtwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;&nbsp;X&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="patientInfo.lxtwo" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row" style="margin-bottom: 15px; padding-right: 8px">
          <div style="width: 40px">备注</div>
          <el-input
            :disabled="!isEdit"
            type="textarea"
            placeholder=""
            v-model="patientInfo.beizhuliexi"
            maxlength="200"
            autosize
            show-word-limit
          ></el-input>
        </div>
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
    </el-card>
  </div>
</template>

<script setup name="upSubjectiveRefraction">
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
  rr: '',
  rx: '',
  rrtwo: '',
  rxtwo: '',
  lr: '',
  lx: '',
  lrtwo: '',
  lxtwo: '',
  beizhuliexi: '',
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
    rr: '',
    rx: '',
    rrtwo: '',
    rxtwo: '',
    lr: '',
    lx: '',
    lrtwo: '',
    lxtwo: '',
    beizhuliexi: '',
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
    rr: patientInfo.value.rr,
    rx: patientInfo.value.rx,
    rrtwo: patientInfo.value.rrtwo,
    rxtwo: patientInfo.value.rxtwo,
    lr: patientInfo.value.lr,
    lx: patientInfo.value.lx,
    lrtwo: patientInfo.value.lrtwo,
    lxtwo: patientInfo.value.lxtwo,
    beizhuliexi: patientInfo.value.beizhuliexi,
    docName: patientInfo.value.docName
  }
  const contant = { upSubjectiveRefraction: sq }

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
  width: 100%;
  .left-body {
    width: 50%;
  }
  .right-body {
    width: 50%;
  }
  .row-item {
    display: flex;
    padding-bottom: 10px;
    .item-label {
      height: 30px;
    }
    .item-body {
      display: flex;
      align-items: center;
    }
  }
  .item {
    display: flex;
    align-items: center;
    flex-grow: 1;
  }
}
.item-ipt {
  width: calc(100% - 30px);
}
:deep(.el-input__wrapper) {
  width: 100px !important;
}
</style>
>
