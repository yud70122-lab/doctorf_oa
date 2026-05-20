<template>
  <!-- 患者信息管理 -->
  <div>
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="100px">
              <div class="flex-row just-between">
                <div>
                  <el-form-item label="患者姓名" prop="name">
                    <el-input
                      v-model="queryParams.name"
                      placeholder="请输入患者姓名"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者电话" prop="phone">
                    <el-input
                      v-model="queryParams.phone"
                      placeholder="请输入患者电话"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者身份证" prop="idCard">
                    <el-input
                      v-model="queryParams.idCard"
                      placeholder="请输入患者身份证"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="是否UP" prop="black">
                    <el-select
                      v-model="queryParams.black"
                      placeholder="请选择"
                      @keyup.enter="handleQuery"
                      style="width: 240px"
                    >
                      <el-option
                        v-for="item in option"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item label="是否新患者" prop="newPatient">
                    <el-select
                      v-model="queryParams.newPatient"
                      placeholder="请选择"
                      @keyup.enter="handleQuery"
                      style="width: 240px"
                    >
                      <el-option
                        v-for="item in option"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item label="备注内容" prop="remarkOther">
                    <el-input
                      v-model="queryParams.remarkOther"
                      placeholder="请输入备注内容"
                      clearable
                      style="width: 240px"
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <!-- <el-form-item label="是否三次爽约人员" prop="three" label-width="130px">
                    <el-select
                      v-model="queryParams.three"
                      placeholder="请选择"
                      @keyup.enter="handleQuery"
                      style="width: 240px"
                    >
                      <el-option
                        v-for="item in threeOption"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item> -->
                  <el-form-item label="部门" prop="deptId">
                    <el-select
                      v-model="queryParams.deptId"
                      placeholder="请选择"
                      @keyup.enter="handleQuery"
                      style="width: 240px"
                      clearable
                    >
                      <el-option
                        v-for="item in depOpt"
                        :key="item.deptId"
                        :label="item.deptName"
                        :value="item.deptId"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                  <el-form-item class="ml24">
                    <el-button @click="resetQuery">重置</el-button>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                  </el-form-item>
                </div>
              </div>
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
                  @click="handleAdd"
                  v-hasPermi="['dataManagement:patientInfo:add']"
                >
                  新增
                </el-button>
              </el-col>
              <!-- <el-col :span="1.5">
              <el-button
                type="success"
                plain
                icon="Edit"
                :disabled="single"
                @click="handleUpdate"
                v-hasPermi="['dataManagement:patientInfo:edit']"
                >修改</el-button
              >
            </el-col> -->
              <el-col :span="1.5">
                <el-button
                  type="danger"
                  plain
                  icon="Delete"
                  :disabled="multiple"
                  @click="handleDelete"
                  v-hasPermi="['dataManagement:patientInfo:remove']"
                  v-if="userStore.roles && userStore.roles.includes('filesDel')"
                >
                  删除
                </el-button>
              </el-col>
              <el-col :span="1.5">
                <el-button
                  type="warning"
                  plain
                  icon="Download"
                  @click="handleExport"
                  v-hasPermi="['dataManagement:patientInfo:export']"
                  v-if="userStore.roles && userStore.roles.includes('archivist')"
                >
                  导出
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
              <!-- <el-col :span="1.5">
                <el-button
                  type="danger"
                  plain
                  icon="Refresh"
                  @click="handleRefreshCache"
                  v-hasPermi="['dataManagement:patientInfo:remove']"
                  >刷新缓存</el-button
                >
              </el-col> -->
              <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table
              :data="typeList"
              @selection-change="handleSelectionChange"
              style="width: 100%"
              v-loading="loading"
            >
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column label="患者病历编号" align="center" min-width="160" fixed="left" prop="logNo" />
              <el-table-column label="病历类型" align="center" width="100" prop="logType">
                <template #default="scope">
                  <span>{{ logTypeMap[scope.row.logType] }}</span>
                </template>
              </el-table-column>
              <el-table-column label="患者姓名" align="center" width="120" prop="name" />
              <el-table-column label="年龄" align="center" min-width="80" prop="age" />
              <el-table-column label="是否三次爽约人员" align="center" min-width="160" prop="three">
                <template #default="scope">
                  <span>{{ scope.row.three == '1' ? '是' : '否' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="性别" align="center" width="120" prop="sex" />
              <el-table-column label="出生年月日" align="center" width="120" prop="born" />
              <el-table-column label="患者电话" align="center" prop="phone" width="120" :show-overflow-tooltip="true" />
              <el-table-column
                label="患者身份证"
                align="center"
                width="220"
                prop="idCard"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column label="是否UP" align="center" prop="black" width="120">
                <template #default="scope">
                  <span>{{ scope.row.black === '0' ? '否' : '是' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="是否新患者" align="center" width="120" prop="newPatient">
                <template #default="scope">
                  <span>{{ scope.row.newPatient === '0' ? '否' : '是' }}</span>
                </template>
              </el-table-column>
              <el-table-column label="会员类型" align="center" width="120" prop="vipType">
                <template #default="scope">
                  <span v-if="[0, '0'].includes(scope.row.vipType)">普通用户</span>
                  <span v-else-if="[1, '1'].includes(scope.row.vipType)">VIP</span>
                  <span v-else-if="[2, '2'].includes(scope.row.vipType)">VVIP</span>
                </template>
              </el-table-column>
              <el-table-column
                label="初始折扣"
                align="center"
                width="120"
                prop="initPoint"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="系统折扣"
                align="center"
                width="120"
                prop="systemPoint"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column label="备注" align="center" width="220" prop="remarkOther" />
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="400"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button
                    link
                    type="primary"
                    icon="Upload"
                    @click="handleImgUpload(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                  >
                    手动上传
                  </el-button>
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="handleUpdate(scope.row, '1')"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                    v-if="userStore.roles && userStore.roles.includes('archivist')"
                  >
                    修改
                  </el-button>
                  <el-button
                    link
                    type="primary"
                    icon="Delete"
                    @click="handleDelete(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:remove']"
                    v-if="userStore.roles && userStore.roles.includes('filesDel')"
                  >
                    删除
                  </el-button>
                  <el-button
                    link
                    type="primary"
                    icon="Document"
                    @click="handleUpdate(scope.row, '2')"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                  >
                    详情
                  </el-button>
                  <el-button
                    link
                    type="primary"
                    icon="Edit"
                    @click="hangdleJiben(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                  >
                    基本信息
                  </el-button>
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

      <!-- 添加或修改参数配置对话框 -->
      <el-dialog v-model="open" width="1200px" append-to-body :close-on-click-modal="false">
        <el-form ref="dataRef" :model="form" :rules="rules" label-width="120px">
          <el-card class="patient-title-box">
            <div class="patient-title">{{ title }}</div>
          </el-card>
          <el-card class="basic-information-box">
            <div class="basic-information-title">基本信息</div>
            <el-row class="basic-information">
              <el-col :span="8">
                <el-form-item label="姓名" prop="name" class="mr24">
                  <el-input v-model="form.name" placeholder="请输入患者姓名" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="性别" prop="sex" class="mr24">
                  <el-input v-model="form.sex" placeholder="请输入患者性别" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="身份证号"
                  prop="idCard"
                  :rules="[
                    {
                      required: form.reged !== '0',
                      message: '身份证号不能为空',
                      trigger: 'blur'
                    }
                  ]"
                >
                  <el-input
                    v-model="form.idCard"
                    placeholder="请输入身份证号"
                    @blur="changeName"
                    :disabled="isDetail"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row class="basic-information">
              <el-col :span="8">
                <el-form-item label="年龄" prop="age" class="mr24">
                  <el-input v-model="form.age" placeholder="请输入患者年龄" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="出生日期" prop="born">
                  <el-date-picker
                    clearable
                    v-model="form.born"
                    style="width: 240px"
                    type="date"
                    value-format="YYYY-MM-DD"
                    placeholder="请选择出生日期"
                    :disabled="isDetail"
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="手机号" prop="phone" class="mr24">
                  <el-input v-model="form.phone" placeholder="请输入患者手机号" :disabled="isDetail" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row class="basic-information">
              <!-- <el-col :span="8">
                <el-form-item label="首日日期" prop="firstDate" class="mr24">
                  <el-date-picker
                    clearable
                    v-model="form.firstDate"
                    style="width: 240px"
                    type="datetime"
                    value-format="YYYY-MM-DD"
                    placeholder="请选择创建时间"
                  ></el-date-picker>
                </el-form-item>
              </el-col> -->
              <el-col :span="8">
                <el-form-item label="病历类型" prop="logType" class="mr24">
                  <el-select clearable v-model="form.logType" placeholder="" :disabled="isDetail">
                    <el-option
                      v-for="(item, index) in logTypeList"
                      :key="index + 'huiyuan'"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="会员类型" prop="vipType" class="mr24">
                  <el-select clearable v-model="form.vipType" placeholder="" :disabled="isDetail">
                    <el-option
                      v-for="(item, index) in vipList"
                      :key="index + 'huiyuan'"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="部门" prop="deptId" label-width="130px">
                  <el-select
                    :disabled="isDetail"
                    v-model="form.deptId"
                    placeholder="请选择"
                    style="width: 240px"
                    clearable
                  >
                    <el-option
                      v-for="item in depOpt"
                      :key="item.deptId"
                      :label="item.deptName"
                      :value="item.deptId"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row class="basic-information">
              <el-col :span="8">
                <el-form-item label="职业" prop="career" class="mr24">
                  <el-input v-model="form.career" placeholder="请输入职业" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="患者来源" prop="whereFrom" class="mr24">
                  <el-input v-model="form.whereFrom" placeholder="请输入患者来源" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="挂号类别"
                  prop="logNo"
                  :rules="[
                    {
                      required: form.logNo !== '1',
                      message: '挂号类别不能为空',
                      trigger: 'blur'
                    }
                  ]"
                >
                  <el-select v-model="form.logNo" placeholder="请选择" :disabled="title !== '添加患者信息' || isDetail">
                    <el-option
                      v-for="item in optionTwo"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row class="basic-information">
              <el-col :span="8">
                <el-form-item label="初始折扣" prop="initPoint" class="mr24">
                  <el-input-number v-model="form.initPoint" placeholder="请输入" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="已有折扣" prop="pointed" class="mr24">
                  <el-input-number v-model="form.pointed" placeholder="请输入" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="是否已归档" prop="saved" class="mr24">
                  <el-select
                    v-model="form.saved"
                    placeholder="请选择"
                    :disabled="isDetail"
                    style="width: 240px"
                    clearable
                  >
                    <el-option
                      v-for="item in filedOpt"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row class="basic-information">
              <el-col :span="8">
                <el-form-item label="家庭住址" prop="address" class="mr24">
                  <el-input v-model="form.address" type="textarea" placeholder="请输入家庭住址" :disabled="isDetail" />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="备注" prop="remarkOther" class="mr24">
                  <el-input v-model="form.remarkOther" type="textarea" placeholder="请输入备注" :disabled="isDetail" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
          <el-card class="patient-title-box">
            <el-row class="family-member-title-box">
              <div class="family-member-title">家庭成员</div>
              <el-button @click="addMembers" :disabled="isDetail" class="family-member-btn">添加家庭成员</el-button>
            </el-row>
            <el-table :data="form.freleaseList" style="width: 100%">
              <el-table-column label="姓名" align="center" prop="name" :show-overflow-tooltip="true" />
              <el-table-column label="性别" align="center" prop="sex" :show-overflow-tooltip="true"></el-table-column>
              <el-table-column label="年龄" align="center" prop="age" :show-overflow-tooltip="true"></el-table-column>
              <el-table-column
                label="手机号"
                align="center"
                prop="phone"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column
                label="家庭住址"
                align="center"
                prop="address"
                :show-overflow-tooltip="true"
              ></el-table-column>
              <el-table-column label="与本人关系" align="center" prop="releaseTag" />
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="160"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button
                    link
                    type="primary"
                    :disabled="isDetail"
                    icon="Delete"
                    @click="handleMemberDelete(scope.row)"
                  >
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-card>
          <el-card class="patient-title-box">
            <el-row class="family-member-title-box">
              <div class="family-member-title">就诊记录</div>
            </el-row>
            <el-table :data="form.consultationRecord" style="width: 100%">
              <el-table-column label="患者姓名" align="center" min-width="180" prop="patientName" />
              <el-table-column label="就诊时间" align="center" min-width="180" prop="createTime" />
              <el-table-column label="病历编号" align="center" min-width="100" prop="regNo" />
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="220"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button :disabled="false" link type="primary" icon="" @click="handleDetail(scope.row)">
                    详情
                  </el-button>
                  <el-button
                    link
                    :disabled="isDetail"
                    type="primary"
                    icon="Edit"
                    @click="handleEdit(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                    v-if="userStore.roles && userStore.roles.includes('archivist')"
                  >
                    修改
                  </el-button>
                  <el-button
                    link
                    :disabled="isDetail"
                    type="primary"
                    icon="View"
                    @click="handleLog(scope.row)"
                    v-hasPermi="['dataManagement:patientInfo:edit']"
                  >
                    查看日志
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            <el-col style="padding-right: 8px">
              <pagination
                v-show="totalJzLog > 0"
                :total="totalJzLog"
                :pager-count="3"
                v-model:page="queryJzLogParams.pageNum"
                v-model:limit="queryJzLogParams.pageSize"
                @pagination="getDocList"
              />
            </el-col>
          </el-card>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" v-if="!isDetail" @click="submitForm">确 定</el-button>
            <el-button @click="cancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 添加家庭成员 -->
      <el-dialog
        v-model="jiatingOpen"
        width="600px"
        :title="'添加家庭成员'"
        append-to-body
        :close-on-click-modal="false"
      >
        <el-form :model="jiatingForm" label-width="110px">
          <el-card>
            <el-row>
              <el-form-item label="姓名" prop="name">
                <el-input v-model="jiatingForm.name" placeholder="请输入姓名" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="性别" prop="sex">
                <el-input v-model="jiatingForm.sex" placeholder="请输入性别" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="年龄" prop="age">
                <el-input v-model="jiatingForm.age" placeholder="请输入年龄" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="手机号" prop="phone">
                <el-input v-model="jiatingForm.phone" placeholder="请输入手机号" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="家庭住址" prop="address">
                <el-input v-model="jiatingForm.address" type="textarea" placeholder="请输入家庭住址" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="与本人关系" prop="releaseTag">
                <el-input v-model="jiatingForm.releaseTag" type="textarea" placeholder="请输入" />
              </el-form-item>
            </el-row>
          </el-card>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button type="primary" @click="addJiaTing">确 定</el-button>
            <el-button @click="jiatingCancel">取 消</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 就诊详情 -->
      <el-dialog title="就诊详情" v-model="showDetail" width="1200px" append-to-body :close-on-click-modal="false">
        <div id="printBox" class="detail-body">
          <!-- 电脑验光 -->
          <div class="tab-item" v-if="formData.computerRefraction">
            <el-card>
              <div class="card-title">电脑验光</div>
              <ComputerRefraction
                :isEdit="isEditFlag"
                ref="computerRefraction"
                :id="patientIdTemp"
                :data="formData.computerRefraction"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 角膜地形图 -->
          <div class="tab-item" v-if="formData.corneaTopography">
            <el-card>
              <div class="card-title">角膜地形图</div>
              <CorneaTopography
                ref="corneaTopography"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.corneaTopography"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 生物测量仪 -->
          <div class="tab-item" v-if="formData.biometricInstrument">
            <el-card>
              <div class="card-title">生物测量仪</div>
              <BiometricInstrument
                ref="biometricInstrument"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.biometricInstrument"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 内皮细胞检查 -->
          <div class="tab-item" v-if="formData.endothelial">
            <el-card>
              <div class="card-title">内皮细胞检查</div>
              <Endothelial
                ref="endothelial"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.endothelial"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- MRT检查 -->
          <div class="tab-item" v-if="formData.mrt">
            <el-card>
              <div class="card-title">MRT检查</div>
              <MRT
                ref="mrt"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.mrt"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 干眼检查 -->
          <div class="tab-item" v-if="formData.dryEyeTest">
            <el-card>
              <div class="card-title">干眼检查</div>
              <DryEyeTest
                ref="dryEyeTest"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.dryEyeTest"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 问诊单 -->
          <div class="tab-item" v-if="formData.consultationForm">
            <el-card>
              <div class="card-title">问诊单</div>
              <ConsultationForm
                ref="consultationForm"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.consultationForm"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 视力检查 -->
          <div class="tab-item" v-if="formData.visualInspect">
            <el-card>
              <div class="card-title">视力检查</div>
              <VisualInspect
                ref="visualInspect"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.visualInspect"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              ></VisualInspect>
            </el-card>
          </div>
          <!-- 主观前四项 -->
          <div class="tab-item" v-if="formData.subjectiveFour">
            <el-card>
              <div class="card-title">主观前四项</div>
              <SubjectiveFour
                ref="subjectiveFour"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.subjectiveFour"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 主观验光 -->
          <div class="tab-item" v-if="formData.subjectiveRefraction">
            <el-card>
              <div class="card-title">主观验光</div>
              <SubjectiveRefraction
                ref="subjectiveRefraction"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.subjectiveRefraction"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              ></SubjectiveRefraction>
            </el-card>
          </div>
          <!-- 检影 -->
          <div class="tab-item" v-if="formData.skiascopy">
            <el-card>
              <div class="card-title">检影</div>
              <Skiascopy
                ref="skiascopy"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.skiascopy"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 三项视功能检查 -->
          <div class="tab-item" v-if="formData.threecheck">
            <el-card>
              <div class="card-title">三项视功能检查</div>
              <Threecheck
                ref="threecheck"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.threecheck"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              ></Threecheck>
            </el-card>
          </div>
          <!-- 视功能检查 -->
          <div class="tab-item" v-if="formData.sightTestRoom">
            <el-card>
              <div class="card-title">视功能检查</div>
              <SightTestRoom
                ref="sightTestRoom"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.sightTestRoom"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 裂隙灯检查 -->
          <div class="tab-item" v-if="formData.slitLamp">
            <el-card>
              <div class="card-title">裂隙灯检查</div>
              <SlitLamp
                ref="slitLamp"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.slitLamp"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 眼压 -->
          <div class="tab-item" v-if="formData.iop">
            <el-card>
              <div class="card-title">眼压</div>
              <IOP
                ref="iop"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.iop"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 眼底检查 -->
          <div class="tab-item" v-if="formData.fundusTest">
            <el-card>
              <div class="card-title">眼底检查</div>
              <FundusTest
                ref="fundusTest"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.fundusTest"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 试戴 -->
          <div class="tab-item" v-if="formData.tryOn">
            <el-card>
              <div class="card-title">试戴</div>
              <TryOn
                ref="tryOn"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.tryOn"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上主观验光 -->
          <div class="tab-item" v-if="formData.upComputerRefraction">
            <el-card>
              <div class="card-title">角膜接触镜片上主观验光</div>
              <UpComputerRefraction
                ref="upComputerRefraction"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.upComputerRefraction"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上检影 -->
          <div class="tab-item" v-if="formData.upSubjectiveRefraction">
            <el-card>
              <div class="card-title">角膜接触镜片上检影</div>
              <UpSubjectiveRefraction
                ref="upSubjectiveRefraction"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.upSubjectiveRefraction"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 配适评估 -->
          <div class="tab-item" v-if="formData.adapterEstimate">
            <el-card>
              <div class="card-title">配适评估</div>
              <AdapterEstimate
                ref="adapterEstimate"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.adapterEstimate"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上电脑验光 -->
          <div class="tab-item" v-if="formData.upCorneaDianTopography">
            <el-card>
              <div class="card-title">角膜接触镜片上电脑验光</div>
              <UpCorneaDianTopography
                ref="upCorneaDianTopography"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.upCorneaDianTopography"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上角膜地形图 -->
          <div class="tab-item" v-if="formData.upCorneaTopography">
            <el-card>
              <div class="card-title">角膜接触镜片上角膜地形图</div>
              <UpCorneaTopography
                ref="upCorneaTopography"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.upCorneaTopography"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 知情同意书签字 -->
          <div class="tab-item" v-if="formData.writtenConsent">
            <el-card>
              <div class="card-title">知情同意书签字</div>
              <WrittenConsent
                ref="writtenConsent"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.writtenConsent"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 其他单据 -->
          <div class="tab-item" v-if="formData.documents">
            <el-card>
              <div class="card-title">其他单据</div>
              <Documents
                ref="documents"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.documents"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 取镜 -->
          <div class="tab-item" v-if="formData.glasses">
            <el-card>
              <div class="card-title">取镜</div>
              <Glasses
                ref="glasses"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.glasses"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 取片 -->
          <div class="tab-item" v-if="formData.sliceExtraction">
            <el-card>
              <div class="card-title">取片</div>
              <SliceExtraction
                ref="sliceExtraction"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.sliceExtraction"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>

          <!-- 视功能训练 -->
          <div class="tab-item" v-if="formData.train">
            <el-card>
              <div class="card-title">视功能训练</div>
              <Train
                ref="train"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.train"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>

          <div class="tab-item" v-if="formData.shouDongShangChuan">
            <el-card>
              <div class="card-title">手动上传</div>
              <ImgShoudong
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.shouDongShangChuan"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
          <!-- 视功能训练 -->
          <!-- <div class="tab-item" v-if="formData.visualFunctionTraining">
            <el-card>
              <div class="card-title">视功能训练</div>
              <VisualFunctionTraining
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.visualFunctionTraining"
                :showBtn="false"
              />
            </el-card>
          </div> -->
          <!-- 处理意见 -->
          <div class="tab-item" v-if="formData.handlingSuggestion">
            <el-card>
              <div class="card-title">处理意见</div>
              <HandlingSuggestion
                ref="handlingSuggestion"
                :isEdit="isEditFlag"
                :id="patientIdTemp"
                :data="formData.handlingSuggestion"
                :showBtn="isEditFlag"
                :showDoc="true"
                @update="editForm"
              />
            </el-card>
          </div>
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="showDetail = false">关 闭</el-button>
            <el-button type="primary" v-print="print">打 印</el-button>
            <!-- <el-button type="primary" @click="editForm">修 改</el-button> -->
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
    <!-- 上传 -->
    <el-dialog title="上传" v-model="uploadOpen" width="600px" append-to-body :close-on-click-modal="false">
      <div>
        <UploadFile ref="fileUpload" :modelValue="fileList" :limit="1000" :multiple="true" @uploadChange="onchange" />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="uploadCancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 图片上传 -->
    <el-dialog title="图片上传" v-model="uploadImgOpen" width="600px" append-to-body :close-on-click-modal="false">
      <div>
        <ImageUpload
          ref="fileUpload"
          :modelValue="imgFileList"
          :multiple="true"
          :limit="100"
          @uploadChange="onImgChange"
        />
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="uploadImgCancel">取 消</el-button>
          <el-button type="primary" @click="uploadImOk">确 定</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 查看日志 -->
    <el-dialog title="查看日志" v-model="showLog" width="1000px" append-to-body :close-on-click-modal="false">
      <div>
        <el-table :data="logList" style="width: 100%">
          <el-table-column label="被更新患者姓名" align="center" min-width="180" prop="patientName" />
          <el-table-column label="被更新患者电话" align="center" min-width="180" prop="patientPhone" />
          <el-table-column label="被更新患者证件号" align="center" min-width="180" prop="patientIdCard" />
          <el-table-column label="更新医生" min-width="160" align="center" prop="docName"></el-table-column>
          <el-table-column
            label="更新时间"
            align="center"
            min-width="160"
            prop="updateTime"
            :show-overflow-tooltip="true"
          ></el-table-column>
        </el-table>
        <pagination
          :total="logTotal"
          v-model:page="logObj.pageNum"
          v-model:limit="logObj.pageSize"
          @pagination="getLog"
        />
      </div>
    </el-dialog>
    <!-- 基本信息 -->
    <el-dialog
      class="jiben-xinxi-d"
      title="基本信息"
      v-model="showJiben"
      width="1380px"
      append-to-body
      :close-on-click-modal="false"
    >
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header"></div>
      </template>
      <Jibenxinxi
        :isEdit="isEditFlag"
        ref="jibenxinxi"
        :id="jiBenPId"
        :data="jiBenData.jibenxinxi"
        @update="updateFormActionJi"
      />
    </el-dialog>
  </div>
</template>

<script setup name="Patient">
import useDictStore from '@/store/modules/dict'
import {
  listPatient,
  getPatient,
  delPatient,
  addPatient,
  updatePatient,
  delPatientChengyuan,
  getSameByIdCardApi
} from '@/api/system/patient'
import { listVisit } from '@/api/system/visit'
import { visitRecordsApi, updateFormApi } from '@/api/system/form'
import useUserStore from '@/store/modules/user'
import icon_time from '/src/assets/icons/svg/time.svg'
import VisualInspect from '../../business/checkItem/components/tab-components/visualInspect.vue'
import SightTest from '../../business/checkItem/components/special-examination/sightTest.vue'
import SubjectiveFour from '../../business/checkItem/components/special-examination/subjectiveFour.vue'
import ComputerRefraction from '../../business/checkItem/components/special-examination/computerRefraction.vue'
import CorneaTopography from '../../business/checkItem/components/special-examination/corneaTopography.vue'
import BiometricInstrument from '../../business/checkItem/components/special-examination/biometricInstrument.vue'
import Endothelial from '../../business/checkItem/components/special-examination/endothelial.vue'
import MRT from '../../business/checkItem/components/special-examination/MRT.vue'
import DryEyeTest from '../../business/checkItem/components/special-examination/dryEyeTest.vue'
import FundusTest from '../../business/checkItem/components/special-examination/fundusTest.vue'
import IOP from '../../business/checkItem/components/special-examination/IOP.vue'
import UpComputerRefraction from '../../business/checkItem/components/special-examination/upComputerRefraction.vue'
import UpCorneaTopography from '../../business/checkItem/components/special-examination/upCorneaTopography.vue'
import UpCorneaDianTopography from '../../business/checkItem/components/special-examination/upCorneaDianTopography.vue'
import SightTestRoom from '../../business/checkItem/components/optometry-room/sightTestRoom.vue'
import Skiascopy from '../../business/checkItem/components/optometry-room/skiascopy.vue'
import VisualFunctionTest from '../../business/checkItem/components/optometry-room/visualFunctionTest.vue'
import SubjectiveFourRoom from '../../business/checkItem/components/optometry-room/subjectiveFourRoom.vue'
import SubjectiveRefraction from '../../business/checkItem/components/optometry-room/subjectiveRefraction.vue'
import TryOn from '../../business/checkItem/components/optometry-room/tryOn.vue'
import UpSubjectiveRefraction from '../../business/checkItem/components/optometry-room/upSubjectiveRefraction.vue'
import AdapterEstimate from '../../business/checkItem/components/optometry-room/adapterEstimate.vue'
import UpSkiascopy from '../../business/checkItem/components/optometry-room/upSkiascopy.vue'
import Glasses from '../../business/checkItem/components/optometry-room/glasses.vue'
import SlitLamp from '../../business/checkItem/components/consulting-room/slitLamp.vue'
import HandlingSuggestion from '../../business/checkItem/components/consulting-room/handlingSuggestion.vue'
import FundusTestRoom from '../../business/checkItem/components/consulting-room/fundusTestRoom.vue'
import TryOnRoom from '../../business/checkItem/components/dressing-room/tryOnRoom.vue'
import SliceExtraction from '../../business/checkItem/components/dressing-room/sliceExtraction.vue'
import Train from '../../business/checkItem/components/dressing-room/train.vue'
import WrittenConsent from '../../business/checkItem/components/advisory-room/writtenConsent.vue'
import Documents from '../../business/checkItem/components/offer-document/documents.vue'
import ImgShoudong from '../../business/checkItem/components/offer-document/imgShoudong.vue'
import Threecheck from '../../business/checkItem/components/optometry-room/threecheck.vue'
import VisualFunctionTraining from '../../business/checkItem/components/optometry-room/visualFunctionTraining.vue'
import ConsultationForm from '../../business/checkItem/components/consultation-form/ConsultationForm.vue'
import Jibenxinxi from '../../business/checkItem/components/tab-components/jibenxinxi.vue'
import { getDicts } from '@/api/system/dict/data'
import UploadFile from '@/components/FileUpload/index.vue'
import { addForm, updateForm, listForm } from '@/api/system/form'
import { formatFile } from '@/utils/index.js'
import { listWait, getInfoApi } from '@/api/system/wait'
import { logListApi } from '@/api/log/index'
import moment from 'moment'
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'
const userStore = useUserStore()

const { proxy } = getCurrentInstance()
const { sys_normal_disable } = proxy.useDict('sys_normal_disable')

const typeList = ref([])
const open = ref(false)
const loading = ref(true)
const showSearch = ref(true)
const ids = ref([])
const single = ref(true)
const multiple = ref(true)
const total = ref(0)
const title = ref('')
const dateRange = ref([])
const isDetail = ref(false)
const option = ref([
  {
    value: '0',
    label: '否'
  },
  {
    value: '1',
    label: '是'
  }
])

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    name: null,
    phone: null,
    idCard: null,
    black: null,
    newPatient: null,
    remarkOther: null,
    deptId: null
  },
  rules: {
    name: [{ required: true, message: '姓名不能为空', trigger: 'blur' }],
    sex: [{ required: true, message: '性别不能为空', trigger: 'blur' }],
    // idCard: [{ required: true, message: '身份证号不能为空', trigger: 'blur' }],
    age: [{ required: true, message: '年龄不能为空', trigger: 'blur' }],
    born: [{ required: true, message: '出生日期不能为空', trigger: 'blur' }],
    phone: [{ required: true, message: '手机号不能为空', trigger: 'blur' }]
    // logNo: [{ required: true, message: '挂号类别不能为空', trigger: 'blur' }]
  }
})
const threeOption = ref([
  { label: '否', value: '' },
  { label: '是', value: '1' }
])
const { queryParams, form, rules } = toRefs(data)
const jiatingOpen = ref(false)
const jiatingForm = ref({
  name: '',
  sex: '',
  age: '',
  phone: '',
  address: '',
  releaseTag: ''
})
const uploadOpen = ref(false)
const uploadImgOpen = ref(false)
const showDetail = ref(false)
const id = ref('')
const formData = ref({})
const vipList = ref([])
const logTypeList = ref([])
const logTypeMap = ref({})
const optionTwo = ref([])
const showJiben = ref(false)
const jiBenData = ref({})
const jiBenId = ref(null)
const jiBenPId = ref(null)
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
const fileList = ref([])
const imgFileList = ref([])
const patientInfo = ref({})
const visitIdStr = ref('')
const patientIdTemp = ref(null)
const depOpt = ref([])
const isEditFlag = ref(false)
const rowData = ref({})

