<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-02-21 16:50:55
 * @FilePath: \doctorf_oa\src\views\business\checkItem\components\special-examination\biometricInstrument.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 生物测量仪 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <template v-slot:header>
        <div class="clearfix">
          <span class="font14">
            {{
              '提示：（量差、量差图标、周期（量差&周期需要公式计算的） 系统需要帮忙计算左右眼眼轴变化，（填写本次数值后，后面有历史检查记录，下面有差值显示框，选择哪个带出哪个））'
            }}
          </span>
        </div>
      </template>
      <div class="body">
        <div class="row">
          <div class="clo" style="width: 40%">
            <div class="row-item">
              <div class="item-label" style="width: 100px">本次检查日期：</div>
              <div class="item-body" style="width: calc(100% - 100px)">
                <el-date-picker
                  v-model="patientInfo.benciriqi"
                  type="date"
                  placeholder=""
                  style="width: 100%"
                  :disabled="!isEdit"
                  @change="handleJisuan"
                />
              </div>
            </div>
          </div>
          <div class="clo" style="width: 30%">
            <div class="row-item">
              <div class="item-label" style="width: 25px">R：</div>
              <div class="item-body" style="width: calc(100% - 25px)">
                <el-input v-model="patientInfo.rnum" placeholder="" clearable style="width: 90%" :disabled="!isEdit" />
                <div class="text-i">mm</div>
              </div>
            </div>
          </div>
          <div class="clo" style="width: 30%">
            <div class="row-item">
              <div class="item-label" style="width: 25px">L：</div>
              <div class="item-body" style="width: calc(100% - 25px)">
                <el-input v-model="patientInfo.lnum" placeholder="" clearable style="width: 90%" :disabled="!isEdit" />
                <div class="text-i">mm</div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="clo" style="width: 50%">
            <div class="row-item">
              <div class="item-label" style="min-width: 100px">历史检查日期：</div>
              <div class="item-body" style="width: calc(100% - 100px)">
                <el-select
                  v-model="patientInfo.lishiriqi"
                  class="m-2"
                  placeholder="Select"
                  size="large"
                  :disabled="!isEdit"
                  @change="handleJisuan"
                >
                  <el-option v-for="item in options" :key="item" :label="item" :value="item" />
                </el-select>
              </div>
              <el-button type="primary" :disabled="!lcDisabled" @click="jisuan">计算量差</el-button>
            </div>
          </div>
        </div>
        <div class="row-i" v-for="(item, index) in patientInfo.arr" :key="index + 'arr'">
          <div class="sub-row">
            <div class="clo" style="width: 40%">
              <div class="row-item">
                <div class="item-label" style="width: 100px">周期：</div>
                <div class="item-body" style="width: calc(100% - 100px)">
                  <el-input v-model="item.formTime" placeholder="" clearable style="width: 90%" :disabled="true" />
                  <div class="text-i">{{ days }}天</div>
                </div>
              </div>
            </div>
            <div class="clo" style="width: 30%">
              <div class="row-item">
                <div class="item-label" style="width: 60px">R：</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input v-model="item.r" placeholder="" clearable style="width: 90%" :disabled="true" />
                  <div class="text-i">mm</div>
                </div>
              </div>
            </div>
            <div class="clo" style="width: 30%">
              <div class="row-item">
                <div class="item-label" style="width: 60px">L：</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input v-model="item.l" placeholder="" clearable style="width: 90%" :disabled="true" />
                  <div class="text-i">mm</div>
                </div>
              </div>
            </div>
          </div>
          <div class="sub-row">
            <div class="clo" style="width: 40%"></div>
            <div class="clo" style="width: 30%">
              <div class="row-item">
                <div class="item-label" style="width: 60px">差值：</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input v-model="item.chazhir" placeholder="" clearable style="width: 90%" :disabled="true" />
                  <div class="text-i">
                    <el-icon :size="20" v-if="item.chazhir > 0">
                      <Top />
                    </el-icon>
                    <el-icon :size="20" v-if="item.chazhir < 0">
                      <Bottom />
                    </el-icon>
                    mm
                  </div>
                </div>
              </div>
            </div>
            <div class="clo" style="width: 30%">
              <div class="row-item">
                <div class="item-label" style="width: 60px">差值：</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input v-model="item.chazhil" placeholder="" clearable style="width: 90%" :disabled="true" />
                  <div class="text-i">
                    <el-icon :size="20" v-if="item.chazhil > 0">
                      <Top />
                    </el-icon>
                    <el-icon :size="20" v-if="item.chazhil < 0">
                      <Bottom />
                    </el-icon>
                    mm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <el-form :inline="true" label-position="right" label-width="80px" :model="patientInfo">
          <el-form-item label="上传附件" class="font14" style="margin-bottom: 0px">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :disabled="!isEdit"
              @uploadChange="onchange"
              :limit="5"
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
      <el-row class="card-btn" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="biometricInstrument">
