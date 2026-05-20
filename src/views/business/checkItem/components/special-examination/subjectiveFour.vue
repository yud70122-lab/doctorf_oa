<!-- 主观前四项 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="body">
        <el-row>
          <el-form label-position="right" label-width="80px" :model="patientInfo">
            <el-form-item label="辐辏：" class="font14">
              <el-select v-model="patientInfo.convergence" placeholder="请选择" :disabled="!isEdit">
                <el-option
                  v-for="item in convergeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <div v-for="(item, index) in patientInfo.list" :key="'yanwei' + index" class="item-body">
              <div class="item-btn">
                <div>
                  <el-icon :size="20" @click="add"><Plus /></el-icon>
                </div>
                <div>
                  <el-icon :size="20" @click="del(index)"><Minus /></el-icon>
                </div>
              </div>
              <el-form-item label="眼位：">
                <el-input
                  v-model="item.positionOne"
                  placeholder="请输入"
                  class="mr24 w180i"
                  :disabled="!isEdit"
                ></el-input>
                <div style="position: absolute; top: -30; left: 185px">/33cm;</div>
                <el-input
                  v-model="item.positionTwo"
                  placeholder="请输入"
                  class="ml24 w180i"
                  :disabled="!isEdit"
                ></el-input>
                <div style="position: absolute; top: 0; left: 415px">/6m;</div>
                <el-input
                  v-model="item.xieshileibie"
                  placeholder="请输入"
                  class="w180i"
                  style="margin-left: 50px"
                  :disabled="!isEdit"
                ></el-input>
                <div style="position: absolute; top: 0; left: 646px; width: 60px">斜视类别</div>
              </el-form-item>
              <el-form-item label="备注：" class="font14">
                <el-input
                  v-model="item.beizhu"
                  placeholder="请输入"
                  style="width: 100%"
                  :disabled="!isEdit"
                  type="textarea"
                  maxlength="200"
                  autosize
                  show-word-limit
                ></el-input>
              </el-form-item>
            </div>
            <el-form-item label="瞳距：" class="font14">
              <el-input
                v-model="patientInfo.tongjuOne"
                placeholder="请输入"
                class="mr24 w180i"
                :disabled="!isEdit"
              ></el-input>
              <span style="position: absolute; top: 0; left: 185px">mm</span>
            </el-form-item>
            <el-form-item label="主导眼：">
              <el-select v-model="patientInfo.dominant" placeholder="请选择" :disabled="!isEdit">
                <el-option
                  v-for="item in euphoropsiaOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </el-row>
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
    </el-card>
  </div>
</template>

<script setup name="subjectiveFour">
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
const convergeOptions = ref([
  {
    value: '良',
    label: '良'
  },
  {
    value: '欠',
    label: '欠'
  }
])
const euphoropsiaOptions = ref([
  {
    value: '右',
    label: '右'
  },
  {
    value: '左',
    label: '左'
  }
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
  convergence: '',
  dominant: '',
  tongjuOne: '',
  list: [
    {
      positionOne: '',
      positionTwo: '',
      xieshileibie: '',
      beizhu: ''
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
  if (patientInfo.value.list.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.list.splice(index, 1)
}
function add() {
  // let len = patientInfo.value.list.length
  // if (len >= 3) {
  //   proxy.$modal.msgError('最多可填加三组')
  //   return
  // }
  patientInfo.value.list.push({
    positionOne: '',
    positionTwo: '',
    xieshileibie: '',
    beizhu: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    convergence: '',
    dominant: '',
    tongjuOne: '',
    list: [
      {
        positionOne: '',
        positionTwo: '',
        xieshileibie: '',
        beizhu: ''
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
    convergence: patientInfo.value.convergence,
    dominant: patientInfo.value.dominant,
    tongjuOne: patientInfo.value.tongjuOne,
    list: patientInfo.value.list,
    docName: patientInfo.value.docName
  }
  const contant = { subjectiveFour: sq }

  return contant
}
defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.item-body {
  position: relative;
}
.item-btn {
  display: flex;
  position: absolute;
  left: -20px;
  top: 7px;
}
</style>