const visualInspect = ref(null)
const subjectiveFour = ref(null)
const computerRefraction = ref(null)
const corneaTopography = ref(null)
const biometricInstrument = ref(null)
const endothelial = ref(null)
const mrt = ref(null)
const dryEyeTest = ref(null)
const fundusTest = ref(null)
const iop = ref(null)
const threecheck = ref(null)
const upCorneaTopography = ref(null)
const upCorneaDianTopography = ref(null)
const skiascopy = ref(null)
const sightTestRoom = ref(null)
const subjectiveRefraction = ref(null)
const tryOn = ref(null)
const upSubjectiveRefraction = ref(null)
const glasses = ref(null)
const slitLamp = ref(null)
const handlingSuggestion = ref(null)
const sliceExtraction = ref(null)
const train = ref(null)
const writtenConsent = ref(null)
const documents = ref(null)
const upComputerRefraction = ref(null)
const consultationForm = ref(null)
const adapterEstimate = ref(null)
const filedOpt = ref([
  {
    value: '否',
    label: '否'
  },
  {
    value: '是',
    label: '是'
  }
])
const idStr = ref(null)
const showLog = ref(false)
const logList = ref([])
const rowDataNew = ref({})
const logObj = ref({
  pageNum: 1,
  pageSize: 10
})
const logTotal = ref(0)
const jibenxinxi = ref(null)
const totalJzLog = ref(0)
const queryJzLogParams = ref({
  pageNum: 1,
  pageSize: 10
})
function hangdleJiben(data) {
  initFormJiben(data)
  patientInfo.value = data
  // getPatientInfoFun()
  isEditFlag.value = true
  showJiben.value = true
}
const initFormJiben = item => {
  loading.value = true
  jiBenPId.value = item.id
  listForm({ patientId: jiBenPId.value, type: 'jiBenXinXi' }).then(res => {
    loading.value = false
    if (res?.code === 200) {
      if (res.rows?.length > 0) {
        let obj = {}
        for (let i = 0, len = res.rows.length; i < len; i++) {
          let item = res.rows[i]
          if (item.formContent) {
            jiBenId.value = item.id
            obj = item.formContent || {}

            break
          } else {
            jiBenId.value = ''
          }
        }
        if (obj) {
          let objt = JSON.parse(obj) || {}
          jiBenData.value = objt
        } else {
          jiBenData.value = {}
        }
      } else {
        jiBenId.value = ''
        jiBenData.value = {}
      }
    }
  })
}
const updateFormActionJi = async e => {
  // if (!visitIdStr.value) {
  //   proxy.$modal.msgSuccess('问诊单ID不能为空。')
  // }
  const obj = jibenxinxi.value ? jibenxinxi.value.getDataFun() : {}

  loading.value = true
  if (jiBenId.value) {
    updateForm({
      id: jiBenId.value,
      regNo: patientInfo.value.logNo,
      patientId: patientInfo.value.id,
      patientName: patientInfo.value.name,
      patientPhone: patientInfo.value.phone,
      patientIdCard: patientInfo.value.idCard,
      docId: userStore.userId,
      room: '基本信息',
      formContent: JSON.stringify(obj),
      type: 'jiBenXinXi',
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
    }).then(resp => {
      loading.value = false
      initFormJiben(patientInfo.value)
      proxy.$modal.msgSuccess('更新成功')
    })
  } else {
    addForm({
      regNo: patientInfo.value.logNo,
      patientId: patientInfo.value.id,
      patientName: patientInfo.value.name,
      patientPhone: patientInfo.value.phone,
      patientIdCard: patientInfo.value.idCard,
      docId: userStore.userId,
      room: '基本信息',
      formContent: JSON.stringify(obj),
      type: 'jiBenXinXi',
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
    }).then(resp => {
      loading.value = false
      initFormJiben(patientInfo.value)
      proxy.$modal.msgSuccess('提交成功')
    })
  }
}
function handleLog(row) {
  showLog.value = true
  rowDataNew.value = row
  getLog()
}
function getLog() {
  let param = {
    pageNum: logObj.value.pageNum,
    pageSize: logObj.value.pageSize,
    patientId: rowDataNew.value.patientId,
    formId: rowDataNew.value.id
  }
  logListApi(param).then(res => {
    if (res?.code == 200) {
      logList.value = res.rows || []
      logTotal.value = res.total
    }
  })
}
function initSelecta() {
  depOpt.value = userStore.erjiDeptInfo
}
initSelecta()
async function changeName(e) {
  if (!form.value.idCard) {
    return
  }
  getInfoApi({ idCard: form.value.idCard }).then(res => {
    if (res && res.code === 200) {
      if (res.data) {
        form.value.born = res.data.born
        form.value.age = res.data.age
        form.value.sex = res.data.sex
      }
    }
  })
}

