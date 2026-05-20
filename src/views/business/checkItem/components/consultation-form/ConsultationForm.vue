<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-13 10:00:46
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\optometry-room\glasses.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 问诊单 -->
<template>
  <div>
    <div style="margin-bottom: 10px">
      <el-radio-group v-model="patientInfo.showForm">
        <el-radio label="1">隐藏表单</el-radio>
        <el-radio label="2">显示表单</el-radio>
      </el-radio-group>
    </div>
    <template v-if="patientInfo.showForm === '2'">
      <div class="row">
        <div class="title">主诉：</div>
        <div class="item fl-gr">
          <div class="item-input width-100">
            <el-input v-model="patientInfo.zhusu" placeholder="" class="width-100" clearable :disabled="!isEdit" />
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="title">戴镜史：</div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="label">框架眼镜</div>
          <div class="item-input">
            <el-input v-model="patientInfo.daijingkuangjia" placeholder="" class="w-80" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">SCL</div>
          <div class="item-input">
            <el-input v-model="patientInfo.scl" placeholder="" class="w-80" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">框架和隐形交替使用</div>
          <div class="item-input">
            <el-input v-model="patientInfo.jiaoti" placeholder="" class="w-80" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">RGP</div>
          <div class="item-input">
            <el-input v-model="patientInfo.rgp" placeholder="" class="w-80" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">OK镜</div>
          <div class="item-input">
            <el-input v-model="patientInfo.okjing" placeholder="" class="w-80" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">其他</div>
          <div class="item-input">
            <el-input
              v-model="patientInfo.daijingqita"
              placeholder=""
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="min-width: 400px; width: 100%"
              clearable
              :disabled="!isEdit"
            />
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="title w-150">眼手术及外伤史：</div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="label">重睑手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.chongjian" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">倒睫手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.daojie" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">斜视手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.xieshi" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">白内障手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.baineizhang" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">白内障手术（IOL植入）</div>
          <div class="item-input">
            <el-input v-model="patientInfo.baineizhangiol" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">青光眼手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.qingguangyan" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">近视眼手术</div>
          <div class="item-input">
            <el-input v-model="patientInfo.jinhisyan" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">其他</div>
          <div class="item-input">
            <el-input
              v-model="patientInfo.yanshoushuqita"
              placeholder=""
              maxlength="200"
              autosize
              show-word-limit
              type="textarea"
              style="min-width: 400px"
              clearable
              :disabled="!isEdit"
            />
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="title">其他眼病史：</div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="label">过敏性结膜炎</div>
          <div class="item-input">
            <el-input v-model="patientInfo.guomin" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">急性结膜炎</div>
          <div class="item-input">
            <el-input v-model="patientInfo.jixing" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">麦粒肿</div>
          <div class="item-input">
            <el-input v-model="patientInfo.mailizhong" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">倒睫</div>
          <div class="item-input">
            <el-input v-model="patientInfo.daojieqita" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">角膜炎</div>
          <div class="item-input">
            <el-input v-model="patientInfo.jiaomoyan" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">
            圆锥角膜
            <el-radio-group v-model="patientInfo.yuanzhuijiaomoradio" :disabled="!isEdit">
              <el-radio label="1">已治愈</el-radio>
              <el-radio label="2">反复发作</el-radio>
            </el-radio-group>
          </div>
          <div class="item-input">
            <el-input v-model="patientInfo.yuanzhuijiaomo" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">其他</div>
          <div class="item-input">
            <el-input
              v-model="patientInfo.yuanzhuijiaomoqita"
              placeholder=""
              maxlength="200"
              autosize
              show-word-limit
              type="textarea"
              style="min-width: 400px"
              clearable
              :disabled="!isEdit"
            />
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="title">过敏史：</div>
          <div class="label">
            <el-checkbox-group v-model="patientInfo.guominshi" :disabled="!isEdit">
              <el-checkbox :label="'食物'">食物</el-checkbox>
              <el-checkbox :label="'药物'">药物</el-checkbox>
              <el-checkbox :label="'宠物毛发'">宠物毛发</el-checkbox>
              <el-checkbox :label="'植物（柳絮/花粉）'">植物（柳絮/花粉）</el-checkbox>
              <el-checkbox :label="'其它'">其它</el-checkbox>
            </el-checkbox-group>
          </div>
          <!-- <div class="item-input">
          <el-input v-model="patientInfo.guominipt" placeholder="" style="width: 210px" clearable :disabled="!isEdit" />
        </div> -->
        </div>
        <el-input
          v-if="patientInfo.guominshi && patientInfo.guominshi.includes('其它')"
          :disabled="!isEdit"
          placeholder="请输入备注"
          v-model="patientInfo.guominipt"
          type="textarea"
          maxlength="200"
          autosize
          show-word-limit
          style="width: 100%"
        ></el-input>
      </div>
      <div class="row m-t-10">
        <div class="title">家族史：</div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="item-input l-d">
            父：
            <el-checkbox-group v-model="patientInfo.jiazushifu" style="display: flex" :disabled="!isEdit">
              <el-checkbox :label="'近视'" style="margin-right: 10px">近视</el-checkbox>
              <el-checkbox :label="'远视'" style="margin-right: 10px">远视</el-checkbox>
            </el-checkbox-group>
            <el-input v-model="patientInfo.fujiazu" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">DS/散光</span>
            <el-input v-model="patientInfo.ds" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">DC，近视术后</span>
            <el-input v-model="patientInfo.dc" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">年，圆锥角膜</span>
            <el-input v-model="patientInfo.jiaomo" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">年；</span>
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="item-input l-d">
            母：
            <el-checkbox-group v-model="patientInfo.jiazushimu" style="display: flex" :disabled="!isEdit">
              <el-checkbox :label="'近视'" style="margin-right: 10px">近视</el-checkbox>
              <el-checkbox :label="'远视'" style="margin-right: 10px">远视</el-checkbox>
            </el-checkbox-group>
            <el-input v-model="patientInfo.fujiazum" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">DS/散光</span>
            <el-input v-model="patientInfo.dsm" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">DC，近视术后</span>
            <el-input v-model="patientInfo.dcm" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">年，圆锥角膜</span>
            <el-input v-model="patientInfo.jiaomom" placeholder="" class="w-100" clearable :disabled="!isEdit" />
            <span class="">年；</span>
          </div>
        </div>
      </div>
      <div class="row m-t-10">
        <div class="title">全身病史：</div>
      </div>
      <div class="row m-t-10">
        <div class="item">
          <div class="label">过敏性鼻炎</div>
          <div class="item-input">
            <el-input
              v-model="patientInfo.guominxingbiyan"
              placeholder=""
              class="w-120"
              clearable
              :disabled="!isEdit"
            />
          </div>
        </div>
        <div class="item">
          <div class="label">腺样体肥大</div>
          <div class="item-input">
            <el-input v-model="patientInfo.xianyangfeida" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">支气管哮喘</div>
          <div class="item-input">
            <el-input v-model="patientInfo.zhiqiguan" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">心脏病</div>
          <div class="item-input">
            <el-input v-model="patientInfo.xiznagbing" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">高血压</div>
          <div class="item-input">
            <el-input v-model="patientInfo.gaoxueya" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">糖尿病</div>
          <div class="item-input">
            <el-input v-model="patientInfo.tangniaobing" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">甲亢</div>
          <div class="item-input">
            <el-input v-model="patientInfo.jiakang" placeholder="" class="w-120" clearable :disabled="!isEdit" />
          </div>
        </div>
        <div class="item">
          <div class="label">其他</div>
          <div class="item-input">
            <el-input
              v-model="patientInfo.quanshenqita"
              placeholder=""
              maxlength="200"
              autosize
              show-word-limit
              type="textarea"
              style="min-width: 400px"
              clearable
              :disabled="!isEdit"
            />
          </div>
        </div>
      </div>
    </template>
    <div class="up-body">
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
      </el-form>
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

