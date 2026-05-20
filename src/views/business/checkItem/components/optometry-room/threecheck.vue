<!--
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2023-07-07 21:37:13
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-11 21:04:08
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\optometry-room\threecheck.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 三项视功能检查 -->
<template>
  <div class="sight-test-room">
    <div class="body" v-for="(item, index) in patientInfo.sanxiangList" :key="'sanxiang' + index">
      <div class="header m-t-10 m-l-10 m-b-10">
        <div class="row" style="width: 60px" v-if="isEdit">
          <el-icon :size="20" @click="add" style="margin-right: 20px; cursor: pointer"><Plus /></el-icon>
          <el-icon :size="20" @click="del(index)" style="cursor: pointer"><Minus /></el-icon>
        </div>
        <div style="margin-left: 20px">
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
      <div style="margin-left: 90px; margin-bottom: 15px" v-if="item.luokuang && item.luokuang.includes('3')">
        <el-input
          :disabled="!isEdit"
          placeholder=""
          v-model="item.luokuangqita"
          type="textarea"
          maxlength="200"
          autosize
          show-word-limit
          style="width: 100%"
        ></el-input>
      </div>
      <div class="table">
        <div class="row">
          <div class="column c-w-25 column-item">
            <div class="item">
              <div class="text-center">Flipper：</div>
            </div>
          </div>
          <div class="column c-w-25 column-item">
            <div class="row-item">
              <div class="item">
                <div style="width: 30px">OD</div>
                <div class="item-body" style="width: calc(100% - 30px)">
                  <el-select
                    v-model="item.flipperOd"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-25 column-item">
            <div class="row-item">
              <div class="item">
                <div style="width: 30px">OS</div>
                <div class="item-body" style="width: calc(100% - 30px)">
                  <el-select
                    v-model="item.flipperOs"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-25 column-item">
            <div class="row-item">
              <div class="item">
                <div style="width: 30px">OU</div>
                <div class="item-body" style="width: calc(100% - 30px)">
                  <el-select
                    v-model="item.flipperOu"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-25 column-item">
            <div class="text-center">Worth's 4 dot：</div>
          </div>
          <div class="column c-w-37 column-item">
            <div class="row-item">
              <div class="item">
                <div style="width: 30px"></div>
                <div class="item-body" style="width: calc(100% - 90px)">
                  <el-select
                    v-model="item.worthDoct1"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
                <div style="width: 60px">个灯/红绿</div>
              </div>
            </div>
          </div>
          <div class="column c-w-37 column-item">
            <div class="row-item">
              <div class="item">
                <div style="width: 30px"></div>
                <div class="item-body" style="width: calc(100% - 90px)">
                  <el-select
                    v-model="item.worthDoct2"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
                <div style="min-width: 60px">个灯/偏振</div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-25 column-item">
            <div class="text-center">红绿阅读单位：</div>
          </div>
          <div class="column c-w-37 column-item">
            <div class="row-item flex-center">
              <div class="item">
                <div style="min-width: 30px">远</div>
                <div class="item-body" style="width: calc(100% - 30px)">
                  <el-select
                    v-model="item.far"
                    class="m-2"
                    placeholder="Select"
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-37 column-item">
            <div class="row-item flex-center">
              <div class="item">
                <div style="min-width: 30px">近</div>
                <div class="item-body" style="width: calc(100% - 30px)">
                  <el-select
                    v-model="item.near"
                    class="m-2"
                    placeholder="Select"
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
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
    <el-row class="card-btn" v-if="showBtn">
      <el-button @click="resetQuery">重置</el-button>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </el-row>
  </div>
</template>

<script setup name="threecheck">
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
  isEdit: {
    type: Boolean,
    default: true
  },
  showBtn: {
    type: Boolean,
    default: true
  },
  showDoc: {
    type: Boolean,
    default: false
  }
})