function onchange(val) {
  proxy.$modal.msgSuccess('上传成功')
  fileList.value = val
}
function onImgChange(val) {
  proxy.$modal.msgSuccess('上传成功')
  imgFileList.value = val
}
function uploadImgCancel() {
  uploadImgOpen.value = false
}
function uploadImOk() {
  const url = formatFile(imgFileList.value)
  let sq = {
    fileUrl: url,
    fileList: imgFileList.value
  }
  const contant = { shouDongShangChuan: sq }
  addForm({
    regNo: patientInfo.value.logNo,
    patientId: patientInfo.value.id,
    patientName: patientInfo.value.name,
    patientPhone: patientInfo.value.phone,
    patientIdCard: patientInfo.value.idCard,
    docId: userStore.userId,
    room: '手动上传',
    formContent: JSON.stringify(contant),
    formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
    visitId: visitIdStr.value,
    type: '手动上传'
  }).then(resp => {
    proxy.$modal.msgSuccess('提交成功')
  })
}
function uploadCancel() {
  uploadOpen.value = false
}

function initSelect() {
  getDicts('sys_register_two').then(res => {
    if (res && res.code === 200) {
      optionTwo.value = res.data
    }
  })
  getDicts('vip_list').then(res => {
    if (res && res.code === 200) {
      vipList.value = res.data
    }
  })
  getDicts('log_type_list').then(res => {
    if (res && res.code === 200) {
      logTypeList.value = res.data || []
      logTypeList.value.forEach(item => {
        logTypeMap.value[item.dictValue] = item.dictLabel
      })
    }
  })
}
initSelect()
function handleEdit(row) {
  patientIdTemp.value = row.patientId
  formData.value = {}
  rowData.value = row
  if (row.formContent) {
    formData.value = JSON.parse(row.formContent)
    if (formData.value.tryOn || formData.value.upComputerRefraction || formData.value.adapterEstimate) {
      formData.value.adapterEstimate = {
        ...formData.value.tryOn,
        ...formData.value.upComputerRefraction,
        ...formData.value.subjectiveRefraction,
        ...formData.value.adapterEstimate
      }
    }
  }
  isEditFlag.value = true
  showDetail.value = true
}
function handleDetail(row) {
  patientIdTemp.value = row.patientId
  formData.value = {}
  if (row.formContent) {
    formData.value = JSON.parse(row.formContent)
    if (formData.value.tryOn || formData.value.upComputerRefraction || formData.value.adapterEstimate) {
      formData.value.adapterEstimate = {
        ...formData.value.tryOn,
        ...formData.value.upComputerRefraction,
        ...formData.value.subjectiveRefraction,
        ...formData.value.adapterEstimate
      }
    }
  }
  isEditFlag.value = false
  showDetail.value = true
}
// 修改表单
function editForm() {
  const obj = visualInspect.value ? visualInspect.value.getDataFun() : {}
  const obj1 = subjectiveFour.value ? subjectiveFour.value.getDataFun() : {}
  const obj2 = computerRefraction.value ? computerRefraction.value.getDataFun() : {}
  const obj3 = corneaTopography.value ? corneaTopography.value.getDataFun() : {}
  const obj4 = biometricInstrument.value ? biometricInstrument.value.getDataFun() : {}
  const obj5 = endothelial.value ? endothelial.value.getDataFun() : {}
  const obj6 = mrt.value ? mrt.value.getDataFun() : {}
  const obj7 = dryEyeTest.value ? dryEyeTest.value.getDataFun() : {}
  const obj8 = fundusTest.value ? fundusTest.value.getDataFun() : {}
  const obj9 = iop.value ? iop.value.getDataFun() : {}
  const obj10 = threecheck.value ? threecheck.value.getDataFun() : {}
  const obj11 = upCorneaTopography.value ? upCorneaTopography.value.getDataFun() : {}
  const obj12 = upCorneaDianTopography.value ? upCorneaDianTopography.value.getDataFun() : {}
  const obj13 = skiascopy.value ? skiascopy.value.getDataFun() : {}
  const obj14 = sightTestRoom.value ? sightTestRoom.value.getDataFun() : {}
  const obj15 = subjectiveRefraction.value ? subjectiveRefraction.value.getDataFun() : {}
  const obj16 = tryOn.value ? tryOn.value.getDataFun() : {}
  const obj17 = upSubjectiveRefraction.value ? upSubjectiveRefraction.value.getDataFun() : {}
  const obj18 = glasses.value ? glasses.value.getDataFun() : {}
  const obj19 = slitLamp.value ? slitLamp.value.getDataFun() : {}
  const obj20 = handlingSuggestion.value ? handlingSuggestion.value.getDataFun() : {}
  const obj21 = sliceExtraction.value ? sliceExtraction.value.getDataFun() : {}
  const obj22 = train.value ? train.value.getDataFun() : {}
  const obj23 = writtenConsent.value ? writtenConsent.value.getDataFun() : {}
  const obj24 = documents.value ? documents.value.getDataFun() : {}
  const obj25 = upComputerRefraction.value ? upComputerRefraction.value.getDataFun() : {}
  const obj26 = consultationForm.value ? consultationForm.value.getDataFun() : {}
  const obj27 = adapterEstimate.value ? adapterEstimate.value.getDataFun() : {}
  let nObj = {
    ...obj,
    ...obj1,
    ...obj2,
    ...obj3,
    ...obj4,
    ...obj5,
    ...obj6,
    ...obj7,
    ...obj8,
    ...obj9,
    ...obj10,
    ...obj11,
    ...obj12,
    ...obj13,
    ...obj14,
    ...obj15,
    ...obj16,
    ...obj17,
    ...obj18,
    ...obj19,
    ...obj20,
    ...obj21,
    ...obj22,
    ...obj23,
    ...obj24,
    ...obj25,
    ...obj26,
    ...obj27
  }
  loading.value = true
  updateFormApi({
    id: rowData.value.id,
    regNo: rowData.value.regNo,
    patientId: rowData.value.patientId,
    patientName: rowData.value.patientName,
    patientPhone: rowData.value.patientPhone,
    patientIdCard: rowData.value.patientIdCard,
    docId: userStore.userId,
    room: userStore.deptInfo.deptName,
    formContent: JSON.stringify(nObj),
    visitId: rowData.value.visitId,
    type: '就诊记录修改'
  })
    .then(res => {
      loading.value = false
      if (res?.code == 200) {
        proxy.$modal.msgSuccess('修改成功')
      }
    })
    .catch(err => {
      loading.value = false
    })
}

