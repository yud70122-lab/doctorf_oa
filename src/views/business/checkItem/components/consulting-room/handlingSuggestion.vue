<!-- 处理意见 -->
<template>
  <div class="visual-inspect">
    <div>
      <div class="item-body">
        <div class="item-row">
          <div class="item-table">
            <div class="table-row f-c">
              <div style="width: 40px">诊断</div>
              <el-input
                :disabled="!isEdit"
                placeholder="请输入"
                v-model="patientInfo.zhenduan"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                style="width: 100%"
              ></el-input>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.weishen" :disabled="!isEdit">
                <el-checkbox :label="'1'">注意用眼卫生，多做户外活动</el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <div class="row-al">
                <el-checkbox-group v-model="patientInfo.xunlian" :disabled="!isEdit">
                  <el-checkbox :label="'1'">辐辏训练</el-checkbox>
                  <el-checkbox :label="'2'">调节训练</el-checkbox>
                  <el-checkbox :label="'3'">融合训练</el-checkbox>
                </el-checkbox-group>
              </div>
              <div class="row-al">
                <el-checkbox-group
                  v-model="patientInfo.zonghexuanlian"
                  :disabled="!isEdit"
                  style="display: flex; flex-direction: column"
                >
                  <el-checkbox :label="'1'">
                    弱视训练&nbsp;&nbsp;&nbsp;&nbsp;
                    <el-checkbox-group v-model="patientInfo.zonghexuanlianzuoyou" :disabled="!isEdit">
                      <el-checkbox :label="'1'">遮盖右眼</el-checkbox>
                      <el-checkbox :label="'2'">遮盖左眼</el-checkbox>
                    </el-checkbox-group>
                  </el-checkbox>
                  <el-checkbox :label="'2'">精细训练</el-checkbox>
                  <el-checkbox :label="'3'">视功能综合训练</el-checkbox>
                </el-checkbox-group>
              </div>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.zhuyi" :disabled="!isEdit">
                <el-checkbox :label="'1'">注意戴镜位置</el-checkbox>
                <el-checkbox :label="'2'">注意镜片清洁度</el-checkbox>
                <!-- <el-checkbox :label="'3'">其他&nbsp;</el-checkbox> -->
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <div>人工泪液</div>
              <el-checkbox-group v-model="patientInfo.rengong" :disabled="!isEdit">
                <el-checkbox :label="'丽爱思'">
                  3%丽爱思&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;滴眼液
                  &nbsp;&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.rengongals"
                    style="width: 120px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日点双眼
                </el-checkbox>
                <el-checkbox :label="'爱丽'">
                  0.3%爱丽&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;滴眼液
                  &nbsp;&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.rengongal"
                    style="width: 120px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日点双眼
                </el-checkbox>
                <el-checkbox :label="'爱丽MINI'">
                  0.3%爱丽（MINI）&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;滴眼液 &nbsp;&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.rengongmini"
                    style="width: 120px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日点双眼
                </el-checkbox>
                <el-checkbox :label="'欧沁'">
                  0.3%欧沁&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;滴眼液
                  &nbsp;&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.rengongoq"
                    style="width: 120px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日点双眼
                </el-checkbox>
                <el-checkbox :label="'海露'">
                  0.1%海露&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;滴眼液
                  &nbsp;&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.rengonghl"
                    style="width: 120px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日点双眼
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.listo" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  0.01%硫酸阿托品滴眼液&nbsp;&nbsp;
                  <el-checkbox-group v-model="patientInfo.listoshijian" :disabled="!isEdit">
                    <el-checkbox :label="'1'">睡前</el-checkbox>
                    <el-checkbox :label="'2'">早</el-checkbox>
                    <el-checkbox :label="'3'">晚</el-checkbox>
                  </el-checkbox-group>
                  <el-input
                    placeholder=""
                    v-model="patientInfo.lsatp"
                    style="width: 60px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;
                  <el-radio-group v-model="patientInfo.lsatpYanjing" :disabled="!isEdit">
                    <el-radio label="1">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
                <div class="ch-row">
                  <div class="ch-item">
                    <el-input
                      placeholder=""
                      :autosize="{ minRows: 2, maxRows: 4 }"
                      type="textarea"
                      v-model="patientInfo.zaowanbeizhu"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
                <el-checkbox :label="'2'">
                  0.02%硫酸阿托品滴眼液&nbsp;&nbsp;
                  <el-checkbox-group v-model="patientInfo.listoshijian1" :disabled="!isEdit">
                    <el-checkbox :label="'1'">睡前</el-checkbox>
                    <el-checkbox :label="'2'">早</el-checkbox>
                    <el-checkbox :label="'3'">晚</el-checkbox>
                  </el-checkbox-group>
                  <el-input
                    placeholder=""
                    v-model="patientInfo.lsatp1"
                    style="width: 60px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;
                  <el-radio-group v-model="patientInfo.lsatp1Yanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
                <div class="ch-row">
                  <div class="ch-item">
                    <el-input
                      placeholder=""
                      :autosize="{ minRows: 2, maxRows: 4 }"
                      type="textarea"
                      v-model="patientInfo.zaowanbeizhu1"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
                <el-checkbox :label="'3'">
                  0.05%硫酸阿托品滴眼液&nbsp;&nbsp;
                  <el-checkbox-group v-model="patientInfo.listoshijian2" :disabled="!isEdit">
                    <el-checkbox :label="'1'">睡前</el-checkbox>
                    <el-checkbox :label="'2'">早</el-checkbox>
                    <el-checkbox :label="'3'">晚</el-checkbox>
                  </el-checkbox-group>
                  <el-input
                    placeholder=""
                    v-model="patientInfo.lsatp2"
                    style="width: 60px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;
                  <el-radio-group v-model="patientInfo.lsatp2Yanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
                <div class="ch-row">
                  <div class="ch-item">
                    <el-input
                      placeholder=""
                      :autosize="{ minRows: 2, maxRows: 4 }"
                      type="textarea"
                      v-model="patientInfo.zaowanbeizhu2"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.listt" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  复方托吡卡胺滴眼液 &nbsp;&nbsp;睡前 &nbsp;
                  <el-input
                    placeholder=""
                    v-model="patientInfo.fftc"
                    style="width: 50px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;
                  <el-radio-group v-model="patientInfo.fftcYanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    8
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                  &nbsp;&nbsp;，连续使用&nbsp;
                  <el-input
                    placeholder=""
                    v-model="patientInfo.fftcday"
                    style="width: 50px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;天
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.listther" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  1%硫酸阿托品眼用凝胶 &nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.ningjiao"
                    style="width: 50px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;
                  <el-radio-group v-model="patientInfo.ningjiaoYanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                  &nbsp;&nbsp;，连续使用&nbsp;
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.ningjiaoday"
                    style="width: 50px"
                    class="m-r-10"
                  ></el-input>
                  &nbsp;&nbsp;天
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.listf" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  0.5%可乐必妥滴眼液 &nbsp;&nbsp;
                  <el-input
                    placeholder=""
                    v-model="patientInfo.kele"
                    style="width: 120px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;&nbsp;
                  <el-radio-group v-model="patientInfo.keleYanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.listfive" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  施图伦滴眼液 &nbsp;&nbsp;
                  <el-input
                    placeholder=""
                    v-model="patientInfo.stl"
                    style="width: 120px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;&nbsp;
                  <el-radio-group v-model="patientInfo.stlYanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.lists" :disabled="!isEdit">
                <el-checkbox :label="'1'">
                  维生素B12 滴眼液 &nbsp;&nbsp;
                  <el-input
                    placeholder=""
                    v-model="patientInfo.wss"
                    style="width: 120px"
                    class="m-r-10"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;次/日 点&nbsp;&nbsp;
                  <el-radio-group v-model="patientInfo.wssYanjing" :disabled="!isEdit">
                    <el-radio label="3">双眼</el-radio>
                    <el-radio label="6">右眼</el-radio>
                    <el-radio label="9">左眼</el-radio>
                  </el-radio-group>
                </el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
        <div class="item-row">
          <div class="item-table">
            <div class="table-row">
              <el-checkbox-group v-model="patientInfo.qitacheckbox" :disabled="!isEdit">
                <el-checkbox :label="'3'">其他&nbsp;</el-checkbox>
              </el-checkbox-group>
              <el-input
                :disabled="!isEdit"
                placeholder="请输入"
                v-model="patientInfo.zhuyiqita"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                style="width: 100%"
              ></el-input>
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
    <el-row class="card-btn m-t-20" v-if="showBtn">
      <el-button @click="resetQuery">重置</el-button>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </el-row>
  </div>
