<template>
  <!-- 挂号 -->
  <div>
    <div class="app-container home flex-row">
      <el-card class="full_box" shadow="never">
        <template v-slot:header>
          <div class="clearfix">
            <span class="font14">{{ '挂号' }}</span>
          </div>
        </template>
        <div class="form_box flex-column align-center just-center">
          <div class="font20 fontW600 mb20">范大夫视光门诊</div>
          <!-- <div style="width: 40%; margin-bottom: 10px; display: flex; align-items: center">
            <div style="width: 100px">患者编号：</div>
            <el-input v-model="searchForm.logNo" placeholder="请输入患者编号" @blur="changeLogNo"></el-input>
          </div> -->
          <el-form
            label-position="right"
            label-width="100px"
            :model="form"
            :rules="rules"
            ref="dataRef"
            style="border: 1px solid #dcdfe6; border-radius: 5px; padding: 24px 24px 20px 20px; width: 40%"
          >
            <el-form-item label="患者电话" prop="phone">
              <el-input
                v-model="form.phone"
                placeholder="请输入患者电话"
                :ref="el => (formRefs['phone'] = el)"
                @keyup.enter="formRefs['name'].focus()"
                @blur="changePhone"
              ></el-input>
            </el-form-item>
            <el-form-item label="患者姓名" prop="name">
              <el-input
                v-model="form.name"
                placeholder="请输入患者姓名"
                :ref="el => (formRefs['name'] = el)"
                @keyup.enter="formRefs['regNo'].focus()"
                @blur="changeName"
              ></el-input>
            </el-form-item>
            <el-form-item label="挂号类别" prop="regNo">
              <el-select
                v-model="form.regNo"
                :disabled="regNoDisable"
                placeholder="请选择"
                :ref="el => (formRefs['regNo'] = el)"
                @keyup.enter="formRefs['idCard'].focus()"
              >
                <el-option
                  v-for="item in optionTwo"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="身份证号" prop="idCard">
              <el-input
                v-model="form.idCard"
                placeholder="请输入身份证号"
                :ref="el => (formRefs['idCard'] = el)"
                @keyup.enter="formRefs['regFee'].focus()"
                @blur="changeIdCard"
              ></el-input>
            </el-form-item>
            <el-form-item label="已缴纳挂号费">
              <el-select
                v-model="form.regFee"
                placeholder="请选择"
                :ref="el => (formRefs['regFee'] = el)"
                @keyup.enter="formRefs['checkFee'].focus()"
              >
                <el-option
                  v-for="item in regFeeOpt"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="已缴纳检查费">
              <el-input
                v-model="form.checkFee"
                placeholder="请输入检查费"
                :ref="el => (formRefs['checkFee'] = el)"
                @keyup.enter="formRefs['remark'].focus()"
              ></el-input>
              <!-- <el-select
                v-model="form.checkFee"
                placeholder="请选择"
                :ref="el => (formRefs['checkFee'] = el)"
                @keyup.enter="formRefs['remark'].focus()"
              >
                <el-option
                  v-for="item in checkFeeOpt"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select> -->
            </el-form-item>
            <el-form-item label="备注说明">
              <el-input
                class="remark-item"
                v-model="form.remark"
                placeholder="请输入"
                :ref="el => (formRefs['remark'] = el)"
                @keyup.enter="submitForm"
              ></el-input>
              <div v-if="form.black === '1'" class="black-tip"></div>
            </el-form-item>
          </el-form>
          <div class="mt20">
            <el-button @click="cancel">重置</el-button>
            <el-button type="primary" :disabled="disabled" @click="submitForm">登记并打印</el-button>
          </div>
        </div>
      </el-card>
    </div>
    <!-- 选择患者 -->
    <el-dialog title="选择患者" v-model="huanzheOpen" width="800px" append-to-body :close-on-click-modal="false">
      <div id="huanzhe-body" class="text-center">
        <el-table :data="huanzheList" style="width: 100%" @row-click="rowClick">
          <el-table-column label="患者姓名" align="center" width="120" fixed="left" prop="name" />
          <el-table-column label="性别" align="center" width="100" fixed="left" prop="sex" />
          <el-table-column label="出生年月日" align="center" width="200" fixed="left" prop="born" />
          <el-table-column label="患者电话" align="center" prop="phone" width="120" :show-overflow-tooltip="true" />
          <el-table-column
            label="患者身份证"
            align="center"
            prop="idCard"
            :show-overflow-tooltip="true"
          ></el-table-column>
        </el-table>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="huanzheCancel">关 闭</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 添加或修改参数配置对话框 -->
    <el-dialog title="挂号单" v-model="open" width="500px" append-to-body :close-on-click-modal="false">
      <div id="printBox" class="text-center">
        <div class="font20 fontW600 mb10">范大夫视光门诊</div>
        <div class="font18 fontW500 mb5">{{ formCopy.regNo }}号</div>
        <div class="font14 fontW500 mb5">
          <leabel class="leabel-ui">姓名：</leabel>
          {{ formCopy.name }}
        </div>
        <div class="font14 fontW500 mb5">
          <leabel class="leabel-ui">编号：</leabel>
          {{ formCopy.logNo ? formCopy.logNo : '' }}
        </div>
        <div class="font14 fontW500 mb5" v-if="formCopy.regFee">
          <leabel class="leabel-ui">已缴纳挂号费：</leabel>
          {{ formCopy.regFee }}
        </div>
        <div class="font14 fontW500 mb5" v-if="formCopy.checkFee">
          <leabel class="leabel-ui">已缴纳检查费：</leabel>
          {{ formCopy.checkFee }}
        </div>
        <div class="font14 fontW500 mb5" v-if="formCopy.remark">
          <leabel class="leabel-ui">备注说明：</leabel>
          {{ formCopy.remark }}
        </div>
        <div class="font14 fontW500 mb5">温馨提示：请按序就诊，待诊</div>
        <div class="font14 fontW500 mb5">请保持安静，号码当日有效。</div>
        <div class="font14 fontW500 mb5">首诊咨询：13604084652&nbsp;&nbsp;咨询顾问</div>
        <div class="font14 fontW500 mb5">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;13354266479&nbsp;&nbsp;咨询顾问
        </div>
        <div class="font14 fontW500 mb5">
          复诊预约：18842800677&nbsp;&nbsp;客&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;服
        </div>
        <div class="font14 fontW500 mb5">
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;13795190227&nbsp;&nbsp;客&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;服
        </div>
        <div class="font12 fontW500 mb5">专注近视防控与视力健康管理</div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelDialog">取 消</el-button>
          <el-button type="primary" v-print="print">打 印</el-button>
        </div>
      </template>
    </el-dialog>
    <el-backtop></el-backtop>
  </div>