<script setup name="ConsultationForm">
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
    default: false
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
  zhusu: '',
  daijingkuangjia: '',
  scl: '',
  jiaoti: '',
  rgp: '',
  okjing: '',
  daijingqita: '',
  chongjian: '',
  daojie: '',
  xieshi: '',
  baineizhang: '',
  baineizhangiol: '',
  qingguangyan: '',
  jinhisyan: '',
  yanshoushuqita: '',
  guomin: '',
  jixing: '',
  mailizhong: '',
  daojieqita: '',
  jiaomoyan: '',
  yuanzhuijiaomoradio: '',
  yuanzhuijiaomo: '',
  yuanzhuijiaomoqita: '',
  guominshi: [],
  guominipt: '',
  jiazushifu: [],
  fujiazu: '',
  ds: '',
  dc: '',
  jiaomo: '',
  jiazushimu: [],
  fujiazum: '',
  dsm: '',
  dcm: '',
  jiaomom: '',
  guominxingbiyan: '',
  xianyangfeida: '',
  zhiqiguan: '',
  xiznagbing: '',
  gaoxueya: '',
  tangniaobing: '',
  jiakang: '',
  quanshenqita: '',
  showForm: '1',
  fileList: [],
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
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    zhusu: '',
    daijingkuangjia: '',
    scl: '',
    jiaoti: '',
    rgp: '',
    okjing: '',
    daijingqita: '',
    chongjian: '',
    daojie: '',
    xieshi: '',
    baineizhang: '',
    baineizhangiol: '',
    qingguangyan: '',
    jinhisyan: '',
    yanshoushuqita: '',
    guomin: '',
    jixing: '',
    mailizhong: '',
    daojieqita: '',
    jiaomoyan: '',
    yuanzhuijiaomoradio: '',
    yuanzhuijiaomo: '',
    yuanzhuijiaomoqita: '',
    guominshi: [],
    guominipt: '',
    jiazushifu: [],
    fujiazu: '',
    ds: '',
    dc: '',
    jiaomo: '',
    jiazushimu: [],
    fujiazum: '',
    dsm: '',
    dcm: '',
    jiaomom: '',
    guominxingbiyan: '',
    xianyangfeida: '',
    zhiqiguan: '',
    xiznagbing: '',
    gaoxueya: '',
    tangniaobing: '',
    jiakang: '',
    quanshenqita: '',
    showForm: '1',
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
  let sq = {
    zhusu: patientInfo.value.zhusu,
    daijingkuangjia: patientInfo.value.daijingkuangjia,
    scl: patientInfo.value.scl,
    jiaoti: patientInfo.value.jiaoti,
    rgp: patientInfo.value.rgp,
    okjing: patientInfo.value.okjing,
    daijingqita: patientInfo.value.daijingqita,
    chongjian: patientInfo.value.chongjian,
    daojie: patientInfo.value.daojie,
    xieshi: patientInfo.value.xieshi,
    baineizhang: patientInfo.value.baineizhang,
    baineizhangiol: patientInfo.value.baineizhangiol,
    qingguangyan: patientInfo.value.qingguangyan,
    jinhisyan: patientInfo.value.jinhisyan,
    yanshoushuqita: patientInfo.value.yanshoushuqita,
    guomin: patientInfo.value.guomin,
    jixing: patientInfo.value.jixing,
    mailizhong: patientInfo.value.mailizhong,
    daojieqita: patientInfo.value.daojieqita,
    jiaomoyan: patientInfo.value.jiaomoyan,
    yuanzhuijiaomoradio: patientInfo.value.yuanzhuijiaomoradio,
    yuanzhuijiaomo: patientInfo.value.yuanzhuijiaomo,
    yuanzhuijiaomoqita: patientInfo.value.yuanzhuijiaomoqita,
    guominshi: patientInfo.value.guominshi,
    guominipt: patientInfo.value.guominipt,
    jiazushifu: patientInfo.value.jiazushifu,
    fujiazu: patientInfo.value.fujiazu,
    ds: patientInfo.value.ds,
    dc: patientInfo.value.dc,
    jiaomo: patientInfo.value.jiaomo,
    jiazushimu: patientInfo.value.jiazushimu,
    fujiazum: patientInfo.value.fujiazum,
    dsm: patientInfo.value.dsm,
    dcm: patientInfo.value.dcm,
    jiaomom: patientInfo.value.jiaomom,
    guominxingbiyan: patientInfo.value.guominxingbiyan,
    xianyangfeida: patientInfo.value.xianyangfeida,
    zhiqiguan: patientInfo.value.zhiqiguan,
    xiznagbing: patientInfo.value.xiznagbing,
    gaoxueya: patientInfo.value.gaoxueya,
    tangniaobing: patientInfo.value.tangniaobing,
    jiakang: patientInfo.value.jiakang,
    quanshenqita: patientInfo.value.quanshenqita,
    showForm: patientInfo.value.showForm,
    fileList: patientInfo.value.fileList,
    docName: patientInfo.value.docName
  }
  const contant = { consultationForm: sq }

  return contant
}
defineExpose({
  getDataFun
})
</script>
<style lang="scss" scoped>
.l-d {
  display: flex;
  align-items: center;
}
.row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.row-c {
  justify-content: center;
}
.item {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 5px;
  margin-right: 10px;
}
.title {
  font-size: 15px;
  font-weight: 600;
  min-width: 50px;
}
.label {
  font-size: 15px;
  font-weight: 500;
  min-width: 50px;
  margin-right: 5px;
}
.w-50 {
  width: 50px;
}
.w-60 {
  width: 60px;
}
.w-80 {
  width: 80px;
}
.w-100 {
  width: 100px;
}
.w-120 {
  width: 120px;
}
.w-130 {
  width: 130px;
}
.w-140 {
  width: 140px;
}
.w-150 {
  width: 150px;
}
.w-160 {
  width: 160px;
}
.w-180 {
  width: 180px;
}
.w-200 {
  width: 200px;
}
.w-300 {
  width: 300px;
}
.w-full {
  width: 100%;
}
.m-r-10 {
  margin-left: 10px;
}
.m-l-20 {
  margin-left: 20px;
}
.m-t-10 {
  margin-top: 10px;
}
.m-t-20 {
  margin-top: 20px;
}
.b-l {
  border-left: 1px solid #e5e5e5;
}
.b-r {
  border-right: 1px solid #e5e5e5;
}
.b-t {
  border-top: 1px solid #e5e5e5;
}
.b-b {
  border-bottom: 1px solid #e5e5e5;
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
:deep(.el-checkbox-group) {
  // display: flex;
  // flex-direction: column;
}
:deep(.el-checkbox__label) {
  display: flex;
  align-items: center;
}
:deep(.el-checkbox) {
  margin-top: 4px;
  margin-bottom: 4px;
}
.width-100 {
  width: 100%;
}
.fl-gr {
  flex-grow: 1;
}
</style>