</template>

<script setup name="handlingSuggestion">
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
  weishen: [],
  xunlian: [],
  zonghexuanlian: [],
  zhuyi: [],
  rengong: [],
  rengongals: '',
  rengongal: '',
  rengongmini: '',
  rengongoq: '',
  rengonghl: '',
  listo: [],
  lsatp: '',
  lsatp1: '',
  lsatp2: '',
  listt: [],
  fftc: '',
  fftcday: '',
  listther: [],
  ningjiao: '',
  ningjiaoday: '',
  listf: [],
  kele: '',
  listfive: [],
  stl: '',
  lists: [],
  wss: '',
  lsatpYanjing: '',
  lsatp1Yanjing: '',
  lsatp2Yanjing: '',
  fftcYanjing: '',
  ningjiaoYanjing: '',
  keleYanjing: '',
  stlYanjing: '',
  wssYanjing: '',
  zonghexuanlianzuoyou: [],
  zhuyiqita: '',
  listoshijian: [],
  listoshijian1: [],
  listoshijian2: [],
  zaowanbeizhu: '',
  zaowanbeizhu1: '',
  zaowanbeizhu2: '',
  qitacheckbox: [],
  zhenduan: '',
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
    weishen: [],
    xunlian: [],
    zonghexuanlian: [],
    zhuyi: [],
    rengong: [],
    rengongals: '',
    rengongal: '',
    rengongmini: '',
    rengongoq: '',
    rengonghl: '',
    listo: [],
    lsatp: '',
    lsatp1: '',
    lsatp2: '',
    listt: [],
    fftc: '',
    fftcday: '',
    listther: [],
    ningjiao: '',
    ningjiaoday: '',
    listf: [],
    kele: '',
    listfive: [],
    stl: '',
    lists: [],
    wss: '',
    lsatpYanjing: '',
    lsatp1Yanjing: '',
    lsatp2Yanjing: '',
    fftcYanjing: '',
    ningjiaoYanjing: '',
    keleYanjing: '',
    stlYanjing: '',
    wssYanjing: '',
    zonghexuanlianzuoyou: [],
    zhuyiqita: '',
    listoshijian: [],
    listoshijian1: [],
    listoshijian2: [],
    zaowanbeizhu: '',
    zaowanbeizhu1: '',
    zaowanbeizhu2: '',
    qitacheckbox: [],
    zhenduan: '',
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
    weishen: patientInfo.value.weishen,
    xunlian: patientInfo.value.xunlian,
    zonghexuanlian: patientInfo.value.zonghexuanlian,
    zhuyi: patientInfo.value.zhuyi,
    rengong: patientInfo.value.rengong,
    rengongals: patientInfo.value.rengongals,
    rengongal: patientInfo.value.rengongal,
    rengongmini: patientInfo.value.rengongmini,
    rengongoq: patientInfo.value.rengongoq,
    rengonghl: patientInfo.value.rengonghl,
    listo: patientInfo.value.listo,
    lsatp: patientInfo.value.lsatp,
    lsatp1: patientInfo.value.lsatp1,
    lsatp2: patientInfo.value.lsatp2,
    listt: patientInfo.value.listt,
    fftc: patientInfo.value.fftc,
    fftcday: patientInfo.value.fftcday,
    listther: patientInfo.value.listther,
    ningjiao: patientInfo.value.ningjiao,
    ningjiaoday: patientInfo.value.ningjiaoday,
    listf: patientInfo.value.listf,
    kele: patientInfo.value.kele,
    listfive: patientInfo.value.listfive,
    stl: patientInfo.value.stl,
    lists: patientInfo.value.lists,
    wss: patientInfo.value.wss,
    lsatpYanjing: patientInfo.value.lsatpYanjing,
    lsatp1Yanjing: patientInfo.value.lsatp1Yanjing,
    lsatp2Yanjing: patientInfo.value.lsatp2Yanjing,
    fftcYanjing: patientInfo.value.fftcYanjing,
    ningjiaoYanjing: patientInfo.value.ningjiaoYanjing,
    keleYanjing: patientInfo.value.keleYanjing,
    stlYanjing: patientInfo.value.stlYanjing,
    wssYanjing: patientInfo.value.wssYanjing,
    zonghexuanlianzuoyou: patientInfo.value.zonghexuanlianzuoyou,
    zhuyiqita: patientInfo.value.zhuyiqita,
    listoshijian: patientInfo.value.listoshijian,
    listoshijian1: patientInfo.value.listoshijian1,
    listoshijian2: patientInfo.value.listoshijian2,
    zaowanbeizhu: patientInfo.value.zaowanbeizhu,
    zaowanbeizhu1: patientInfo.value.zaowanbeizhu1,
    zaowanbeizhu2: patientInfo.value.zaowanbeizhu2,
    qitacheckbox: patientInfo.value.qitacheckbox,
    zhenduan: patientInfo.value.zhenduan,
    docName: patientInfo.value.docName
  }
  const contant = { handlingSuggestion: sq }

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
  padding: 2px;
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
:deep(.el-checkbox__label) {
  display: flex;
  align-items: center;
}
:deep(.el-checkbox) {
  margin-top: 4px;
  margin-bottom: 4px;
  margin-right: 8px;
}
:deep(.el-radio) {
  margin-right: 10px;
}
.m-t-20 {
  margin-top: 20px;
}
:deep(.el-checkbox__label) {
  padding-left: 6px;
}
.ch-row {
  display: flex;
  align-items: center;
}
.ch-label {
  width: 30px;
}
.ch-item {
  width: calc(100% - 30px);
  padding-left: 20px;
}
.f-c {
  display: flex;
  align-items: center;
}
</style>