</template>
<script setup name="Index">
import { addReg, getReg, getRegInfo } from '@/api/system/reg'
import { listPatient } from '@/api/system/patient'
import moment from 'moment'
import { getDicts } from '@/api/system/dict/data'
import { ElMessageBox } from 'element-plus'
const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    name: null,
    phone: null,
    idCard: null,
    black: null,
    newPatient: null
  },
  rules: {
    name: [{ required: true, message: '请输入姓名', trigger: 'change' }],
    phone: [
      { required: true, message: '请输入手机号码', trigger: 'change' }
      // { validator: validatePhone, trigger: 'change' }
    ],
    idCard: [{ required: true, message: '请输入身份证号码', trigger: 'change' }],
    regNo: [{ required: true, message: '请选择挂号类别', trigger: 'change' }]
  }
})

// 打印
const print = ref({
  id: 'printBox', //这里的id就是上面我们的打印区域id，实现指哪打哪
  popTitle: '', // 打印配置页上方的标感
  extraHead: '', // 最上方的头部文字，附加在head标签上的额外标签，使用逗号分割
  perview: false, // 是否启动预览模式，飘认是false
  previewTitle: '预览的标题', // 打印览的标感
  previewPrintBtnLabel: '预览结束，开始打印', // 打印预览的标题下方的按钮文本，点击可进入打印
  zIndex: 20002, // 预览窗口的z-index，飘认是20002，最好比款从值更高
  previewBeforeOpenCallback() {
    console.log('正在加载预览窗口!')
  }, // 预览窗口打开之的callback
  previewOpenCallback() {
    console.log('已经加载完预览窗口，预览打开了!')
  }, // 预窗口打开时的callback
  beforeOpenCallback() {
    console.log('开始打印之前!')
  }, // 开始打印之的calLback
  openCallback() {
    console.log('执行打印了!')
  }, // 辆朋打印时的calLback
  closeCallback() {
    console.log('关闭了打印工具!')
  }, // 关打印的callback(无法区分确队or歌消)
  clickMounted() {
    console.log('点击v-print绑定的按钮了!')
  }
})
const optionOne = ref([])
const optionTwo = ref([])
const { proxy } = getCurrentInstance()
const huanzheList = ref([])
const huanzheOpen = ref(false)
const regFeeOpt = ref([])
const checkFeeOpt = ref([])
const regNoDisable = ref(false)
const formCopy = ref({})
const disabled = ref(false)
const searchForm = ref({
  logNo: ''
})
function changeLogNo() {
  if (!searchForm.value.logNo) {
    return
  }
  getRegInfo(searchForm.value.logNo).then(res => {
    if (res && res.code == 200 && res.data) {
      form.value.phone = row.data.phone
      form.value.name = row.data.name
      form.value.regNo = row.data.phone
      form.value.idCard = row.data.name
      form.value.remark = row.data.name
    }
  })
}
function huanzheCancel() {
  regNoDisable.value = false
  huanzheOpen.value = false
}
// 选择患者信息
function rowClick(row) {
  regNoDisable.value = true
  huanzheOpen.value = false
  form.value.phone = row.phone
  form.value.name = row.name
  setHuanzheInfo(row)
}

