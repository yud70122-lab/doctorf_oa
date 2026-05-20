<template>
  <div class="app-container">
    <el-row>
      <el-col class="card-box">
        <el-card class="form_card" shadow="never">
          <el-form
            :model="queryParams"
            ref="queryForm"
            size="small"
            :inline="true"
            v-show="showSearch"
            label-width="130px"
          >
            <el-form-item label="优惠券序号" prop="couponCode">
              <el-input
                v-model="queryParams.couponCode"
                placeholder="请输入优惠券序号"
                clearable
                @keyup.enter.native="handleQuery"
              />
            </el-form-item>
            <el-form-item label="领取人" prop="patientName">
              <el-input
                v-model="queryParams.patientName"
                placeholder="请输入领取人"
                clearable
                @keyup.enter.native="handleQuery"
              />
            </el-form-item>
            <el-form-item label="优惠券类型" prop="type">
              <el-select
                v-model="queryParams.type"
                placeholder="请选择优惠券类型"
              >
                <el-option
                  v-for="option in couponTypeOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="状态" prop="status">
              <el-select
                v-model="queryParams.status"
                placeholder="请选择状态"
                clearable
                @change="handleQuery"
              >
                <el-option
                  v-for="option in statusOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="获取方式" prop="getType">
              <el-select
                v-model="queryParams.getType"
                placeholder="请选择获取方式"
                clearable
                @change="handleQuery"
              >
                <el-option
                  v-for="option in getTypeOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                icon="Search"
                size="mini"
                @click="handleQuery"
                >搜索</el-button
              >
              <el-button icon="Refresh" size="mini" @click="resetQuery"
                >重置</el-button
              >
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
                v-hasPermi="['cms:patient:add']"
              >
                新增
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="danger"
                plain
                icon="Delete"
                size="mini"
                :disabled="multiple"
                @click="handleDelete"
                v-hasPermi="['cms:patient:remove']"
              >
                删除
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="warning"
                plain
                icon="DocumentCopy"
                size="mini"
                @click="handleBatchGetCoupon"
                v-hasPermi="['cms:patient:batch']"
              >
                批量发放
              </el-button>
            </el-col>
            <el-col :span="1.5">
              <el-button
                type="warning"
                plain
                icon="Upload"
                @click="handleUpload"
                v-hasPermi="['dataManagement:patientInfo:export']"
              >
                导入
              </el-button>
            </el-col>
            <right-toolbar
              v-model:showSearch="showSearch"
              @queryTable="getList"
            ></right-toolbar>
          </el-row>

          <el-table
            v-loading="loading"
            :data="couponPatientList"
            @selection-change="handleSelectionChange"
            width="600"
          >
            <el-table-column type="selection" width="55" align="center" />
            <el-table-column
              label="优惠券序号"
              width="150"
              align="center"
              prop="couponCode"
            />
            <el-table-column
              label="优惠券名称"
              width="150"
              align="center"
              prop="name"
            />
            <el-table-column label="领取人" align="center" prop="patientName" />
            <el-table-column
              label="领取人电话"
              width="150"
              align="center"
              prop="patientPhone"
            />
            <el-table-column
              label="领取人身份证号码"
              width="200"
              align="center"
              prop="patientIdCard"
            />
            <el-table-column
              label="发放人/赠予人"
              align="center"
              min-width="150"
              prop="outName"
            />
            <el-table-column
              label="优惠券类型"
              align="center"
              min-width="100"
              prop="type"
            >
              <template #default="scope">
                <span>{{
                  scope.row.type === "1"
                    ? "折扣"
                    : scope.row.type === "2"
                    ? "抵值"
                    : scope.row.type
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="使用规则"
              min-width="200"
              align="center"
              prop="des"
              show-overflow-tooltip
            />
            <el-table-column label="状态" align="center" prop="status">
              <template #default="scope">
                <span>
                  {{
                    this.statusOptions.find(
                      (item) => item.value === scope.row.status
                    )?.label || scope.row.status
                  }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="获取方式" align="center" prop="getType">
              <template #default="scope">
                <span>
                  {{
                    this.getTypeOptions.find(
                      (item) => item.value === scope.row.getType
                    )?.label || scope.row.getType
                  }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              label="有效期（天）"
              align="center"
              prop="validateNum"
              width="180"
            >
            </el-table-column>
            <el-table-column
              label="发放时间"
              align="center"
              prop="createTime"
              width="180"
            >
            </el-table-column>
            <el-table-column
              label="操作"
              align="center"
              width="120"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <!-- <el-tooltip content="修改" placement="top">
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleUpdate(scope.row)"
                    v-hasPermi="['cms:patient:edit']"
                  ></el-button>
                </el-tooltip> -->
                <el-tooltip
                  content="删除"
                  placement="top"
                  v-if="scope.row.status === '1'"
                >
                  <el-button
                    link
                    type="primary"
                    icon="Delete"
                    @click="handleDelete(scope.row)"
                    v-hasPermi="['cms:patient:remove']"
                  ></el-button>
                </el-tooltip>
                <!-- <el-tooltip content="回退" placement="top">
                  <el-button
                    link
                    type="primary"
                    icon="Back"
                    @click="handleBackCoupon(scope.row)"
                    v-hasPermi="['cms:patient:back']"
                    v-if="scope.row.status === '1'"
                  ></el-button>
                </el-tooltip> -->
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

    <!-- 添加或修改优惠券和拥有者关系对话框 -->
    <el-dialog :title="title" v-model="open" width="800px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-form-item label="领取人" prop="patientName">
          <el-input
            @focus="handlePatient()"
            readonly
            v-model="form.patientName"
            placeholder="请输入领取人"
          />
        </el-form-item>
        <el-form-item label="优惠卷" prop="name">
          <el-input
            @focus="handleCoupon()"
            readonly
            v-model="form.name"
            placeholder="请输入优惠卷"
          />
        </el-form-item>
        <el-form-item label="有效期天数" prop="validateNum">
          <el-input-number
            v-model="form.validateNum"
            placeholder="请输入有效期天数"
            :min="0"
          />
        </el-form-item>
        <el-form-item label="发放数量" prop="num">
          <el-input-number
            v-model="form.num"
            placeholder="请输入发放数量"
            :min="1"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 选择推荐人 -->
    <el-dialog
      :title="titleP"
      v-model="showPatient"
      width="650px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div>
        <el-col>
          <el-form
            :model="queryPatientParams"
            ref="queryPatientRef"
            :inline="true"
            v-show="showSearch"
            label-width="100px"
            @submit.prevent
          >
            <el-form-item label="领取人" prop="name">
              <el-input
                v-model="queryPatientParams.name"
                placeholder="请输入领取人"
                @keyup.enter.native="handlePatientQuery"
                clearable
                style="width: 240px"
              />
            </el-form-item>
            <el-form-item>
              <el-button @click="resetPatientQuery">重置</el-button>
              <el-button type="primary" @click="handlePatientQuery"
                >查询</el-button
              >
            </el-form-item>
          </el-form>
        </el-col>
        <el-col>
          <el-table :data="patientList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column
              label="领取人姓名"
              align="center"
              fixed="left"
              prop="name"
            />
            <el-table-column
              label="领取人电话"
              align="center"
              prop="phone"
              :show-overflow-tooltip="true"
            />
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              width="80"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <el-button
                  link
                  type="primary"
                  icon="Edit"
                  @click="handleChoose(scope.row)"
                  v-hasPermi="['dataManagement:patientInfo:edit']"
                >
                  选择
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="tuijianrenTotal > 0"
            :total="tuijianrenTotal"
            :pagerCount="3"
            v-model:page="queryPatientParams.pageNum"
            v-model:limit="queryPatientParams.pageSize"
            @pagination="getPatientList"
          />
        </el-col>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="onCancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 选择优惠券 -->
    <el-dialog
      :title="titleC"
      v-model="showCoupon"
      width="800px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div>
        <el-col>
          <el-form
            :model="queryCouponParams"
            ref="queryCouponRef"
            :inline="true"
            v-show="showSearch"
            label-width="100px"
            @submit.prevent
          >
            <el-form-item label="优惠券名称" prop="name">
              <el-input
                v-model="queryCouponParams.name"
                placeholder="请输入优惠券名称"
                @keyup.enter.native="handleCouponQuery"
                clearable
                style="width: 240px"
              />
            </el-form-item>
            <el-form-item label="优惠券批次" prop="batch">
              <el-input
                v-model="queryCouponParams.batch"
                placeholder="请输入优惠券批次"
                @keyup.enter.native="handleCouponQuery"
                clearable
                style="width: 240px"
              />
            </el-form-item>
            <el-form-item>
              <el-button @click="resetCouponQuery">重置</el-button>
              <el-button type="primary" @click="handleCouponQuery"
                >查询</el-button
              >
            </el-form-item>
          </el-form>
        </el-col>
        <el-col>
          <el-table :data="couponList" style="width: 100%">
            <el-table-column width="55" align="center" />
            <el-table-column
              label="优惠券名称"
              align="center"
              fixed="left"
              prop="name"
            />
            <el-table-column
              label="优惠券批次"
              align="center"
              fixed="left"
              prop="batch"
            />
            <el-table-column label="优惠券名称" align="center" prop="name" />
            <el-table-column label="优惠券类型" align="center" prop="type">
              <template #default="scope">
                <span>{{ scope.row.type === "1" ? "折扣" : "抵值" }}</span>
              </template>
            </el-table-column>
            <el-table-column label="金额/折扣" align="center" prop="amount" />
            <el-table-column label="优惠卷总数" align="center" prop="allNum" />
            <el-table-column label="已发放数" align="center" prop="outNum" />
            <el-table-column
              label="操作"
              align="center"
              fixed="right"
              width="80"
              class-name="small-padding fixed-width"
            >
              <template #default="scope">
                <el-button
                  link
                  type="primary"
                  icon="Edit"
                  @click="handleChooseCoupon(scope.row)"
                >
                  选择
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="couponTotal > 0"
            :total="couponTotal"
            :pagerCount="3"
            v-model:page="queryCouponParams.pageNum"
            v-model:limit="queryCouponParams.pageSize"
            @pagination="getCouponList"
          />
        </el-col>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="onCancelCoupon">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 批量发放优惠券对话框 -->
    <el-dialog
      :title="'批量发放优惠券'"
      v-model="showBatchCoupon"
      width="800px"
      append-to-body
    >
      <el-form
        ref="batchForm"
        :model="batchForm"
        :rules="batchRules"
        label-width="120px"
      >
        <el-form-item label="优惠卷" prop="name">
          <el-input
            @focus="handleBatchCoupon()"
            readonly
            v-model="batchForm.name"
            placeholder="请选择优惠券"
          />
        </el-form-item>
        <el-form-item label="有效期天数" prop="validateNum">
          <el-input-number
            v-model="batchForm.validateNum"
            placeholder="请输入有效期天数"
            :min="0"
          />
        </el-form-item>
        <el-form-item label="发放数量" prop="num">
          <el-input-number
            v-model="batchForm.num"
            placeholder="请输入发放数量"
            :min="1"
          />
        </el-form-item>
        <el-form-item label="选择患者" prop="patientIds">
          <el-button @click="handleBatchPatient()" type="primary"
            >选择患者</el-button
          >
          <div
            v-if="batchForm.selectedPatientNames.length > 0"
            class="selected-patients"
          >
            <el-tag
              v-for="(name, index) in batchForm.selectedPatientNames"
              :key="index"
              closable
              @close="removeSelectedPatient(index)"
            >
              {{ name }}
            </el-tag>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitBatchForm">确 定</el-button>
          <el-button @click="cancelBatch">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 批量选择患者 -->
    <el-dialog
      :title="'选择患者'"
      v-model="showBatchPatient"
      width="650px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div>
        <el-col>
          <el-form
            :model="queryBatchPatientParams"
            ref="queryBatchPatientRef"
            :inline="true"
            v-show="showSearch"
            label-width="100px"
            @submit.prevent
          >
            <el-form-item label="领取人" prop="name">
              <el-input
                v-model="queryBatchPatientParams.name"
                placeholder="请输入领取人"
                @keyup.enter.native="handleBatchPatientQuery"
                clearable
                style="width: 240px"
              />
            </el-form-item>
            <el-form-item>
              <el-button @click="resetBatchPatientQuery">重置</el-button>
              <el-button type="primary" @click="handleBatchPatientQuery"
                >查询</el-button
              >
            </el-form-item>
          </el-form>
        </el-col>
        <el-col>
          <el-table
            :data="batchPatientList"
            style="width: 100%"
            row-key="id"
            @selection-change="handleBatchPatientSelectionChange"
          >
            <el-table-column
              type="selection"
              width="55"
              align="center"
              :reserve-selection="true"
            />
            <el-table-column
              label="病历类型"
              align="center"
              fixed="left"
              prop="logType"
            />
            <el-table-column
              label="领取人姓名"
              align="center"
              fixed="left"
              prop="name"
            />
            <el-table-column
              label="领取人电话"
              align="center"
              prop="phone"
              :show-overflow-tooltip="true"
            />
          </el-table>
        </el-col>
        <el-col style="padding-right: 8px">
          <pagination
            v-show="batchPatientTotal > 0"
            :total="batchPatientTotal"
            :pagerCount="3"
            v-model:page="queryBatchPatientParams.pageNum"
            v-model:limit="queryBatchPatientParams.pageSize"
            @pagination="getBatchPatientList"
          />
        </el-col>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="confirmBatchPatient">确 定</el-button>
          <el-button @click="cancelBatchPatient">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 上传 -->
    <el-dialog
      title="上传"
      v-model="uploadOpen"
      width="600px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div>
        <UploadFile
          ref="fileUpload"
          uploadUrl="/doc/coupon/patient/importData"
          :modelValue="fileList"
          :limit="1000"
          :multiple="true"
          @uploadChange="onchange"
        />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="uploadCancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  listPatient,
  getPatient,
  delPatient,
  addPatient,
  updatePatient,
  backCoupon,
  batchGetCoupon,
} from "@/api/coupon/patient";
import { listPatient as listSystemPatient } from "@/api/system/patient";
import { listCoupon } from "@/api/coupon/coupon";
import useUserStore from "@/store/modules/user";
import UploadFile from "@/components/FileUpload/index.vue";

export default {
  name: "Patient",
  components: {
    UploadFile,
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      couponCode: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 优惠券和拥有者关系表格数据
      patientList: [],
      couponPatientList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 状态选项
      statusOptions: [
        { label: "未使用", value: "1" },
        { label: "已使用", value: "2" },
        { label: "作废", value: "3" },
        { label: "退回", value: "4" },
        { label: "赠予他人", value: "5" },
      ],
      // 优惠券类型选项
      couponTypeOptions: [
        { label: "折扣", value: "1" },
        { label: "抵值", value: "2" },
      ],
      // 获取方式选项
      getTypeOptions: [
        { label: "发放", value: "1" },
        { label: "领取", value: "2" },
        { label: "赠予", value: "3" },
      ],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        couponId: null,
        couponCode: null,
        patientId: null,
        patientName: null,
        outId: null,
        status: null,
        getType: null,
        qrCode: null,
        type: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        patientName: [
          { required: true, message: "领取人姓名不能为空", trigger: "change" },
        ],
        couponCode: [
          { required: true, message: "优惠卷不能为空", trigger: "change" },
        ],
        validateNum: [
          { required: true, message: "有效期天数不能为空", trigger: "blur" },
          {
            type: "number",
            message: "有效期天数只能输入数字",
            trigger: "blur",
          },
        ],
      },
      // 患者选择相关
      showPatient: false,
      titleP: "选择领取人",
      queryPatientParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        mobile: null,
      },
      tuijianrenTotal: 0,
      // 优惠券选择相关
      showCoupon: false,
      titleC: "选择优惠券",
      queryCouponParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        batch: null,
        type: null,
        amount: null,
      },
      couponList: [],
      couponTotal: 0,
      // 批量发放优惠券相关
      showBatchCoupon: false,
      showBatchPatient: false,
      batchForm: {
        couponId: null,
        couponCode: null,
        patientIds: [],
        selectedPatientNames: [],
        outId: null,
        outName: null,
        getType: "1",
        validateNum: null,
        num: 1,
      },
      batchRules: {
        couponId: [
          { required: true, message: "优惠券不能为空", trigger: "change" },
        ],
        validateNum: [
          { required: true, message: "有效期天数不能为空", trigger: "blur" },
          {
            type: "number",
            message: "有效期天数只能输入数字",
            trigger: "blur",
          },
        ],
        patientIds: [
          { required: true, message: "请选择至少一个患者", trigger: "change" },
        ],
      },
      queryBatchPatientParams: {
        pageNum: 1,
        pageSize: 10,
        name: null,
        mobile: null,
      },
      batchPatientList: [],
      batchPatientTotal: 0,
      selectedBatchPatients: [],
      // 上传相关
      uploadOpen: false,
      fileList: [],
    };
  },
  created() {
    this.getList();
  },
  methods: {
    uploadCancel() {
      this.uploadOpen = false;
    },
    // 上传文件改变处理
    onchange(fileList) {
      this.fileList = fileList;
      this.$modal.msgSuccess("上传成功");
    },
    handleUpload() {
      this.uploadOpen = true;
    },
    /** 查询优惠券和拥有者关系列表 */
    getList() {
      this.loading = true;
      listPatient(this.queryParams).then((response) => {
        this.couponPatientList = response.rows;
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
        couponId: null,
        couponCode: null,
        patientId: null,
        patientName: null,
        outId: null,
        outName: null,
        getType: "1",
        validateNum: null,
        num: 1,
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
      this.ids = selection.map((item) => item.id);
      this.couponCode = selection.map((item) => item.couponCode);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加优惠券和拥有者关系";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids;
      getPatient(id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改优惠券和拥有者关系";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate((valid) => {
        if (valid) {
          this.form.getType = "1";
          if (!this.form.num) {
            this.form.num = 1;
          }
          if (this.form.id != null) {
            updatePatient(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addPatient(this.form).then((response) => {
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
      const couponCode = row.couponCode || this.couponCode;
      this.$modal
        .confirm(
          '是否确认删除优惠券和拥有者关系编号为"' + couponCode + '"的数据项？'
        )
        .then(function () {
          return delPatient(ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 回退按钮操作 */
    handleBackCoupon(row) {
      const couponCode = row.couponCode;
      this.$modal
        .confirm('是否确认回退优惠券编号为"' + couponCode + '"的数据项？')
        .then(function () {
          return backCoupon(couponCode);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("回退成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "cms/patient/export",
        {
          ...this.queryParams,
        },
        `patient_${new Date().getTime()}.xlsx`
      );
    },
    /** 打开患者选择对话框 */
    handlePatient() {
      this.loading = true;
      listSystemPatient(this.queryPatientParams).then((response) => {
        this.patientList = response.rows;
        this.tuijianrenTotal = response.total;
        this.showPatient = true;
        this.loading = false;
      });
    },
    /** 查询患者列表 */
    getPatientList() {
      this.loading = true;
      listSystemPatient(this.queryPatientParams).then((response) => {
        this.patientList = response.rows;
        this.tuijianrenTotal = response.total;
        this.loading = false;
      });
    },
    /** 查询患者 */
    handlePatientQuery() {
      this.queryPatientParams.pageNum = 1;
      this.getPatientList();
    },
    /** 重置患者查询 */
    resetPatientQuery() {
      this.resetForm("queryPatientRef");
      this.queryPatientParams.pageNum = 1;
      this.getPatientList();
    },
    /** 选择患者 */
    handleChoose(row) {
      this.form.patientId = row.id;
      this.form.patientName = row.name;
      this.showPatient = false;
    },
    /** 取消选择患者 */
    onCancel() {
      this.showPatient = false;
    },
    /** 打开优惠券选择对话框 */
    handleCoupon() {
      this.loading = true;
      listCoupon(this.queryCouponParams).then((response) => {
        this.couponList = response.rows;
        this.couponTotal = response.total;
        this.showCoupon = true;
        this.loading = false;
      });
    },
    /** 查询优惠券列表 */
    getCouponList() {
      this.loading = true;
      listCoupon(this.queryCouponParams).then((response) => {
        this.couponList = response.rows;
        this.couponTotal = response.total;
        this.loading = false;
      });
    },
    /** 查询优惠券 */
    handleCouponQuery() {
      this.queryCouponParams.pageNum = 1;
      this.getCouponList();
    },
    /** 重置优惠券查询 */
    resetCouponQuery() {
      this.resetForm("queryCouponRef");
      this.queryCouponParams.pageNum = 1;
      this.getCouponList();
    },
    /** 选择优惠券 */
    handleChooseCoupon(row) {
      const userStore = useUserStore();
      if (this.showBatchCoupon) {
        this.batchForm.couponId = row.id;
        this.batchForm.couponCode = row.batch;
        this.batchForm.name = row.name;
        this.batchForm.outId = userStore.userId;
        this.batchForm.outName = userStore.name;
        this.batchForm.amount = row.amount;
        this.batchForm.getType = "1";
        this.showCoupon = false;
      } else {
        this.form.couponId = row.id;
        this.form.couponCode = row.batch;
        this.form.name = row.name;
        this.form.outId = userStore.userId;
        this.form.outName = userStore.name;
        this.form.amount = row.amount;
        this.form.getType = "1";
        this.showCoupon = false;
      }
    },
    /** 取消选择优惠券 */
    onCancelCoupon() {
      this.showCoupon = false;
    },
    /** 批量发放按钮操作 */
    handleBatchGetCoupon() {
      const userStore = useUserStore();
      this.batchForm = {
        couponId: null,
        couponCode: null,
        name: null,
        patientIds: [],
        selectedPatientNames: [],
        outId: userStore.userId,
        outName: userStore.name,
        getType: "1",
        validateNum: null,
        num: 1,
      };
      this.selectedBatchPatients = [];
      this.showBatchCoupon = true;
    },
    /** 打开批量选择优惠券对话框 */
    handleBatchCoupon() {
      this.loading = true;
      listCoupon(this.queryCouponParams).then((response) => {
        this.couponList = response.rows;
        this.couponTotal = response.total;
        this.showCoupon = true;
        this.loading = false;
      });
    },
    /** 批量选择优惠券 */
    handleBatchChooseCoupon(row) {
      this.batchForm.couponId = row.id;
      this.batchForm.couponCode = row.batch;
      this.showCoupon = false;
    },
    /** 打开批量选择患者对话框 */
    handleBatchPatient() {
      this.loading = true;
      listSystemPatient(this.queryBatchPatientParams).then((response) => {
        this.batchPatientList = response.rows;
        this.batchPatientTotal = response.total;
        this.showBatchPatient = true;
        this.loading = false;
      });
    },
    /** 查询批量患者列表 */
    getBatchPatientList() {
      this.loading = true;
      listSystemPatient(this.queryBatchPatientParams).then((response) => {
        this.batchPatientList = response.rows;
        this.batchPatientTotal = response.total;
        this.loading = false;
      });
    },
    /** 查询批量患者 */
    handleBatchPatientQuery() {
      this.queryBatchPatientParams.pageNum = 1;
      this.getBatchPatientList();
    },
    /** 重置批量患者查询 */
    resetBatchPatientQuery() {
      this.resetForm("queryBatchPatientRef");
      this.queryBatchPatientParams.pageNum = 1;
      this.getBatchPatientList();
    },
    /** 批量选择患者 */
    handleBatchPatientSelectionChange(selection) {
      this.selectedBatchPatients = selection;
    },
    /** 确认选择批量患者 */
    confirmBatchPatient() {
      if (this.selectedBatchPatients.length > 0) {
        this.selectedBatchPatients.forEach((patient) => {
          if (!this.batchForm.patientIds.includes(patient.id)) {
            this.batchForm.patientIds.push(patient.id);
            this.batchForm.selectedPatientNames.push(patient.name);
          }
        });
      }
      this.showBatchPatient = false;
    },
    /** 取消选择批量患者 */
    cancelBatchPatient() {
      this.showBatchPatient = false;
    },
    /** 移除选中的患者 */
    removeSelectedPatient(index) {
      this.batchForm.patientIds.splice(index, 1);
      this.batchForm.selectedPatientNames.splice(index, 1);
    },
    /** 提交批量发放表单 */
    submitBatchForm() {
      this.$refs["batchForm"].validate((valid) => {
        if (valid) {
          if (this.batchForm.patientIds.length === 0) {
            this.$modal.msgError("请选择患者");
            return;
          }
          this.batchForm.getType = 1;
          if (!this.batchForm.num) {
            this.batchForm.num = 1;
          }
          const {
            couponId,
            patientIds,
            outId,
            outName,
            getType,
            validateNum,
            num,
          } = this.batchForm;
          batchGetCoupon({
            couponId,
            patientIds,
            outId,
            outName,
            getType,
            validateNum,
            num,
          }).then((response) => {
            this.$modal.msgSuccess("批量发放成功");
            this.showBatchCoupon = false;
            this.getList();
          });
        }
      });
    },
    /** 取消批量发放 */
    cancelBatch() {
      this.showBatchCoupon = false;
    },
  },
};
</script>

<style lang="scss">
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}

.selected-patients {
  margin-top: 10px;

  .el-tag {
    margin: 5px;
  }
}
</style>