// 问诊记录
const initVisitList = (id, flag) => {
  const params = {
    pageNum: queryJzLogParams.value.pageNum,
    pageSize: 100,
    patientId: id
  }
  visitRecordsApi(params).then(res => {
    if (res && res.code === 200) {
      form.value.consultationRecord = res.rows || []
    }
    open.value = true
    if (flag === '1') {
      title.value = '修改患者信息'
      isDetail.value = false
    } else {
      title.value = '查看详情'
      isDetail.value = true
    }
  })
}

// 添加家庭成员
function addJiaTing() {
  if (form.value.freleaseList && form.value.freleaseList.length) {
    form.value.freleaseList.push(jiatingForm.value)
  } else {
    form.value.freleaseList = []
    form.value.freleaseList.push(jiatingForm.value)
  }
  updatePatient(form.value).then(response => {
    proxy.$modal.msgSuccess('修改成功')
    getPatient(idStr.value).then(response => {
      form.value = response.data
      if (response?.data?.freleaseList && response.data.freleaseList.length > 0) {
        response.data.freleaseList = response.data.freleaseList.filter(item => {
          return item !== null
        })
      }
      form.value.freleaseList = response.data.freleaseList || []
      initVisitList(patientId, flag)
    })
    jiatingOpen.value = false
    jiatingForm.value = {
      name: '',
      sex: '',
      age: '',
      phone: '',
      address: '',
      releaseTag: ''
    }
  })
}
// 关闭添加家庭成员
function jiatingCancel() {
  jiatingOpen.value = false
}

