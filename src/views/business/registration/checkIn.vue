<template>
  <!-- 挂号 -->
  <div>
    <div class="app-container home flex-row">
      <el-card class="full_box" shadow="never">
        <template v-slot:header>
          <div class="clearfix">
            <span class="font14">{{ '报到' }}</span>
          </div>
        </template>
        <div class="form_box flex-column align-center just-center">
          <div class="font20 fontW600 mb20">范大夫视光门诊</div>
          <el-form
            label-position="right"
            label-width="100px"
            :model="form"
            :rules="rules"
            ref="dataRef"
            style="border: 1px solid #dcdfe6; border-radius: 5px; padding: 24px 24px 20px 20px; width: 40%"
          >
            <el-form-item label="患者编号" prop="logNo">
              <el-input
                v-model="form.logNo"
                placeholder="请输入患者编号"
                :ref="el => (formRefs['logNo'] = el)"
                @keyup.enter="formRefs['logType'].focus()"
              ></el-input>
            </el-form-item>
            <el-form-item label="挂号类别">
              <el-select
                v-model="form.logType"
                :disabled="!(form.logNo && form.logNo.endsWith('w'))"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in optionOne"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <div class="mt20">
            <el-button @click="reset">重置</el-button>
            <el-button type="primary" @click="submitForm">报到</el-button>
          </div>
        </div>
      </el-card>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>
<script setup name="CheckIn">
import { checkInApi } from '@/api/system/reg'
import { getDicts } from '@/api/system/dict/data'
const { proxy } = getCurrentInstance()
const data = reactive({
  form: {
    id: undefined,
    logNo: undefined,
    logType: undefined
  },
  rules: {
    logNo: [{ required: true, message: '请输入患者编号', trigger: 'change' }]
  }
})

const optionOne = ref([])
const formRefs = ref([])

function initSelect() {
  getDicts('sys_register_two').then(res => {
    if (res && res.code === 200) {
      optionOne.value = res.data
    }
  })
}
initSelect()

const { form, rules } = toRefs(data)
/** 表单重置 */
function reset() {
  form.value = {
    id: undefined,
    logNo: undefined,
    logType: undefined
  }
  // proxy.resetForm('dataRef')
}

/** 新增按钮操作 */
function submitForm() {
  proxy.$refs['dataRef'].validate(valid => {
    if (valid) {
      checkInApi(form.value)
        .then(response => {
          if (response?.code == 200) {
            proxy.$modal.msgSuccess('报到成功')
            reset()
          }
        })
        .catch(response => {})
    }
  })
}
</script>
<style scoped lang="scss">
.home {
  .full_box {
    width: 100%;
    height: calc(100vh - 130px);
  }
  .form_box {
    padding: 20px;
    width: 100%;
    height: calc(100vh - 220px);
    .date_picker {
      :deep(.el-input__wrapper) {
        width: 50px !important;
      }
    }
  }
  .remark-item {
    position: relative;
  }
  .black-tip {
    position: absolute;
    content: '*';
    /* color: var(--el-color-danger); */
    left: -77px;
    width: 6px;
    height: 6px;
    z-index: 99999;
    background: red;
  }
  .remark-item::before {
  }
}
</style>