import { formatFile, param } from '../../../../../utils/index.js'
import { getPhyListApi, getDateApi, addPhyApi } from '@/api/system/form'
import moment from 'moment'
import { handleError } from 'vue'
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
const options = ref([])
const patientInfo = ref({
  fileList: [],
  benciriqi: '',
  rnum: '',
  lnum: '',
  lishiriqi: '',
  arr: [],
  docName: ''
})
const onchange = val => {
  patientInfo.value.fileList = val
}
const days = ref('')
const lcDisabled = computed(() => patientInfo.value.benciriqi && patientInfo.value.lishiriqi)
watch(
  () => props.data,
  val => {
    getDate()
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = JSON.parse(JSON.stringify(val))
    }
  },
  {
    immediate: true
  }
)
function handleJisuan(val) {
  let a = moment(patientInfo.value.benciriqi)
  let b = moment(patientInfo.value.lishiriqi)
  days.value = a.diff(b, 'day')
}
function jisuan() {
  let param = {
    patientId: props.id,
    formTime: patientInfo.value.lishiriqi
  }
  getPhyListApi(param).then(res => {
    if (res?.code === 200 && res.rows?.length > 0) {
      let arr = res.rows || []
      arr.filter(item => {
        return item.formTime === patientInfo.value.lishiriqi
      })
      arr.forEach(n => {
        n.chazhir = (parseFloat(patientInfo.value.rnum) - n.r).toFixed(2)
        n.chazhil = (parseFloat(patientInfo.value.lnum) - n.l).toFixed(2)
      })
      patientInfo.value.arr = arr
    }
  })
}
function getDate() {
  if (props.id) {
    getDateApi(props.id).then(res => {
      if (res?.code === 200 && res.data?.length > 0) {
        let arr = []
        res.data.forEach(item => {
          arr.push(item.formTime)
        })
        options.value = arr
      }
    })
  }
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    fileList: [],
    benciriqi: '',
    rnum: '',
    lnum: '',
    docName: ''
  }
}
/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  let param = {
    patientId: props.id,
    formTime: moment(new Date()).format('YYYY-MM-DD'),
    r: patientInfo.value.rnum,
    l: patientInfo.value.lnum,
    delFlag: ''
  }
  addPhyApi(param)

  emit('update')
}
function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    benciriqi: patientInfo.value.benciriqi,
    rnum: patientInfo.value.rnum,
    lnum: patientInfo.value.lnum,
    docName: patientInfo.value.docName
  }
  const contant = { biometricInstrument: sq }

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
  .clo {
    padding: 0 15px;
  }
  .left-body {
    width: 50%;
  }
  .right-body {
    width: 50%;
    display: flex;
    flex-direction: column;
    height: 58px;
    justify-content: space-between;
    padding-top: 12px;
  }
  .row-item {
    padding-bottom: 10px;
    display: flex;
    align-items: center;
    .item-label {
    }
    .item-body {
      display: flex;
      align-items: center;
    }
  }
}
.sub-row {
  display: flex;
  align-items: center;
  width: 100%;
  .clo {
    padding: 0 15px;
  }
  .left-body {
    width: 50%;
  }
  .right-body {
    width: 50%;
    display: flex;
    flex-direction: column;
    height: 58px;
    justify-content: space-between;
    padding-top: 12px;
  }
  .row-item {
    padding-bottom: 10px;
    display: flex;
    align-items: center;
    .item-label {
    }
    .item-body {
      display: flex;
      align-items: center;
    }
  }
}
.m-t-10 {
  margin-top: 10px;
}
:deep(.el-input__wrapper) {
  width: 180px !important;
}
.text-i {
  min-width: 45px;
  padding: 10px;
}
.text-k {
  width: 28px;
  padding: 10px;
}
</style>