function calculateAge(data) {
  // 校验身份证格式（18位数字或17位数字+X/x）
  if (!/^\d{17}[\dXx]$/.test(data.idCard)) {
    return data.age
  }

  // 提取出生年月日（YYYYMMDD格式）
  const birthStr = data.idCard.substring(6, 14);
  const birthYear = parseInt(birthStr.substring(0, 4));
  const birthMonth = parseInt(birthStr.substring(4, 6)) - 1; // 月份需-1适配Date对象
  const birthDay = parseInt(birthStr.substring(6, 8));

  // 获取当前日期
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const currentDay = now.getDate();

  // 计算基础年龄
  let age = currentYear - birthYear;

  // 未过生日时年龄减1
  if (currentMonth < birthMonth || 
      (currentMonth === birthMonth && currentDay < birthDay)) {
    age--;
  }

  return age;
}

/** 查询列表 */
function getList() {
  loading.value = true
  listPatient(proxy.addDateRange(queryParams.value)).then(response => {
    typeList.value = response.rows || []
    typeList.value.forEach(item => {
      item.age = calculateAge(item)
    })
    total.value = response.total
    loading.value = false
  })
}
/** 取消按钮 */
function cancel() {
  open.value = false
  reset()
}
/** 表单重置 */
function reset() {
  form.value = {
    id: null,
    name: null,
    phone: null,
    idCard: null,
    black: null,
    newPatient: null,
    delFlag: null,
    createBy: null,
    createTime: null,
    updateBy: null,
    updateTime: null,
    remarkOther: null,
    freleaseList: [],
    consultationRecord: []
  }
  proxy.resetForm('dataRef')
}
/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  dateRange.value = []
  proxy.resetForm('queryRef')
  handleQuery()
}
/** 新增按钮操作 */
function handleAdd() {
  reset()
  form.value.vipType = '0'
  form.value.saved = '否'
  open.value = true
  title.value = '添加患者信息'
}
/** 多选框选中数据 */
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id)
  single.value = selection.length != 1
  multiple.value = !selection.length
}
/** 修改按钮操作 */
function handleUpdate(row, flag) {
  reset()
  const patientId = row.id || ids.value
  idStr.value = row.id
  getPatient(patientId).then(response => {
    form.value = response.data
    changeName()
    if (response?.data?.freleaseList && response.data.freleaseList.length > 0) {
      response.data.freleaseList = response.data.freleaseList.filter(item => {
        return item !== null
      })
    }
    form.value.freleaseList = response.data.freleaseList || []
    initVisitList(patientId, flag)
  })
}