const options1 = ref([
  { label: '+', value: 'positive' },
  { label: '-', value: 'negative' },
  { label: '±', value: 'positiveOrNegative' }
])
const options2 = ref([
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '4', value: '4' },
  { label: '5', value: '5' }
])
const options3 = ref([
  { label: '右眼抑制', value: 'righteyeInhibition' },
  { label: '左眼抑制', value: 'lefteyeInhibition' },
  { label: '正常', value: 'normal' }
])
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
  sanxiangList: [
    {
      luokuang: [],
      luokuangqita: '',
      flipperOd: '',
      flipperOs: '',
      flipperOu: '',
      worthDoct1: '',
      worthDoct2: '',
      far: '',
      near: ''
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
  if (patientInfo.value.sanxiangList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.sanxiangList.splice(index, 1)
}
function add() {
  let len = patientInfo.value.sanxiangList.length
  if (len >= 3) {
    proxy.$modal.msgError('最多可填加三组')
    return
  }
  patientInfo.value.sanxiangList.push({
    luokuang: [],
    luokuangqita: '',
    flipperOd: '',
    flipperOs: '',
    flipperOu: '',
    worthDoct1: '',
    worthDoct2: '',
    far: '',
    near: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    sanxiangList: [
      {
        luokuang: [],
        luokuangqita: '',
        flipperOd: '',
        flipperOs: '',
        flipperOu: '',
        worthDoct1: '',
        worthDoct2: '',
        far: '',
        near: ''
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
    sanxiangList: patientInfo.value.sanxiangList,
    docName: patientInfo.value.docName
  }
  const contant = { threecheck: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>
<style lang="scss" scoped>
.sight-test-room {
  .table {
    .row {
      width: 100%;
      display: flex;
      .column {
        border: 1px solid #e5e5e5;
      }
    }
  }
  .signtest-title {
    text-align: center;
    height: 50px;
    line-height: 50px;
    border: 1px solid #e5e5e5;
    font-weight: 800;
    margin: 0px;
  }
  .label-left {
    margin-left: 5px;
  }
  .analyse {
    .label-left {
      margin: 0 5px 0 10px;
    }
  }
  .column-item {
    height: 50px;
    text-align: left;
    line-height: 40px;
    padding: 5px 10px;
  }
  .column-item-2 {
    height: 100px;
    text-align: left;
    line-height: 90px;
    padding: 5px 0 5px 20px;
  }
  .column-item-3 {
    height: 150px;
    text-align: left;
    line-height: 140px;
    padding: 5px 0 5px 20px;
  }
  .column-item-new-3 {
    height: 150px;
    text-align: left;
    line-height: 140px;
    .row-item .item {
      width: 100%;
      margin-right: 5px;
    }
  }
  .column-item-new-2 {
    height: 100px;
    text-align: left;
    line-height: 90px;
    .row-item .item {
      width: 100%;
      margin-right: 5px;
    }
  }
  .column-item-new {
    height: 100px;
    text-align: left;
    line-height: 90px;
    padding: 5px 0px;
  }
  .column-item-3-new {
    height: 150px;
    text-align: left;
    line-height: 140px;
  }
  .column-child {
    height: 50px;
    text-align: left;
    line-height: 40px;
    padding: 5px 0 5px 20px;
  }
  .summarize-title {
    height: 300px;
    line-height: 300px;
    padding-left: 20px;
  }
  .summarize {
    div {
      padding: 5px 0 5px 20px;
    }
  }
  .undeline-ui {
    border-bottom: 1px solid #e5e5e5;
  }
  .c-w-7 {
    width: 7%;
  }
  .c-w-10 {
    width: 10%;
  }
  .c-w-20 {
    width: 20%;
  }
  .c-w-15 {
    width: 15%;
  }
  .c-w-25 {
    width: 25%;
  }
  .c-w-23 {
    width: 23%;
  }
  .c-w-30 {
    width: 30%;
  }
  .c-w-35 {
    width: 35%;
  }
  .c-w-37 {
    width: 37%;
  }
  .c-w-40 {
    width: 40%;
  }
  .c-w-70 {
    width: 70%;
  }
  .c-w-100 {
    width: 100%;
  }
  .b-t {
    border-top: 1px solid #e5e5e5;
  }
  .b-b {
    border-bottom: 1px solid #e5e5e5;
  }
  .b-l {
    border-left: 1px solid #e5e5e5;
  }
  .b-r {
    border-right: 1px solid #e5e5e5;
  }
  .text-center {
    text-align: left;
    padding-left: 38px;
  }
  .flex-center {
    justify-content: center;
  }
  .row-item {
    width: 100%;
    display: flex;
    align-items: center;
    .item {
      display: flex;
      align-items: center;
      width: 100%;
      .label {
        margin-right: 5px;
      }
      .item-body {
      }
    }
    .item-3 {
      width: 33%;
    }
    .item-input {
      width: 120px;
    }
  }
  .card-btn {
    margin-top: 20px;
  }
}

.header {
  display: flex;
  align-items: center;
}
.m-t-10 {
  margin-top: 10px;
}
.m-b-10 {
  margin-bottom: 10px;
}
.m-l-10 {
  margin-left: 10px;
}
</style>
