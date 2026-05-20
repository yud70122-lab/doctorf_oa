<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-04-29 08:30:30
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\optometry-room\subjectiveRefraction.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 主观验光 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="row m-b" v-if="isEdit">
        <el-button type="primary" @click="add">添加表单</el-button>
        <el-button type="primary" @click="del">删除表单</el-button>
      </div>
      <div class="body mar-t" v-for="(item, index) in patientInfo.subjectiveRefraction" :key="index + '1'">
        <div class="row m-b">
          <div class="item">
            <div class="label" style="min-width: 60px">处方：</div>
            <div class="item-d">
              <el-select
                clearable
                v-model="item.chufang"
                :disabled="!isEdit"
                filterable
                allow-create
                default-first-option
                :reserve-keyword="false"
                style="min-width: 160px"
              >
                <el-option
                  v-for="(subItem, subIndex) in chufangList"
                  :key="subIndex + 'sub'"
                  :label="subItem.label"
                  :value="subItem.value"
                />
              </el-select>
            </div>
          </div>
        </div>
        <div class="row-a">
          <div class="col" style="width: 30%">VA</div>
          <div class="col" style="width: 10%">BCVA</div>
          <div class="col" style="width: 10%">S</div>
          <div class="col" style="width: 10%">C</div>
          <div class="col" style="width: 10%">AX</div>
          <div class="col" style="width: 10%">PD</div>
          <div class="col" style="width: 10%">PH</div>
          <div class="col end-col" style="width: 10%">ADD</div>
        </div>
        <div class="row-a">
          <div class="col" style="width: 30%">R</div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rbcva" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rs" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rc" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rax" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rpd" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.rph" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col end-col" style="width: 10%">
            <el-input v-model="item.rdd" placeholder="" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="row-a end-row">
          <div class="col" style="width: 30%">L</div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.lbcva" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.ls" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.lc" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.lax" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.lpd" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col" style="width: 10%">
            <el-input v-model="item.lph" placeholder="" clearable :disabled="!isEdit" />
          </div>
          <div class="col end-col" style="width: 10%">
            <el-input v-model="item.ldd" placeholder="" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="row mar-t">
          <div class="row-title">片上检影</div>
        </div>
        <div class="row">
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
        <div class="row m-b">
          <div class="label" style="min-width: 56px">备注：</div>
          <div class="item-d">
            <el-input
              :disabled="!isEdit"
              placeholder="请输入备注"
              v-model="item.yanguangbeizhu"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%"
            ></el-input>
          </div>
        </div>
      </div>
      <div
        style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
        v-if="showDoc"
      >
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn mar-t" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="subjectiveRefraction">
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const { proxy } = getCurrentInstance()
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
const chufangList = ref([
  {
    value: '远用',
    label: '远用'
  },
  {
    value: '近用',
    label: '近用'
  },
  {
    value: '渐进',
    label: '渐进'
  }
])
const patientInfo = ref({
  subjectiveRefraction: [
    {
      chufang: '远用',
      rbcva: '',
      rs: '',
      rc: '',
      rax: '',
      rpd: '',
      rph: '',
      rdd: '',
      lbcva: '',
      ls: '',
      lc: '',
      lax: '',
      lpd: '',
      lph: '',
      ldd: '',
      asdRRa: '',
      sdRX: '',
      sdRRTwo: '',
      sdRXTwo: '',
      sdhLR: '',
      sdLX: '',
      sdhLRTwo: '',
      sdLXTwo: '',
      yanguangbeizhu: ''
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
  if (patientInfo.value.subjectiveRefraction.length >= 3) {
    proxy.$modal.msgError('最多添加三组表单')
    return
  }
  patientInfo.value.subjectiveRefraction.push({
    chufang: '远用',
    rbcva: '',
    rs: '',
    rc: '',
    rax: '',
    rpd: '',
    rph: '',
    rdd: '',
    lbcva: '',
    ls: '',
    lc: '',
    lax: '',
    lpd: '',
    lph: '',
    ldd: '',
    asdRRa: '',
    sdRX: '',
    sdRRTwo: '',
    sdRXTwo: '',
    sdhLR: '',
    sdLX: '',
    sdhLRTwo: '',
    sdLXTwo: '',
    yanguangbeizhu: ''
  })
}

function del(index) {
  if (patientInfo.value.subjectiveRefraction.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.subjectiveRefraction.splice(patientInfo.value.subjectiveRefraction.length - 1, 1)
}

/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    subjectiveRefraction: [
      {
        chufang: '远用',
        rbcva: '',
        rs: '',
        rc: '',
        rax: '',
        rpd: '',
        rph: '',
        rdd: '',
        lbcva: '',
        ls: '',
        lc: '',
        lax: '',
        lpd: '',
        lph: '',
        ldd: '',
        asdRRa: '',
        sdRX: '',
        sdRRTwo: '',
        sdRXTwo: '',
        sdhLR: '',
        sdLX: '',
        sdhLRTwo: '',
        sdLXTwo: '',
        yanguangbeizhu: ''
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
    subjectiveRefraction: patientInfo.value.subjectiveRefraction,
    docName: patientInfo.value.docName
  }
  const contant = { subjectiveRefraction: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.body {
  .row-a {
    display: flex;
    width: 100%;
    height: 40px;
    border-top: 1px solid #e5e5e5;
    .col {
      display: flex;
      justify-content: center;
      align-items: center;
      border-left: 1px solid #e5e5e5;
    }
  }
  .end-row {
    border-bottom: 1px solid #e5e5e5;
  }
  .end-col {
    flex-grow: 1;
    border-left: 1px solid #e5e5e5;
    border-right: 1px solid #e5e5e5;
  }
}
.mar-t {
  margin-top: 15px;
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
  display: flex;
  align-items: center;
}
:deep(.col .el-input__wrapper) {
  width: 60px;
}
:deep(.el-input__wrapper) {
  width: 85px !important;
}
.m-b {
  margin-bottom: 15px;
}
</style>