function checkIdCard() {
  return new Promise((resolve, reject) => {
    let checkFlag = false
    if (!form.value.idCard) {
      resolve(checkFlag)
    } else {
      getSameByIdCardApi(form.value.idCard).then(res => {
        if (res?.code == 200) {
          res.data?.length > 0 &&
            res.data.forEach(item => {
              if (item.name !== form.value.name || item.phone !== form.value.phone) {
                checkFlag = true
              }
            })
        }
        resolve(checkFlag)
      })
    }
  })
}

/** 提交按钮 */
async function submitForm() {
  const res = await checkIdCard()
  if (res) {
    ElMessageBox.confirm('有重复身份证号码确认是否提交？', '提示', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      type: 'warning'
    })
      .then(() => {
        proxy.$refs['dataRef'].validate(valid => {
          if (valid) {
            if (form.value.id != undefined) {
              updatePatient(form.value).then(response => {
                proxy.$modal.msgSuccess('修改成功')
                open.value = false
                getList()
              })
            } else {
              addPatient(form.value).then(response => {
                proxy.$modal.msgSuccess('新增成功')
                open.value = false
                getList()
              })
            }
          }
        })
      })
      .catch(() => {})
  } else {
    proxy.$refs['dataRef'].validate(valid => {
      if (valid) {
        if (form.value.id != undefined) {
          updatePatient(form.value).then(response => {
            proxy.$modal.msgSuccess('修改成功')
            open.value = false
            getList()
          })
        } else {
          addPatient(form.value).then(response => {
            proxy.$modal.msgSuccess('新增成功')
            open.value = false
            getList()
          })
        }
      }
    })
  }
}
/** 删除按钮操作 */
function handleDelete(row) {
  const patientId = row.id || ids.value
  proxy.$modal
    .confirm('是否确认删除患者信息编号为"' + patientId + '"的数据项？')
    .then(function () {
      return delPatient(patientId)
    })
    .then(() => {
      getList()
      proxy.$modal.msgSuccess('删除成功')
    })
    .catch(() => {})
}
/** 导出按钮操作 */
function handleExport() {
  proxy.download(
    'doc/patient/export',
    {
      ...queryParams.value
    },
    `patient_${new Date().getTime()}.xlsx`
  )
}
// 获取叫号患者信息
const getPatientInfoFun = () => {
  listWait({
    pageNum: 1,
    pageSize: 10,
    patientId: patientInfo.value.id
  }).then(res => {
    if (res && res.code === 200) {
      if (res.rows && res.rows.length > 0) {
        visitIdStr.value = res.rows[0].visitId
      } else {
        visitIdStr.value = ''
      }
    }
  })
}

