<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-11-28 09:10:20
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\optometry-room\glasses.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 取镜 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body">
        <div class="row">
          <div class="row-title">视力</div>
        </div>
        <div class="row">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-text">
                  <el-input v-model="patientInfo.glassesSlRX" placeholder="" class="" :disabled="!isEdit"></el-input>
                  <div class="i-text">x框</div>
                </div>
              </div>
            </div>
          </div>
          <div class="left-body">
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div class="item-text">
                  <el-input v-model="patientInfo.glassesSlLX" placeholder="" class="" :disabled="!isEdit"></el-input>
                  <div class="i-text">x框</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="row-title">片上检影</div>
        </div>
        <div class="row">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div class="item-text">
                  <el-input
                    v-model="patientInfo.glassesJyR"
                    placeholder=""
                    class=""
                    style="width: 40%"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;X&nbsp;&nbsp;
                  <el-input
                    v-model="patientInfo.glassesJyX"
                    placeholder=""
                    class=""
                    style="width: 40%"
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
                    v-model="patientInfo.glassesJyRTwo"
                    placeholder=""
                    class=""
                    style="width: 40%"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;X&nbsp;&nbsp;
                  <el-input
                    v-model="patientInfo.glassesJyXTwo"
                    placeholder=""
                    class=""
                    style="width: 40%"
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
                    v-model="patientInfo.glassesJyL"
                    placeholder=""
                    class=""
                    style="width: 40%"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;X&nbsp;&nbsp;
                  <el-input
                    v-model="patientInfo.glassesJyXL"
                    placeholder=""
                    class=""
                    style="width: 40%"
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
                    v-model="patientInfo.glassesJyLTwo"
                    placeholder=""
                    class=""
                    style="width: 40%"
                    :disabled="!isEdit"
                  ></el-input>
                  &nbsp;&nbsp;X&nbsp;&nbsp;
                  <el-input
                    v-model="patientInfo.glassesJyXLTwo"
                    placeholder=""
                    class=""
                    style="width: 40%"
                    :disabled="!isEdit"
                  ></el-input>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <el-checkbox-group v-model="patientInfo.glassesCkeckList" :disabled="!isEdit">
            <el-checkbox label="0">参数核查: 度数 瞳距 瞳高</el-checkbox>
            <el-checkbox label="1">镜片核查: 划痕 脱膜 爆膜 崩边 疵点</el-checkbox>
            <el-checkbox label="2">镜架检查： 脱色 变形 裂痕</el-checkbox>
            <el-checkbox label="3">调整校对： 面弯 前倾角 镜眼距 鼻托 外张角 镜腿</el-checkbox>
            <el-checkbox label="4">
              使用方法指导:
              <el-checkbox-group
                v-model="patientInfo.shiyongCkeckList"
                class="shi-yong"
                @change="shiyongChange"
                :disabled="!isEdit"
              >
                <el-checkbox label="离焦">离焦</el-checkbox>
                <el-checkbox label="渐进">渐进</el-checkbox>
                <el-checkbox label="防蓝光">防蓝光</el-checkbox>
                <el-checkbox label="单光近用">单光近用</el-checkbox>
                <el-checkbox label="单光远">单光远用</el-checkbox>
                <el-checkbox label="备用框架">备用框架</el-checkbox>
              </el-checkbox-group>
            </el-checkbox>
            <el-checkbox label="5">蔡司膜层质保卡扫描登记</el-checkbox>
            <el-checkbox label="6">
              代取双人确认签字：
              <el-input placeholder="" v-model="patientInfo.nameA" style="width: 225px" :disabled="!isEdit"></el-input>
              和
              <el-input placeholder="" v-model="patientInfo.nameB" style="width: 225px" :disabled="!isEdit"></el-input>
            </el-checkbox>
            <el-checkbox label="7">
              邮寄凭证上传：
              <el-input
                placeholder="请输入快递单号"
                v-model="patientInfo.other"
                style="width: 490px"
                :disabled="!isEdit"
              ></el-input>
            </el-checkbox>
            <el-checkbox label="8">备注</el-checkbox>
          </el-checkbox-group>
        </div>
        <div class="row" v-if="patientInfo.glassesCkeckList && patientInfo.glassesCkeckList.includes('8')">
          <el-input
            :disabled="!isEdit"
            placeholder="请输入备注"
            v-model="patientInfo.beizhu"
            type="textarea"
            maxlength="200"
            autosize
            show-word-limit
            style="width: 100%; margin-left: 20px"
          ></el-input>
        </div>
        <div class="row m-t-15">
          <el-form :inline="true" label-position="right" label-width="120px" :model="patientInfo">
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

<script setup name="glasses">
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
  glassesCkeckList: [],
  shiyongCkeckList: [],
  nameA: '',
  nameB: '',
  other: '',
  fileList: [],
  beizhu: '',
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
    glassesCkeckList: [],
    shiyongCkeckList: [],
    nameA: '',
    nameB: '',
    other: '',
    fileList: [],
    beizhu: '',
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
    glassesSlRX: patientInfo.value.glassesSlRX,
    glassesSlLX: patientInfo.value.glassesSlLX,
    glassesJyR: patientInfo.value.glassesJyR,
    glassesJyX: patientInfo.value.glassesJyX,
    glassesJyRTwo: patientInfo.value.glassesJyRTwo,
    glassesJyXTwo: patientInfo.value.glassesJyXTwo,
    glassesJyL: patientInfo.value.glassesJyL,
    glassesJyXL: patientInfo.value.glassesJyXL,
    glassesJyLTwo: patientInfo.value.glassesJyLTwo,
    glassesJyXLTwo: patientInfo.value.glassesJyXLTwo,
    glassesCkeckList: patientInfo.value.glassesCkeckList,
    shiyongCkeckList: patientInfo.value.shiyongCkeckList,
    nameA: patientInfo.value.nameA,
    nameB: patientInfo.value.nameB,
    other: patientInfo.value.other,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    beizhu: patientInfo.value.beizhu,
    docName: patientInfo.value.docName
  }
  const contant = { glasses: sq }

  return contant
}

defineExpose({
  getDataFun
})

function shiyongChange(val) {
  if (patientInfo.value.shiyongCkeckList && patientInfo.value.shiyongCkeckList.length > 0) {
    if (!patientInfo.value.glassesCkeckList.includes('4')) {
      patientInfo.value.glassesCkeckList.push('4')
    }
  } else {
    patientInfo.value.glassesCkeckList.forEach((item, i) => {
      item === '4' && patientInfo.value.glassesCkeckList.splice(i, 1)
    })
  }
}
const onchange = val => {
  patientInfo.value.fileList = val
}
</script>
<style lang="scss" scoped>
.row {
  display: flex;
  .row-title {
    padding-bottom: 6px;
    padding-top: 10px;
  }
  .right-body {
    width: 50%;
  }
  .left-body {
    width: 50%;
  }
  .left-bode {
    width: 50%;
  }
  .item {
    display: flex;
    align-items: center;
    margin-top: 10px;
    .item-text {
      display: flex;
      align-items: center;
      width: calc(100% - 60px);
    }
  }
  .i-text {
    width: 50px;
  }
  .label {
    width: 50px;
  }
  :deep(.el-checkbox__label) {
    display: flex;
    align-items: center;
  }
  :deep(.el-checkbox-group) {
    display: flex;
    flex-direction: column;
  }
  :deep(.el-checkbox) {
    margin-top: 5px;
  }
}
.m-t-15 {
  margin-top: 15px;
}
.shi-yong {
  display: flex !important;
  flex-direction: row !important;
  margin-left: 10px;
}
</style>
