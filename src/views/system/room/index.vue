<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" class="form">
            <div class="flex-row just-between">
              <div>
                <el-form-item label="科室名称" prop="roomName">
                  <el-input
                    v-model="queryParams.roomName"
                    placeholder="请输入科室名称"
                    clearable
                    style="width: 200px"
                    @keyup.enter="handleQuery"
                  />
                </el-form-item>
              </div>
              <div>
                <el-form-item>
                  <el-button @click="resetQuery">重置</el-button>
                  <el-button type="primary" @click="handleQuery">查询</el-button>
                </el-form-item>
              </div>
            </div>
          </el-form>
        </el-card>
      </el-col>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button type="primary" plain icon="Plus" @click="handleAdd">新增</el-button>
            </el-col>
          </el-row>
          <!-- 列表 -->
          <el-table v-loading="loading" :data="roomList">
            <el-table-column prop="roomName" label="科室名称" min-width="260"></el-table-column>
            <el-table-column prop="remark" label="科室描述" min-width="260"></el-table-column>
            <el-table-column label="创建时间" align="center" prop="createTime" width="260">
              <template #default="scope">
                <span>{{ parseTime(scope.row.createTime) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center" width="260" class-name="small-padding fixed-width">
              <template #default="scope">
                <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)">编辑科室</el-button>
                <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
          <pagination
            v-show="total > 0"
            :total="total"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="getList"
          />
        </el-card>
      </el-col>
    </el-row>

    <!-- 添加或修改科室对话框 -->
    <el-dialog :title="title" v-model="open" width="600px" append-to-body :close-on-click-modal="false">
      <el-form ref="roomRef" :model="form" :rules="rules" label-width="80px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="科室名称" prop="roomName">
              <el-input v-model="form.roomName" placeholder="请输入科室名称" />
            </el-form-item>
            <el-form-item label="科室描述" prop="remark">
              <el-input
                v-model="form.remark"
                type="textarea"
                :autosize="{ minRows: 4, maxRows: 6 }"
                maxlength="200"
                show-word-limit
                placeholder="请输入请输入科室描述内容"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
e
<script setup name="Dept">
import { listRoom, addRoom, updateRoom, getRoom, delRoom } from '@/api/system/room'

const { proxy } = getCurrentInstance()
const roomList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const title = ref('')
const total = ref(0)

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    roomName: undefined
  },
  rules: {
    roomName: [{ required: true, message: '科室名称不能为空' }]
  }
})

const { queryParams, form, rules } = toRefs(data)

/** 查询科室列表 */
function getList() {
  loading.value = true
  listRoom(queryParams.value).then(response => {
    loading.value = false
    total.value = response.total
    roomList.value = response.rows || []
  })
}
/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}
/** 表单重置 */
function reset() {
  form.value = {}
  proxy.resetForm('roomRef')
}
/** 搜索按钮操作 */
function handleQuery() {
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm('queryRef')
  handleQuery()
}
/** 新增按钮操作 */
function handleAdd(row) {
  reset()
  open.value = true
  title.value = '添加科室'
}
/** 修改按钮操作 */
function handleUpdate(row) {
  reset()

  getRoom(row.id).then(response => {
    form.value = response.data
    open.value = true
    title.value = '修改科室'
  })
}
/** 提交按钮 */
function submitForm() {
  proxy.$refs['roomRef'].validate(valid => {
    if (valid) {
      form.value.room = form.value.roomName
      if (form.value.id != undefined) {
        updateRoom(form.value).then(response => {
          proxy.$modal.msgSuccess('修改成功')
          open.value = false
          getList()
        })
      } else {
        addRoom(form.value).then(response => {
          proxy.$modal.msgSuccess('新增成功')
          open.value = false
          getList()
        })
      }
    }
  })
}
/** 删除按钮操作 */
function handleDelete(row) {
  proxy.$modal
    .confirm('是否确认删除?')
    .then(function () {
      return delRoom(row.id)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}

getList()
</script>
<style lang="scss" scoped>
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
</style>