function handleUpload() {
  uploadOpen.value = true
}
function handleImgUpload(row) {
  imgFileList.value = []
  patientInfo.value = row
  getPatientInfoFun()
  uploadImgOpen.value = true
}

/** 刷新缓存按钮操作 */
function handleRefreshCache() {
  refreshCache().then(() => {
    proxy.$modal.msgSuccess('刷新成功')
    useDictStore().cleanDict()
  })
}
// 添加家庭成员
function addMembers() {
  jiatingOpen.value = true
}
// 删除家庭成员
function handleMemberDelete(data) {
  let id = data.id
  delPatientChengyuan(id).then(res => {
    if (res?.code == 200) {
      getPatient(idStr.value).then(response => {
        form.value = response.data
        if (response?.data?.freleaseList && response.data.freleaseList.length > 0) {
          response.data.freleaseList = response.data.freleaseList.filter(item => {
            return item !== null
          })
        }

        form.value.freleaseList = response.data.freleaseList || []
        initVisitList(patientId, flag)
      })
      proxy.$modal.msgSuccess('删除成功')
    }
  })
  // data.delFlag = '2'
  // form.value.freleaseList.forEach((item, i) => {
  //   if (item.id === data.id) {
  //     form.value.freleaseList.splice(i, 1)
  //   }
  // })
}
getList()
</script>
<style lang="scss" scoped>
.patient-title-box {
  background: #e0e0e0;
  margin-bottom: 30px;
  :deep(.el-card__body) {
    padding: 0px !important;
  }
}
.patient-title {
  display: inline-block;
  height: 100%;
  font-weight: bolder;
  margin-left: 15px;
  padding: 15px 0px;
  border-bottom: 4px solid #009999;
}
.basic-information-box {
  margin-bottom: 30px;
  :deep(.el-card__body) {
    padding: 0px !important;
  }
}
.basic-information-title {
  margin-bottom: 15px;
  font-weight: bolder;
  padding: 15px 0px 15px 15px;
  background: #e0e0e0;
}
.basic-information {
  padding: 0 15px;
}
.family-member-title {
  font-weight: bolder;
  padding: 15px 0px 15px 15px;
  background: #e0e0e0;
}
.family-member-title-box {
  justify-content: space-between;
  align-items: center;
}
.family-member-btn {
  background: #009999;
  margin-right: 15px;
  color: #fff;
}
.tab-item {
  margin-top: 10px;
}
.card-title {
  font-size: 15px;
  font-weight: 600;
  padding: 10px 2px;
}
.detail-body {
  // max-height: 545px;
  overflow-y: auto;
}
</style>