function initSelect() {
  getDicts('sys_register_one').then(res => {
    if (res && res.code === 200) {
      optionOne.value = res.data
    }
  })
  getDicts('sys_register_two').then(res => {
    if (res && res.code === 200) {
      optionTwo.value = res.data
    }
  })
  getDicts('reg_fee').then(res => {
    if (res && res.code === 200) {
      regFeeOpt.value = res.data
    }
  })
  getDicts('check_fee').then(res => {
    if (res && res.code === 200) {
      checkFeeOpt.value = res.data
    }
  })
}
initSelect()

const { queryParams, form, rules } = toRefs(data)
/** 表单重置 */
function reset() {
  form.value = {
    id: null,
    regNo: null,
    name: null,
    phone: null,
    idCard: null,
    regFee: null,
    checkFee: null,
    delFlag: null,
    createBy: null,
    createTime: null,
    updateBy: null,
    updateTime: null,
    remark: null,
    selectTwo: null
  }
  proxy.resetForm('dataRef')
}

const formRefs = ref([])
const open = ref(false)
function cancel() {
  reset()
}

/** 新增按钮操作 */
function submitForm() {
  proxy.$refs['dataRef'].validate(valid => {
    if (valid) {
      disabled.value = true
      form.value.createTime = moment().format('YYYY-MM-DD HH:mm:ss')
      addReg(form.value)
        .then(response => {
          disabled.value = false
          if (response?.code === 200) {
            open.value = true
            formCopy.value = JSON.parse(JSON.stringify(form.value))
            formCopy.value.regNo = response.data.regNo
            formCopy.value.logNo = response.data.logNo
            reset()
            proxy.$modal.msgSuccess('登记成功')
            title.value = '打印'
          }
        })
        .catch(response => {
          disabled.value = false
        })
    }
  })
}
function cancelDialog() {
  open.value = false
}
function setHuanzheInfo(data) {
  form.value.regNo = data.logNo
  form.value.idCard = data.idCard
  form.value.remark = ''
  form.value.black = data.black
}
function changeName(e) {
  if (!form.value.name) {
    return
  }
  listPatient({ name: form.value.name }).then(res => {
    if (res && res.code === 200) {
      if (res.rows) {
        if (res.rows.length > 1) {
          huanzheOpen.value = true
          huanzheList.value = res.rows
        } else if (res.rows.length === 1) {
          ElMessageBox.confirm('存在同名患者，是否使用患者信息', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              regNoDisable.value = true
              form.value.name = res.rows[0].name
              form.value.phone = res.rows[0].phone
              setHuanzheInfo(res.rows[0])
            })
            .catch(() => {
              regNoDisable.value = false
            })
        } else {
          regNoDisable.value = false
          form.value.regNo = ''
          // form.value.idCard = ''
          form.value.remark = ''
          // form.value.phone = ''
        }
      }
    }
  })
}

function changePhone(e) {
  if (!form.value.phone) {
    return
  }
  listPatient({ phone: form.value.phone }).then(res => {
    if (res && res.code === 200) {
      if (res.rows.length > 1) {
        huanzheOpen.value = true
        huanzheList.value = res.rows
      } else if (res.rows.length === 1) {
        ElMessageBox.confirm('存在同名患者，是否使用患者信息', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            regNoDisable.value = true
            form.value.name = res.rows[0].name
            setHuanzheInfo(res.rows[0])
          })
          .catch(() => {
            regNoDisable.value = false
          })
      } else {
        regNoDisable.value = false
        form.value.regNo = ''
        form.value.idCard = ''
        form.value.remark = ''
        form.value.black = ''
      }
    }
    // if (res.total !== 0) {
    //   proxy.$modal.msgError('该患者已列入黑名单')
    // }
  })
}
function changeIdCard(e) {
  if (!form.value.idCard) {
    return
  }
  listPatient({ idCard: form.value.idCard }).then(res => {
    if (res && res.code === 200) {
      if (!res.rows.length) {
        return
      }
      let flag = false
      if (res.rows && res.rows.length) {
        res.rows.forEach(item => {
          if (item.name == form.value.name) {
            flag = true
          }
        })
      }
      if (!flag) {
        ElMessageBox.confirm('此身份证已被使用，请确认是否使用之前信息进行挂号？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            huanzheOpen.value = true
            huanzheList.value = res.rows
          })
          .catch(() => {})
      }
    }
    // if (response.total !== 0) {
    //   proxy.$modal.msgError('该患者已列入黑名单')
    // }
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
