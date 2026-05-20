<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="100px">
          <el-form-item label="优惠券名称" prop="name">
            <el-input
              v-model="queryParams.name"
              placeholder="请输入优惠券名称"
              clearable
              @keyup.enter.native="handleQuery"
            />
          </el-form-item>
          <el-form-item label="优惠券批次" prop="batch">
            <el-input
              v-model="queryParams.batch"
              placeholder="请输入优惠券批次"
              clearable
              @keyup.enter.native="handleQuery"
            />
          </el-form-item>
            <el-form-item label="总数量" prop="allNum">
              <el-input
                v-model="queryParams.allNum"
                placeholder="请输入总数量"
                clearable
                @keyup.enter.native="handleQuery"
              />
            </el-form-item>
            <el-form-item label="已发放数量" prop="outNum">
              <el-input
                v-model="queryParams.outNum"
                placeholder="请输入已发放数量"
                clearable
                @keyup.enter.native="handleQuery"
              />
            </el-form-item>
            <el-form-item label="优惠券类型" prop="type">
              <el-select
                v-model="queryParams.type"
                placeholder="请选择优惠券类型"
                clearable
                @change="handleQuery"
              >
                <el-option
                  v-for="option in couponTypeOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="Search" size="mini" @click="handleQuery">搜索</el-button>
              <el-button icon="Refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>

      <el-col class="card-box">
        <el-card class="" shadow="never">
          <el-row :gutter="10" class="mb8">
            <el-col :span="1.5">
              <el-button
                type="primary"
                plain
                icon="Plus"
                size="mini"
                @click="handleAdd"
                v-hasPermi="['cms:coupon:add']"
              >
                新增
              </el-button>
            </el-col>
            <!-- <el-col :span="1.5">
              <el-button
                type="success"
                plain
                icon="Edit"
                size="mini"
                :disabled="single"
                @click="handleUpdate"
                v-hasPermi="['cms:coupon:edit']"
              >
                修改
              </el-button>
            </el-col> -->
            <el-col :span="1.5">
              <el-button
                type="danger"
                plain
                icon="Delete"
                size="mini"
                :disabled="multiple"
                @click="handleDelete"
                v-hasPermi="['cms:coupon:remove']"
              >
                删除
              </el-button>
            </el-col>
            <!-- <el-col :span="1.5">
              <el-button
                type="warning"
                plain
                icon="Download"
                size="mini"
                @click="handleExport"
                v-hasPermi="['cms:coupon:export']"
              >
                导出
              </el-button>
            </el-col> -->
            <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
          </el-row>

          <el-table v-loading="loading" :data="couponList" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column label="优惠券名称" align="center" prop="name" />
            <el-table-column label="优惠券批次" align="center" prop="batch" />
            <el-table-column label="优惠券类型" align="center" prop="type">
              <template #default="scope">
                <span>{{ scope.row.type === '1' ? '折扣' : scope.row.type === '2' ? '抵值' : scope.row.type }}</span>
              </template>
            </el-table-column>
            <el-table-column label="总数量" align="center" prop="allNum" />
            <el-table-column label="已发放数量" align="center" prop="outNum" />
            <el-table-column label="使用规则" min-width="200" align="center" prop="des" show-overflow-tooltip />
            <el-table-column label="金额/折扣" align="center" prop="amount" />
            <el-table-column label="备注" align="center" prop="remark" />
            <el-table-column label="创建时间" align="center" prop="createTime" width="180">
            </el-table-column>
            <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
              <template #default="scope">
                <el-tooltip content="修改" placement="top">
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleUpdate(scope.row)"
                    v-hasPermi="['cms:coupon:edit']"
                  ></el-button>
                </el-tooltip>
                <el-tooltip content="删除" placement="top">
                  <el-button
                    link
                    type="primary"
                    icon="Delete"
                    @click="handleDelete(scope.row)"
                    v-hasPermi="['cms:coupon:remove']"
                  ></el-button>
                </el-tooltip>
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

    <!-- 添加或修改优惠券对话框 -->
    <el-dialog :title="title" v-model="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="优惠券名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入优惠券名称" />
        </el-form-item>
        <el-form-item label="总数量" prop="allNum">
          <el-input-number v-model="form.allNum" placeholder="请输入总数量" :min="0" />
        </el-form-item>
        <el-form-item label="优惠券类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择优惠券类型">
            <el-option
              v-for="option in couponTypeOptions"
              :key="option.value"
              :label="option.label"
              :value="option.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="使用规则" prop="des">
          <Editor
            v-model="form.des"
            placeholder="请输入使用规则"
            :min-height="200"
          />
        </el-form-item>
        <el-form-item label="金额/折扣" prop="amount">
          <el-input-number v-model="form.amount" placeholder="请输入金额/折扣" :min="0" :max="form.type === '1' ? 10 : undefined" :step="0.01" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" placeholder="请输入内容" />
        </el-form-item>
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

<script>
import { listCoupon, getCoupon, delCoupon, addCoupon, updateCoupon } from "@/api/coupon/coupon";

export default {
  name: "Coupon",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      batchs: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 优惠券表格数据
      couponList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 优惠券类型选项
      couponTypeOptions: [
        { label: "折扣", value: "1" },
        { label: "抵值", value: "2" }
      ],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        batch: null,
        type: null,
        allNum: null,
        outNum: null,
        des: null,
        amount: null,
      },
      // 表单参数
      form: {
        des: ''
      },
      // 表单校验
      rules: {
        name: [
          { required: true, message: "优惠券名称不能为空", trigger: "blur" }
        ],
        allNum: [
          { required: true, message: "总数量不能为空", trigger: "blur" },
          { type: "number", message: "总数量只能输入数字", trigger: "blur" }
        ],
        type: [
          { required: true, message: "优惠券类型不能为空", trigger: "change" }
        ],
        amount: [
          { required: true, message: "金额/折扣不能为空", trigger: "blur" },
          { type: "number", message: "金额/折扣只能输入数字", trigger: "blur" },
          {
            validator: (rule, value, callback) => {
              if (this.form.type === '1' && value > 10) {
                callback(new Error("折扣类型的金额/折扣不能大于10"));
              } else {
                callback();
              }
            },
            trigger: ["blur", "change"]
          }
        ]
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询优惠券列表 */
    getList() {
      this.loading = true;
      listCoupon(this.queryParams).then(response => {
        this.couponList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        name: null,
        batch: null,
        type: null,
        allNum: null,
        outNum: null,
        des: '',
        amount: null,
        delFlag: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        remark: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.batchs = selection.map(item => item.batch)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加优惠券";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getCoupon(id).then(response => {
        this.form = response.data;
        // 确保des字段始终是字符串，避免富文本编辑器报错
        if (this.form.des == null) {
          this.form.des = '';
        }
        this.open = true;
        this.title = "修改优惠券";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateCoupon(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addCoupon(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      const batchs = row.batch || this.batchs
      this.$modal.confirm('是否确认删除优惠券编号为"' + batchs + '"的数据项？').then(function() {
        return delCoupon(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('cms/coupon/export', {
        ...this.queryParams
      }, `coupon_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>

<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
</style>
