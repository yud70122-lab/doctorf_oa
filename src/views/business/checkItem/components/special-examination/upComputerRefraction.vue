<!-- 角膜接触镜片上主观验光 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div
        class="body"
        style="margin-bottom: 15px"
        v-for="(item, index) in patientInfo.upComputerRefractionList"
        :key="index + 'aaa'"
      >
        <div class="body-m">
          <div class="row m-b">
            <el-button v-if="isEdit" type="primary" @click="add">添加表单</el-button>
            <el-button v-if="isEdit" type="" @click="del(index)">删除表单</el-button>
            <el-input
              v-if="isEdit || (!isEdit && item.yanguanginput !== '')"
              v-model="item.yanguanginput"
              placeholder=""
              style="width: 300px; margin-left: 10px"
              :disabled="!isEdit"
            ></el-input>
          </div>
          <div class="row">
            <div class="row-item">
              <div class="item">
                <div class="label" style="width: 50px">R：VA&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="item.rva" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;X&nbsp;&nbsp;&nbsp;S</div>
                <div class="item-ipt">
                  <el-input v-model="item.rxs" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label" style="width: 50px">&nbsp;&nbsp;&nbsp;近VA</div>
                <div class="item-ipt">
                  <el-input v-model="item.rjinva" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="row-item">
              <div class="item">
                <div class="label" style="width: 50px">L：VA&nbsp;</div>
                <div class="item-ipt">
                  <el-input v-model="item.lva" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">&nbsp;X&nbsp;&nbsp;&nbsp;&nbsp;S</div>
                <div class="item-ipt">
                  <el-input v-model="item.lxs" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label" style="width: 50px">&nbsp;&nbsp;&nbsp;近VA</div>
                <div class="item-ipt">
                  <el-input v-model="item.ljinva" placeholder="" class="" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>

          <div class="row m-b">
            <div class="row-title">片上检影</div>
          </div>
          <div class="row">
            <div class="right-body">
              <div class="row-item">
                <div class="item">
                  <div class="label">R：</div>
                  <div class="item-text">
                    <el-input
                      v-model="item.glassesJyR"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                    &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
                    <el-input
                      v-model="item.glassesJyX"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
              </div>
              <div class="row-item">
                <div class="item">
                  <div class="label">R：</div>
                  <div class="item-text">
                    <el-input
                      v-model="item.glassesJyRTwo"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                    &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
                    <el-input
                      v-model="item.glassesJyXTwo"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
              </div>
            </div>
            <div class="left-body">
              <div class="row-item">
                <div class="item">
                  <div class="label">L：</div>
                  <div class="item-text">
                    <el-input
                      v-model="item.glassesJyL"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                    &nbsp;&nbsp;X&nbsp;&nbsp;
                    <el-input
                      v-model="item.glassesJyXL"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
              </div>
              <div class="row-item">
                <div class="item">
                  <div class="label">L：</div>
                  <div class="item-text">
                    <el-input
                      v-model="item.glassesJyLTwo"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                    &nbsp;&nbsp;X&nbsp;&nbsp;
                    <el-input
                      v-model="item.glassesJyXLTwo"
                      placeholder=""
                      class=""
                      style="width: calc(50% - 30px)"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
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
      <el-row class="card-btn m-t" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="upComputerRefraction">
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
  upComputerRefractionList: [
    {
      rva: '',
      rxs: '',
      rjinva: '',
      lva: '',
      lxs: '',
      ljinva: '',
      glassesSlRX: '',
      glassesSlLX: '',
      glassesJyR: '',
      glassesJyX: '',
      glassesJyRTwo: '',
      glassesJyXTwo: '',
      glassesJyL: '',
      glassesJyXL: '',
      glassesJyLTwo: '',
      glassesJyXLTwo: '',
      yanguanginput: ''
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
function add() {
  if (patientInfo.value.upComputerRefractionList.length >= 3) {
    proxy.$modal.msgError('最多可添加三组')
    return
  }
  patientInfo.value.upComputerRefractionList.push({ rva: '', rxs: '', rjinva: '', lva: '', lxs: '', ljinva: '' })
}

function del(index) {
  if (patientInfo.value.upComputerRefractionList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.upComputerRefractionList.splice(index, 1)
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    upComputerRefractionList: [
      {
        rva: '',
        rxs: '',
        rjinva: '',
        lva: '',
        lxs: '',
        ljinva: '',
        glassesSlRX: '',
        glassesSlLX: '',
        glassesJyR: '',
        glassesJyX: '',
        glassesJyRTwo: '',
        glassesJyXTwo: '',
        glassesJyL: '',
        glassesJyXL: '',
        glassesJyLTwo: '',
        glassesJyXLTwo: '',
        yanguanginput: ''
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
    upComputerRefractionList: patientInfo.value.upComputerRefractionList,
    docName: patientInfo.value.docName
  }
  const contant = { upComputerRefraction: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.m-t {
  margin-top: 20px;
}
.body {
  display: flex;
  align-items: center;
}
.body-m {
  width: 100%;
}
.btn-body {
  margin-left: 15px;
  display: flex;
  height: 30px;
}
.row {
  display: flex;
  align-items: center;
  width: 100%;
  .left-body {
    width: 50%;
  }
  .right-body {
    width: 50%;
    margin-right: 20px;
  }
  .row-item {
    width: 100%;
    padding-bottom: 10px;
    display: flex;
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
.label {
  width: 45px;
}
:deep(.el-input__wrapper) {
  width: 70px !important;
}
.item-ipt {
  width: calc(100% - 30px);
}
.item-text {
  width: 100%;
}
.m-b {
  margin-bottom: 10px;
}
</style>
