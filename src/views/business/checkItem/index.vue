<!--
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:08
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-04-15 09:52:50
 * @FilePath: \doctorf_oa\src\views\business\checkItem\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <section>
    <div v-if="!deptInfo.deptName">
      <el-card class="body-card">
        <el-row>
          <el-radio-group v-model="deptStr">
            <el-radio v-for="item in zhenshiArr" :label="item.deptName" :key="item.deptName" style="position: relative">
              <div class="item-text">诊室：{{ item.roomNum }} &nbsp;&nbsp;医生：{{ item.docNum }}</div>
              {{ item.deptName }}
            </el-radio>
          </el-radio-group>
        </el-row>
        <el-row class="btn-body">
          <el-button @click="handleOk" type="primary">确 定</el-button>
        </el-row>
      </el-card>
    </div>
    <!-- 检查项目 -->
    <div v-else class="app-container home flex-row" v-loading="loading">
      <el-col :span="18">
        <el-col class="card-box">
          <el-card class="font18 fontW600 btn" shadow="always">
            <div>就诊信息</div>
            <el-button @click="hangdleJiben" type="primary" :disabled="!isEdit">基本信息</el-button>
          </el-card>
        </el-col>
        <el-col>
          <div class="card-box">
            <!-- <div class="zhe-zhao" v-if="isEdit"></div> -->
            <el-card shadow="always" class="form-body">
              <el-row>
                <el-col :span="1" class="time-body">
                  <el-timeline>
                    <el-timeline-item
                      v-for="(item, index) in timeLineArr"
                      :key="index"
                      size="large"
                      :timestamp="item.key"
                      :hide-timestamp="true"
                      placement="top"
                      class="time-item"
                      @click="timeClick(item)"
                    >
                      <el-tooltip class="box-item" effect="dark" :content="item.key" placement="right">
                        <div class="time-icon-text"></div>
                      </el-tooltip>
                    </el-timeline-item>
                  </el-timeline>
                </el-col>
                <el-col :span="23">
                  <el-tabs v-model="activeTab" class="tabs-body" @tab-click="onChange">
                    <el-tab-pane v-for="item in tabArr" :key="item.key" :label="item.title" :name="item.name">
                      <template #label>
                        <div class="custom-tabs-label">
                          <span>{{ item.title }}</span>
                          <div class="check-tip" v-if="objKeys.includes(item.title)">
                            <!-- <el-icon color="#009999" :size="22" class="no-inherit">
                              <Select />
                            </el-icon> -->
                          </div>
                        </div>
                      </template>
                      <!-- 视力检查 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '视力检查' && (activeTab === 'visual_check' || activeTab === '视力检查')"
                      >
                        <VisualInspect
                          :isEdit="isEdit"
                          ref="visualInspect"
                          :id="id"
                          :data="formData.visualInspect"
                          @update="updateFormAction"
                        ></VisualInspect>
                      </div>
                      <!-- 主观前四项 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '主观前四项' && (activeTab === 'fourth' || activeTab === '主观前四项')"
                      >
                        <SubjectiveFour
                          :isEdit="isEdit"
                          ref="subjectiveFour"
                          :id="id"
                          :data="formData.subjectiveFour"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 电脑验光 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '电脑验光' && (activeTab === 'optometry' || activeTab === '电脑验光')"
                      >
                        <ComputerRefraction
                          :isEdit="isEdit"
                          ref="computerRefraction"
                          :id="id"
                          :data="formData.computerRefraction"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 角膜地形图 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '角膜地形图' && (activeTab === 'corneal_map' || activeTab === '角膜地形图')
                        "
                      >
                        <CorneaTopography
                          :isEdit="isEdit"
                          ref="corneaTopography"
                          :id="id"
                          :data="formData.corneaTopography"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 生物测量仪 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '生物测量仪' && (activeTab === 'organism_test' || activeTab === '生物测量仪')
                        "
                      >
                        <BiometricInstrument
                          :isEdit="isEdit"
                          ref="biometricInstrument"
                          :id="id"
                          :data="formData.biometricInstrument"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 内皮细胞检查 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '内皮细胞检查' && (activeTab === 'cell_check' || activeTab === '内皮细胞检查')
                        "
                      >
                        <Endothelial
                          :isEdit="isEdit"
                          ref="endothelial"
                          :id="id"
                          :data="formData.endothelial"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- MRT检查 -->
                      <div
                        class="tab-item"
                        v-if="item.title === 'MRT检查' && (activeTab === 'mrt_check' || activeTab === 'MRT检查')"
                      >
                        <MRT :isEdit="isEdit" ref="mrt" :id="id" :data="formData.mrt" @update="updateFormAction" />
                      </div>
                      <!-- 干眼检查 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '干眼检查' && (activeTab === 'dry_eye' || activeTab === '干眼检查')"
                      >
                        <DryEyeTest
                          :isEdit="isEdit"
                          ref="dryEyeTest"
                          :id="id"
                          :data="formData.dryEyeTest"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 眼底检查 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '眼底检查' && (activeTab === 'ground_eye' || activeTab === '眼底检查')"
                      >
                        <FundusTest
                          :isEdit="isEdit"
                          ref="fundusTest"
                          :id="id"
                          :data="formData.fundusTest"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 眼压 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '眼压' && (activeTab === 'pressure_eye' || activeTab === '眼压')"
                      >
                        <IOP :isEdit="isEdit" ref="iop" :id="id" :data="formData.iop" @update="updateFormAction" />
                      </div>
                      <!-- 三项视功能检查 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '三项视功能检查' &&
                          (activeTab === 'three_check' || activeTab === '三项视功能检查')
                        "
                      >
                        <Threecheck
                          :isEdit="isEdit"
                          ref="threecheck"
                          :id="id"
                          :data="formData.threecheck"
                          @update="updateFormAction"
                        ></Threecheck>
                      </div>
                      <!-- 角膜接触镜片上角膜地形图 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '角膜接触镜片上角膜地形图' &&
                          (activeTab === 'corneal_graph' || activeTab === '角膜接触镜片上角膜地形图')
                        "
                      >
                        <UpCorneaTopography
                          :isEdit="isEdit"
                          ref="upCorneaTopography"
                          :id="id"
                          :data="formData.upCorneaTopography"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 角膜接触镜片上电脑验光 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '角膜接触镜片上电脑验光' &&
                          (activeTab === 'touch_corneal' || activeTab === '角膜接触镜片上电脑验光')
                        "
                      >
                        <UpCorneaDianTopography
                          :isEdit="isEdit"
                          ref="upCorneaDianTopography"
                          :id="id"
                          :data="formData.upCorneaDianTopography"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 检影 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '检影' && (activeTab === 'picture_check' || activeTab === '检影')"
                      >
                        <Skiascopy
                          :isEdit="isEdit"
                          ref="skiascopy"
                          :id="id"
                          :data="formData.skiascopy"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 视功能检查 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '视功能检查' && (activeTab === 'vision_check' || activeTab === '视功能检查')
                        "
                      >
                        <SightTestRoom
                          :isEdit="isEdit"
                          ref="sightTestRoom"
                          :id="id"
                          :data="formData.sightTestRoom"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 主观验光 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '主观验光' &&
                          (activeTab === 'optometry_subjectivity' || activeTab === '主观验光')
                        "
                      >
                        <SubjectiveRefraction
                          :isEdit="isEdit"
                          ref="subjectiveRefraction"
                          :id="id"
                          :data="formData.subjectiveRefraction"
                          @update="updateFormAction"
                        ></SubjectiveRefraction>
                      </div>
                      <!-- 试戴 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '试戴' && (activeTab === 'try_wear' || activeTab === '试戴')"
                      >
                        <TryOn
                          :isEdit="isEdit && deptInfo.deptName !== '摘戴室'"
                          ref="tryOn"
                          :id="id"
                          :data="formData.tryOn"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 角膜接触镜片上检影 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '角膜接触镜片上检影' &&
                          (activeTab === 'photoscopy_corneal' || activeTab === '角膜接触镜片上检影')
                        "
                      >
                        <UpSubjectiveRefraction
                          :isEdit="isEdit"
                          ref="upSubjectiveRefraction"
                          :id="id"
                          :data="formData.upSubjectiveRefraction"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 取镜 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '取镜' && (activeTab === 'take_mirror' || activeTab === '取镜')"
                      >
                        <Glasses
                          :isEdit="isEdit"
                          ref="glasses"
                          :id="id"
                          :data="formData.glasses"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 裂隙灯检查 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '裂隙灯检查' && (activeTab === 'slit_check' || activeTab === '裂隙灯检查')"
                      >
                        <SlitLamp
                          :isEdit="isEdit"
                          ref="slitLamp"
                          :id="id"
                          :data="formData.slitLamp"
                          @ok="updateZhusu"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 处理意见 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '处理意见' && (activeTab === 'handling_opinions' || activeTab === '处理意见')
                        "
                      >
                        <HandlingSuggestion
                          :isEdit="isEdit"
                          ref="handlingSuggestion"
                          :id="id"
                          :data="formData.handlingSuggestion"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 取片 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '取片' && (activeTab === 'take_picture' || activeTab === '取片')"
                      >
                        <SliceExtraction
                          :isEdit="isEdit"
                          ref="sliceExtraction"
                          :id="id"
                          :data="formData.sliceExtraction"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 视功能训练 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '视功能训练' && (activeTab === 'vision_train' || activeTab === '视功能训练')
                        "
                      >
                        <Train
                          :isEdit="isEdit"
                          ref="train"
                          :id="id"
                          :data="formData.train"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 知情同意书签字 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '知情同意书签字' &&
                          (activeTab === 'Informed_bookmark' || activeTab === '知情同意书签字')
                        "
                      >
                        <WrittenConsent
                          :isEdit="isEdit"
                          ref="writtenConsent"
                          :id="id"
                          :data="formData.writtenConsent"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 其他单据 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '其他单据' && (activeTab === 'other' || activeTab === '其他单据')"
                      >
                        <Documents
                          :isEdit="isEdit"
                          ref="documents"
                          :id="id"
                          :data="formData.documents"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 角膜接触镜片上主观验光 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '角膜接触镜片上主观验光' &&
                          (activeTab === 'cornea_optometry' || activeTab === '角膜接触镜片上主观验光')
                        "
                      >
                        <UpComputerRefraction
                          :isEdit="isEdit"
                          ref="upComputerRefraction"
                          :id="id"
                          :data="formData.upComputerRefraction"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 问诊单 -->
                      <div
                        class="tab-item"
                        v-if="item.title === '问诊单' && (activeTab === 'ask_form' || activeTab === '问诊单')"
                      >
                        <ConsultationForm
                          :isEdit="isEdit"
                          ref="consultationForm"
                          :id="id"
                          :data="formData.consultationForm"
                          @update="updateFormAction"
                        />
                      </div>
                      <!-- 配适评估 -->
                      <div
                        class="tab-item"
                        v-if="
                          item.title === '配适评估' &&
                          (activeTab === 'adaptation_assessment' || activeTab === '配适评估')
                        "
                      >
                        <AdapterEstimate
                          :isEdit="isEdit"
                          ref="adapterEstimate"
                          :id="id"
                          :data="formData.adapterEstimate"
                          @update="updateFormAction"
                        />
                      </div>
                    </el-tab-pane>
                  </el-tabs>
                </el-col>
              </el-row>
            </el-card>
          </div>
        </el-col>
      </el-col>

      <!-- right -->
      <el-col :span="6">
        <el-col class="card-box">
          <el-card class="font18 fontW600" shadow="always">挂号列表</el-card>
        </el-col>
        <el-col class="card-box">
          <el-card class="update-log" shadow="always">
            <template v-slot:header>
              <div class="clearfix">
                <span class="font14">{{ '患者列表' }}</span>
              </div>
            </template>
            <div class="body" style="max-height: 300px; overflow-y: over" v-loading="patientLoading">
              <div v-for="(item, index) in patientList" :key="item.id">
                <div class="flex-row just-between text-center">
                  <div class="patient">{{ item.regNo }}号&nbsp;&nbsp;{{ item.label }}</div>
                  <div class="jiao-hao">
                    <el-button v-if="index < 6" @click="choosePatient(item)" style="height: 28px" link>叫号</el-button>
                    <el-button @click="onYizhu(item)" style="height: 28px" link>医嘱</el-button>
                    <el-button @click="back(item)" style="height: 28px" link>回退</el-button>
                  </div>
                </div>
                <el-divider v-if="index !== patientList.length - 1"></el-divider>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col class="card-box">
          <el-card class="update-log" shadow="always">
            <template v-slot:header>
              <div class="clearfix">
                <span class="font14">{{ '就诊信息' }}</span>
              </div>
            </template>
            <div class="body" style="max-height: 300px; overflow-y: over">
              <div v-for="(item, index) in patientData" :key="index + '22'">
                <div
                  :class="[{ active: item.isActive }, 'flex-row', 'just-between', 'text-center', 'xiao-shou']"
                  @click="handleHuanzhe(item)"
                >
                  <div class="patient">
                    {{ item.patientName }} &nbsp;&nbsp;{{ item.patientStatus === '1' ? '就诊中' : '已完成' }}
                    <el-button @click="onYizhu(item)" style="height: 28px" link>医嘱</el-button>
                  </div>
                </div>
                <el-divider v-if="index !== patientList.length - 1"></el-divider>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col class="card-box">
          <el-card class="update-log" shadow="always">
            <template v-slot:header>
              <div class="clearfix">
                <span class="font14">指派</span>
              </div>
            </template>
            <div class="body">
              <el-form label-position="right" :model="patientInfoa">
                <el-form-item label="" class="font14">
                  <el-cascader ref="deptIdCascader" :props="waitProps" v-model="docData"></el-cascader>
                </el-form-item>
                <el-form-item label="是否优先" prop="first" class="mr24">
                  <el-radio-group v-model="patientInfoa.first" class="ml-4">
                    <el-radio :label="1" size="large">是</el-radio>
                    <el-radio :label="0" size="large">否</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item label="医嘱" prop="assignContent" class="mr24">
                  <el-input
                    type="textarea"
                    placeholder=""
                    :rows="3"
                    v-model="patientInfoa.assignContent"
                    :autosize="{ minRows: 1, maxRows: 3 }"
                    show-word-limit
                    style="width: 220px"
                  ></el-input>
                </el-form-item>
              </el-form>
              <el-row class="card-btn">
                <el-button size="small" @click=";(docData = []), (docForm = {}), (patientInfoa = {})">重置</el-button>
                <el-button type="primary" size="small" @click="gotoAssign">指派</el-button>
                <el-button type="primary" size="small" @click="goEnd">完成</el-button>
                <el-button type="primary" size="small" @click="referral">转诊</el-button>
              </el-row>
            </div>
          </el-card>
        </el-col>
      </el-col>
    </div>
    <!-- 医嘱 -->
    <el-dialog title="医嘱" v-model="yizhuOpen" width="600px" append-to-body :close-on-click-modal="false">
      <el-table :data="yizhuList" style="width: 100%" v-loading="loading">
        <el-table-column label="医生" width="120" align="center" prop="yiSheng" />
        <el-table-column label="医嘱" min-width="220" align="center" prop="yiZhu" />
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="yiZhuCancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 就诊详情 -->
    <el-dialog title="就诊详情" v-model="showDetail" width="1200px" append-to-body :close-on-click-modal="false">
      <div id="printBox" class="detail-body">
        <!-- 电脑验光 -->
        <div class="tab-item" v-if="formDetail.computerRefraction">
          <el-card>
            <div class="card-title">电脑验光</div>
            <ComputerRefraction
              :isEdit="false"
              :data="formDetail.computerRefraction"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 角膜地形图 -->
        <div class="tab-item" v-if="formDetail.corneaTopography">
          <el-card>
            <div class="card-title">角膜地形图</div>
            <CorneaTopography :isEdit="false" :data="formDetail.corneaTopography" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 生物测量仪 -->
        <div class="tab-item" v-if="formDetail.biometricInstrument">
          <el-card>
            <div class="card-title">生物测量仪</div>
            <BiometricInstrument
              :isEdit="false"
              :id="id"
              :data="formDetail.biometricInstrument"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 内皮细胞检查 -->
        <div class="tab-item" v-if="formDetail.endothelial">
          <el-card>
            <div class="card-title">内皮细胞检查</div>
            <Endothelial :isEdit="false" :data="formDetail.endothelial" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- MRT检查 -->
        <div class="tab-item" v-if="formDetail.mrt">
          <el-card>
            <div class="card-title">MRT检查</div>
            <MRT :isEdit="false" :data="formDetail.mrt" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 干眼检查 -->
        <div class="tab-item" v-if="formDetail.dryEyeTest">
          <el-card>
            <div class="card-title">干眼检查</div>
            <DryEyeTest :isEdit="false" :data="formDetail.dryEyeTest" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 问诊单 -->
        <div class="tab-item" v-if="formDetail.consultationForm">
          <el-card>
            <div class="card-title">问诊单</div>
            <ConsultationForm :isEdit="false" :data="formData.consultationForm" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 视力检查 -->
        <div class="tab-item" v-if="formDetail.visualInspect">
          <el-card>
            <div class="card-title">视力检查</div>
            <VisualInspect
              :isEdit="false"
              :data="formDetail.visualInspect"
              :showBtn="false"
              :showDoc="true"
            ></VisualInspect>
          </el-card>
        </div>
        <!-- 主观前四项 -->
        <div class="tab-item" v-if="formDetail.subjectiveFour">
          <el-card>
            <div class="card-title">主观前四项</div>
            <SubjectiveFour :isEdit="false" :data="formDetail.subjectiveFour" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 主观验光 -->
        <div class="tab-item" v-if="formDetail.subjectiveRefraction">
          <el-card>
            <div class="card-title">主观验光</div>
            <SubjectiveRefraction
              :isEdit="false"
              :data="formDetail.subjectiveRefraction"
              :showBtn="false"
              :showDoc="true"
            ></SubjectiveRefraction>
          </el-card>
        </div>
        <!-- 检影 -->
        <div class="tab-item" v-if="formDetail.skiascopy">
          <el-card>
            <div class="card-title">检影</div>
            <Skiascopy :isEdit="false" :data="formDetail.skiascopy" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 三项视功能检查 -->
        <div class="tab-item" v-if="formDetail.threecheck">
          <el-card>
            <div class="card-title">三项视功能检查</div>
            <Threecheck :isEdit="false" :data="formDetail.threecheck" :showBtn="false" :showDoc="true"></Threecheck>
          </el-card>
        </div>
        <!-- 视功能检查 -->
        <div class="tab-item" v-if="formDetail.sightTestRoom">
          <el-card>
            <div class="card-title">视功能检查</div>
            <SightTestRoom :isEdit="false" :data="formDetail.sightTestRoom" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 裂隙灯检查 -->
        <div class="tab-item" v-if="formDetail.slitLamp">
          <el-card>
            <div class="card-title">裂隙灯检查</div>
            <SlitLamp :isEdit="false" :data="formDetail.slitLamp" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 眼压 -->
        <div class="tab-item" v-if="formDetail.iop">
          <el-card>
            <div class="card-title">眼压</div>
            <IOP :isEdit="false" :data="formDetail.iop" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 眼底检查 -->
        <div class="tab-item" v-if="formDetail.fundusTest">
          <el-card>
            <div class="card-title">眼底检查</div>
            <FundusTest :isEdit="false" :data="formDetail.fundusTest" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 试戴 -->
        <div class="tab-item" v-if="formDetail.tryOn">
          <el-card>
            <div class="card-title">试戴</div>
            <TryOn :isEdit="false" :data="formDetail.tryOn" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 角膜接触镜片上主观验光 -->
        <div class="tab-item" v-if="formDetail.upComputerRefraction">
          <el-card>
            <div class="card-title">角膜接触镜片上主观验光</div>
            <UpComputerRefraction
              :isEdit="false"
              :data="formDetail.upComputerRefraction"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 角膜接触镜片上检影 -->
        <div class="tab-item" v-if="formDetail.upSubjectiveRefraction">
          <el-card>
            <div class="card-title">角膜接触镜片上检影</div>
            <UpSubjectiveRefraction
              :isEdit="false"
              :data="formDetail.upSubjectiveRefraction"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 配适评估 -->
        <div class="tab-item" v-if="formDetail.adapterEstimate">
          <el-card>
            <div class="card-title">配适评估</div>
            <AdapterEstimate :isEdit="false" :data="formDetail.adapterEstimate" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 角膜接触镜片上电脑验光 -->
        <div class="tab-item" v-if="formDetail.upCorneaDianTopography">
          <el-card>
            <div class="card-title">角膜接触镜片上电脑验光</div>
            <upCorneaDianTopography
              :isEdit="false"
              :data="formDetail.upCorneaDianTopography"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 角膜接触镜片上角膜地形图 -->
        <div class="tab-item" v-if="formDetail.upCorneaTopography">
          <el-card>
            <div class="card-title">角膜接触镜片上角膜地形图</div>
            <UpCorneaTopography
              :isEdit="false"
              :data="formDetail.upCorneaTopography"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 知情同意书签字 -->
        <div class="tab-item" v-if="formDetail.writtenConsent">
          <el-card>
            <div class="card-title">知情同意书签字</div>
            <WrittenConsent :isEdit="false" :data="formDetail.writtenConsent" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 其他单据 -->
        <div class="tab-item" v-if="formDetail.documents">
          <el-card>
            <div class="card-title">其他单据</div>
            <Documents :isEdit="false" :data="formDetail.documents" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 取镜 -->
        <div class="tab-item" v-if="formDetail.glasses">
          <el-card>
            <div class="card-title">取镜</div>
            <Glasses :isEdit="false" :data="formDetail.glasses" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 取片 -->
        <div class="tab-item" v-if="formDetail.sliceExtraction">
          <el-card>
            <div class="card-title">取片</div>
            <SliceExtraction :isEdit="false" :data="formDetail.sliceExtraction" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 视功能训练 -->
        <div class="tab-item" v-if="formDetail.train">
          <el-card>
            <div class="card-title">视功能训练</div>
            <Train :isEdit="false" :data="formDetail.train" :showBtn="false" :showDoc="true" />
          </el-card>
        </div>
        <!-- 视功能训练 -->
        <div class="tab-item" v-if="formDetail.visualFunctionTraining">
          <VisualFunctionTraining
            :isEdit="false"
            :data="formData.visualFunctionTraining"
            :showBtn="false"
            :showDoc="true"
          />
        </div>
        <!-- 处理意见 -->
        <div class="tab-item" v-if="formDetail.handlingSuggestion">
          <el-card>
            <div class="card-title">处理意见</div>
            <handlingSuggestion
              :isEdit="false"
              :data="formDetail.handlingSuggestion"
              :showBtn="false"
              :showDoc="true"
            />
          </el-card>
        </div>
        <!-- 基础信息 -->
        <!-- <div class="tab-item" v-if="formDetail.jibenxinxi">
          <el-card>
            <div class="card-title">基础信息</div>
            <Jibenxinxi :isEdit="false" :data="jiBenData.jibenxinxi" :showBtn="false" :showDoc="true" />
          </el-card>
        </div> -->
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="close">关 闭</el-button>
        </div>
      </template>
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
        :isEdit="isEdit"
        ref="jibenxinxi"
        :id="id"
        :data="jiBenData.jibenxinxi"
        @update="updateFormActionJi"
      />
    </el-dialog>
    <el-backtop></el-backtop>
  </section>
</template>

<script setup name="Index">
import icon_time from '/src/assets/icons/svg/time.svg'
import SightTest from './components/special-examination/sightTest.vue'
import SubjectiveFour from './components/special-examination/subjectiveFour.vue'
import ComputerRefraction from './components/special-examination/computerRefraction.vue'
import CorneaTopography from './components/special-examination/corneaTopography.vue'
import BiometricInstrument from './components/special-examination/biometricInstrument.vue'
import Endothelial from './components/special-examination/endothelial.vue'
import MRT from './components/special-examination/MRT.vue'
import DryEyeTest from './components/special-examination/dryEyeTest.vue'
import FundusTest from './components/special-examination/fundusTest.vue'
import IOP from './components/special-examination/IOP.vue'
import UpComputerRefraction from './components/special-examination/upComputerRefraction.vue'
import UpCorneaTopography from './components/special-examination/upCorneaTopography.vue'
import UpCorneaDianTopography from './components/special-examination/upCorneaDianTopography.vue'
import SightTestRoom from './components/optometry-room/sightTestRoom.vue'
import Skiascopy from './components/optometry-room/skiascopy.vue'
import VisualFunctionTest from './components/optometry-room/visualFunctionTest.vue'
import SubjectiveFourRoom from './components/optometry-room/subjectiveFourRoom.vue'
import SubjectiveRefraction from './components/optometry-room/subjectiveRefraction.vue'
import TryOn from './components/optometry-room/tryOn.vue'
import UpSubjectiveRefraction from './components/optometry-room/upSubjectiveRefraction.vue'
import UpSkiascopy from './components/optometry-room/upSkiascopy.vue'
import Glasses from './components/optometry-room/glasses.vue'
import SlitLamp from './components/consulting-room/slitLamp.vue'
import HandlingSuggestion from './components/consulting-room/handlingSuggestion.vue'
import FundusTestRoom from './components/consulting-room/fundusTestRoom.vue'
import TryOnRoom from './components/dressing-room/tryOnRoom.vue'
import SliceExtraction from './components/dressing-room/sliceExtraction.vue'
import Train from './components/dressing-room/train.vue'
import WrittenConsent from './components/advisory-room/writtenConsent.vue'
import VisualFunctionTraining from './components/optometry-room/visualFunctionTraining.vue'
import Documents from './components/offer-document/documents.vue'
import Threecheck from './components/optometry-room/threecheck.vue'
import ConsultationForm from './components/consultation-form/ConsultationForm.vue'
import AdaptationAssessment from './components/adaptation-assessment/adaptationAssessment.vue'
import AdapterEstimate from './components/optometry-room/adapterEstimate.vue'
import Jibenxinxi from './components/tab-components/jibenxinxi.vue'

import { listPatient, getPatient, getRenshuApi } from '@/api/system/patient'
import { addWait, listWait, listWaitAll, referralApi, backApi } from '@/api/system/wait'
import moment from 'moment'
import useUserStore from '@/store/modules/user'
import useAppStore from '@/store/modules/app'
import VisualInspect from './components/tab-components/visualInspect.vue'
import { listUser, deptTreeSelect } from '@/api/system/user'
import { listForm, getForm, delForm, addForm, updateForm } from '@/api/system/form'
import { callWait } from '../../../api/system/wait'
import useSettingsStore from '@/store/modules/settings'
import { listVisit } from '@/api/system/visit'
import { getSettingListApi } from '@/api/system/settingApi'
import { getDicts } from '@/api/system/dict/data'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import SockJS from 'sockjs-client'
import Stomp from 'stompjs'
import { onMounted } from 'vue'
const router = useRouter()
const { proxy } = getCurrentInstance()
const settingsStore = useSettingsStore()
const userStore = useUserStore()
const appStore = useAppStore()

const id = ref('')
const formData = ref({})
const docData = ref([])
const docForm = ref({})
const patientInfo = ref({})
const patientInfoa = ref({
  first: 0,
  assignContent: ''
})

const patientList = ref([])
const activeTab = ref('') // 诊室tab
const tabArr = ref([]) // 时间轴
const timeLineArr = ref([])
const checkList = ref([])
const checkMap = ref({}) // 检查项映射关系
const patientData = ref([]) // 患者信息
const deptIdCascader = ref(null)
const isEdit = ref(false)
const visitIdStr = ref('')
// const isJIohao = ref(false)
const yizhuOpen = ref(false)
const yizhuList = ref([])
const formId = ref(null)
const tMap = ref({
  visualInspect: '视力检查',
  subjectiveFour: '主观前四项',
  computerRefraction: '电脑验光',
  corneaTopography: '角膜地形图',
  biometricInstrument: '生物测量仪',
  endothelial: '内皮细胞检查',
  mrt: 'MRT检查',
  dryEyeTest: '干眼检查',
  fundusTest: '眼底检查',
  iop: '眼压',
  threecheck: '三项视功能检查',
  upCorneaTopography: '角膜接触镜片上角膜地形图',
  upCorneaDianTopography: '角膜接触镜片上电脑验光',
  skiascopy: '检影',
  sightTestRoom: '视功能检查',
  subjectiveRefraction: '主观验光',
  tryOn: '试戴',
  upSubjectiveRefraction: '角膜接触镜片上检影',
  glasses: '取镜',
  slitLamp: '裂隙灯检查',
  handlingSuggestion: '处理意见',
  sliceExtraction: '取片',
  train: '视功能训练',
  writtenConsent: '知情同意书签字',
  documents: '其他单据',
  upComputerRefraction: '角膜接触镜片上主观验光',
  consultationForm: '问诊单',
  adapterEstimate: '配适评估',
  jibenxinxi: '基础信息'
})
const objKeys = ref([])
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
const jibenxinxi = ref(null)
const oldObj = ref({})
const deptStr = ref('')
const deptInfo = ref({})
const showDetail = ref(false)
const formDetail = ref({})
const loading = ref(false)
const zhenshiArr = ref([])
const remarkStr = ref(null)
const showJiben = ref(false)
const jiBenData = ref({})
const jiBenId = ref(null)
const patientLoading = ref(false)
function getRenshu() {
  zhenshiArr.value = []
  getRenshuApi().then(res => {
    if (res?.code == 200) {
      zhenshiArr.value = res?.user?.depts || []
    }
  })
}
getRenshu()
function initSelect() {
  getDicts('f_form').then(res => {
    if (res && res.code === 200) {
      res.data &&
        res.data.forEach(item => {
          checkMap.value[item.dictValue] = item.dictLabel
        })
      initSettingList()
    }
  })
}

// 初始化时间轴
const initVisitList = data => {
  loading.value = true
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).add(1, 'days').format('YYYY-MM-DD')
  listVisit({ patientId: data.patientId, pageNum: 1, pageSize: 999 }).then(res => {
    loading.value = false
    if (res?.code === 200) {
      let arr = []
      if (res.rows?.length > 0) {
        let oldTime = ''
        res.rows.forEach(item => {
          let formArr = [],
            obj = {}
          res.rows.forEach(subItem => {
            if (item.visitTime.slice(0, 10) === subItem.visitTime.slice(0, 10)) {
              if (subItem.fformList && subItem.fformList.length) {
                if (subItem.fformList[0].formContent) {
                  formArr.push(subItem.fformList[0].formContent)
                }
              }
            }
          })
          if (formArr && formArr.length > 0) {
            obj = JSON.parse(formArr[0])
            if (obj.tryOn || obj.upComputerRefraction || obj.adapterEstimate) {
              obj.adapterEstimate = {
                ...obj.adapterEstimate,
                ...obj.tryOn,
                ...obj.upComputerRefraction
              }
            }
            if (item.visitTime.slice(0, 10) !== oldTime) {
              arr.push({ key: item.visitTime, value: obj })
            }
          }

          oldTime = item.visitTime.slice(0, 10)
        })
      }
      timeLineArr.value = arr
    }
  })
}

function close() {
  showDetail.value = false
  formDetail.value = {}
}

// 初始化检查项
const initSettingList = data => {
  loading.value = true
  checkList.value = []
  tabArr.value = []
  getSettingListApi({ room: userStore.deptInfo.deptName }).then(res => {
    loading.value = false
    if (res && res.code === 200) {
      activeTab.value = res?.rows[0]?.formType
      res.rows.forEach(element => {
        checkList.value.push(element.room)
        tabArr.value.push({ title: element.formType, name: element.formType, key: element.id })
      })
    }
  })
}

// 获取叫号患者信息
const getPatientInfo = data => {
  loading.value = true
  listWait({
    pageNum: 1,
    pageSize: 10,
    patientStatus: '1',
    regNo: data.regNo,
    patientId: data.patientId,
    receptionDocId: userStore.userId,
    room: userStore.deptInfo.deptName
  }).then(res => {
    loading.value = false
    if (res && res.code === 200) {
      if (res.rows && res.rows.length > 0) {
        isEdit.value = true
        visitIdStr.value = res.rows[0].visitId
        patientInfo.value = res.rows[0]
        getPatientInfoFun()
      } else {
        patientData.value = []
        id.value = ''
        patientInfo.value = {}
        formData.value = {}
        oldObj.value = {}
        isEdit.value = false
      }
    }
  })
}

// 获取叫号患者信息
const getPatientInfoFun = data => {
  loading.value = true
  listWait({
    pageNum: 1,
    pageSize: 999,
    patientStatus: '1',
    receptionDocId: userStore.userId,
    room: userStore.deptInfo.deptName
  }).then(res => {
    loading.value = false
    if (res && res.code === 200) {
      if (res.rows && res.rows.length > 0) {
        objKeys.value = []
        isEdit.value = true
        patientData.value = res.rows
        if (JSON.stringify(patientInfo.value) === '{}' || !patientInfo.value) {
          visitIdStr.value = res.rows[0].visitId
          patientInfo.value = res.rows[0]

          patientData.value[0].isActive = true
        } else {
          if (patientData.value && patientData.value.length) {
            patientData.value.forEach(item => {
              if (item.id === patientInfo.value.id) {
                item.isActive = true
              }
            })
          }
        }
        initForm(patientInfo.value)
        initFormJiben(patientInfo.value)
        initVisitList(patientInfo.value)
      } else {
        patientData.value = []
        id.value = ''
        patientInfo.value = {}
        formData.value = {}
        oldObj.value = {}
        isEdit.value = false
        objKeys.value = []
      }
    }
  })
}

// 选择患者
function handleHuanzhe(data) {
  patientInfo.value = data
  visitIdStr.value = data.visitId
  formId.value = ''
  remarkStr.value = ''
  if (patientData.value && patientData.value.length) {
    patientData.value.forEach(item => {
      if (item.id === data.id) {
        item.isActive = true
        initForm(patientInfo.value)
        initFormJiben(patientInfo.value)
        initVisitList(patientInfo.value)
      } else {
        item.isActive = false
      }
    })
  }
}

// 关闭菜单
function toggleSideBar() {
  appStore.toggleSideBar()
}

// 患者列表
const getWaitList = () => {
  patientLoading.value = true
  listWaitAll({
    pageNum: 1,
    pageSize: 999,
    patientStatus: '0',
    room: userStore.deptInfo.deptName,
    waitTime: moment(new Date()).format('YYYY-MM-DD')
  })
    .then(res => {
      patientLoading.value = false
      patientList.value = res.rows.map(el => ({
        ...el,
        label: el.patientName,
        value: el.patientId
      }))
    })
    .catch(err => {
      patientLoading.value = false
    })
}

onMounted(() => {
  initWebsocket()
})
const initWebsocket = () => {
  // 链接websocket
  let socket = new SockJS('http://47.93.58.109:9527/socket-js-stomp')
  // let socket = new SockJS('http://8.140.253.179:9527/socket-js-stomp')
  let stompClient = Stomp.over(socket)
  const headers = {
    'user-type': 'doc_ui',
    'user-id': 1
  }
  stompClient.connect(headers, {}, function (frame) {
    stompClient.subscribe('/topic/call', function (message) {
      getWaitList()
    })
    stompClient.subscribe('/topic/dispatch', function (message) {
      getWaitList()
    })
  })
}
watch(
  () => settingsStore.dispatchState,
  () => {
    getWaitList()
  }
)

// 转诊
function referral() {
  if (docData.value.length === 0) {
    proxy.$modal.msgError('未选择科室及医生！')
    return
  }
  if (docData.value.length < 2) {
    patientInfo.value.receptionDocId = null
    patientInfo.value.receptionDocName = ''
  } else {
    patientInfo.value.receptionDocId = docData.value[docData.value.length - 1]
  }
  patientInfo.value.waitTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
  let param = {
    ...patientInfo.value,
    ...patientInfoa.value,
    receptionDocId: patientInfo.value.receptionDocId,
    room: docData.value[0]
  }
  if (!patientInfoa.value.assignContent) {
    param.assignContent = ''
  } else {
    param.assignContent = patientInfoa.value.assignContent
  }
  loading.value = true
  referralApi(param)
    .then(response => {
      loading.value = false
      patientData.value = []
      id.value = ''
      patientInfo.value = {}
      formData.value = {}
      oldObj.value = {}
      isEdit.value = false
      docData.value = []
      docForm.value = {}
      objKeys.value = []
      patientInfoa.value = {}
      proxy.$modal.msgSuccess('转诊成功')

      getPatientInfoFun({})
    })
    .catch(err => {
      loading.value = false
    })
}

// 回退
function back(data) {
  loading.value = true
  let param = {
    id: data.id
  }
  backApi(param)
    .then(response => {
      loading.value = false
      patientData.value = []
      id.value = ''
      patientInfo.value = {}
      formData.value = {}
      oldObj.value = {}
      isEdit.value = false
      docData.value = []
      docForm.value = {}
      objKeys.value = []
      patientInfoa.value = {}
      proxy.$modal.msgSuccess('回退成功')
      getWaitList()
      getPatientInfoFun({})
    })
    .catch(err => {
      loading.value = false
    })
}

async function gotoAssign() {
  await updateFormActiona(true)

  if (docData.value.length === 0) {
    proxy.$modal.msgError('未选择科室及医生！')
    return
  }
  if (docData.value.length < 2) {
    patientInfo.value.receptionDocId = null
    patientInfo.value.receptionDocName = ''
  } else {
    patientInfo.value.receptionDocId = docData.value[docData.value.length - 1]
  }
  patientInfo.value.waitTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
  let param = {
    ...patientInfo.value,
    ...patientInfoa.value,
    receptionDocId: patientInfo.value.receptionDocId,
    room: docData.value[0]
  }
  if (!patientInfoa.value.assignContent) {
    param.assignContent = ''
  } else {
    param.assignContent = patientInfoa.value.assignContent
  }
  loading.value = true
  addWait(param).then(response => {
    loading.value = false
    patientData.value = []
    id.value = ''
    patientInfo.value = {}
    formData.value = {}
    oldObj.value = {}
    isEdit.value = false
    docData.value = []
    docForm.value = {}
    objKeys.value = []
    patientInfoa.value = {}
    proxy.$modal.msgSuccess('指派成功')

    getPatientInfoFun({})
  })
}
async function goEnd() {
  await updateFormActiona(true)
  ElMessageBox.confirm('您未设置该患者预约时间，是否跳转设置？', '提示', {
    confirmButtonText: '继续完成',
    cancelButtonText: '设置预约',
    type: 'warning'
  })
    .then(() => {
      loading.value = true
      patientInfo.value.waitTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
      addWait({
        ...patientInfo.value,
        assignDocId: docData.value[1],
        room: '结束'
      }).then(response => {
        loading.value = false
        id.value = ''
        patientInfo.value = {}
        formData.value = {}
        oldObj.value = {}
        isEdit.value = false
        docData.value = []
        docForm.value = {}
        objKeys.value = []
        patientInfoa.value = {}
        proxy.$modal.msgSuccess('已完成')
        getPatientInfoFun({})
        getWaitList()
      })
    })
    .catch(() => {
      loading.value = true
      patientInfo.value.waitTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
      addWait({
        ...patientInfo.value,
        assignDocId: docData.value[1],
        room: '结束'
      }).then(response => {
        loading.value = false
        router.push({
          path: 'appointment',
          query: {
            isHandel: '1',
            patientId: patientInfo.value.patientId,
            patientName: patientInfo.value.patientName,
            patientPhone: patientInfo.value.patientPhone,
            patientIdCard: patientInfo.value.patientIdCard
          }
        })
      })
    })
}
const onChange = () => {
  if (!id.value) {
    return
  }
  loading.value = true
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).add(1, 'days').format('YYYY-MM-DD')
  listVisit({ patientId: id.value, start: startDate, end: endDate }).then(res => {
    loading.value = false
    formData.value = {}
    oldObj.value = {}
    if (res?.code === 200) {
      if (res.rows?.length > 0) {
        let list = []
        for (let i = 0, len = res.rows.length; i < len; i++) {
          let item = res.rows[i]
          if (item.fformList && item.fformList.length > 0) {
            list = item.fformList || []

            break
          }
        }
        if (list?.length > 0) {
          let n = list[0]
          if (n.formContent) {
            let obj = JSON.parse(n.formContent)
            formData.value = { ...formData.value, ...obj }
            if (formData.value.tryOn || formData.value.upComputerRefraction || formData.value.adapterEstimate) {
              formData.value.adapterEstimate = {
                ...formData.value.adapterEstimate,
                ...formData.value.tryOn,
                ...formData.value.upComputerRefraction
              }
            }

            oldObj.value = JSON.parse(n.formContent) || {}
          }
        }
      }
    }
  })
}
const initForm = item => {
  loading.value = true
  id.value = item.patientId
  patientInfo.value = item
  docData.value = []
  docForm.value = {}
  objKeys.value = []
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).add(1, 'days').format('YYYY-MM-DD')
  listVisit({ patientId: id.value, start: startDate, end: endDate }).then(res => {
    loading.value = false
    formData.value = {}
    oldObj.value = {}
    if (res?.code === 200) {
      if (res.rows?.length > 0) {
        let list = []
        for (let i = 0, len = res.rows.length; i < len; i++) {
          let item = res.rows[i]
          if (item.fformList && item.fformList.length > 0) {
            list = item.fformList || []

            break
          }
        }
        if (list?.length > 0) {
          let n = list[0]
          if (n.formContent) {
            if (res?.rows[0]?.fformList?.length) {
              formId.value = res?.rows[0]?.fformList[0].id || ''
            } else {
              formId.value = ''
            }
            let obj = JSON.parse(n.formContent) || {}
            oldObj.value = JSON.parse(n.formContent) || {}
            formData.value = { ...formData.value, ...obj }
            if (formData.value.tryOn || formData.value.upComputerRefraction || formData.value.adapterEstimate) {
              formData.value.adapterEstimate = {
                ...formData.value.adapterEstimate,
                ...formData.value.tryOn,
                ...formData.value.upComputerRefraction
              }
            }
            let arr = Object.keys(formData.value) || []
            arr.forEach(k => {
              if (tMap.value[k]) {
                objKeys.value.push(tMap.value[k])
              }
            })
          } else {
            objKeys.value = []
            formData.value = {}
          }
        } else {
          objKeys.value = []
          formData.value = {}
        }
      } else {
        formData.value = {}
      }
    }
  })
}

function yiZhuCancel() {
  yizhuOpen.value = false
}
// 查看医嘱
const onYizhu = item => {
  yizhuOpen.value = true
  let arr = []
  if (item.assignContent) {
    arr = item.assignContent.split(';')
  }
  let arrNew = []
  arr.forEach(el => {
    if (el?.length > 0) {
      let index = el.indexOf(':')
      arrNew.push({ yiSheng: el.slice(0, index), yiZhu: el.slice(index + 1) })
    }
  })
  yizhuList.value = arrNew
}

const choosePatient = item => {
  id.value = item.patientId
  docData.value = []
  docForm.value = {}
  formId.value = ''
  remarkStr.value = ''
  item.waitTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
  loading.value = true
  callWait(item).then(resp => {
    loading.value = false
    if (resp && resp.code === 200) {
      visitIdStr.value = resp.data
      getWaitList()
      getPatientInfo(item)
    }
  })
}
const updateFormActiona = async e => {
  if (!visitIdStr.value) {
    proxy.$modal.msgSuccess('问诊单ID不能为空。')
  }
  const { patientId, patientName, assignDocId: docId, patientPhone, room, patientIdCard } = patientInfo.value
  const obj = visualInspect.value && visualInspect.value.length > 0 ? visualInspect.value[0].getDataFun() : {}
  const obj1 = subjectiveFour.value && subjectiveFour.value.length > 0 ? subjectiveFour.value[0].getDataFun() : {}
  const obj2 =
    computerRefraction.value && computerRefraction.value.length > 0 ? computerRefraction.value[0].getDataFun() : {}
  const obj3 = corneaTopography.value && corneaTopography.value.length > 0 ? corneaTopography.value[0].getDataFun() : {}
  const obj4 =
    biometricInstrument.value && biometricInstrument.value.length > 0 ? biometricInstrument.value[0].getDataFun() : {}
  const obj5 = endothelial.value && endothelial.value.length > 0 ? endothelial.value[0].getDataFun() : {}
  const obj6 = mrt.value && mrt.value.length > 0 ? mrt.value[0].getDataFun() : {}
  const obj7 = dryEyeTest.value && dryEyeTest.value.length > 0 ? dryEyeTest.value[0].getDataFun() : {}
  const obj8 = fundusTest.value && fundusTest.value.length > 0 ? fundusTest.value[0].getDataFun() : {}
  const obj9 = iop.value && iop.value.length > 0 ? iop.value[0].getDataFun() : {}
  const obj10 = threecheck.value && threecheck.value.length > 0 ? threecheck.value[0].getDataFun() : {}
  const obj11 =
    upCorneaTopography.value && upCorneaTopography.value.length > 0 ? upCorneaTopography.value[0].getDataFun() : {}
  const obj12 =
    upCorneaDianTopography.value && upCorneaDianTopography.value.length > 0
      ? upCorneaDianTopography.value[0].getDataFun()
      : {}
  const obj13 = skiascopy.value && skiascopy.value.length > 0 ? skiascopy.value[0].getDataFun() : {}
  const obj14 = sightTestRoom.value && sightTestRoom.value.length > 0 ? sightTestRoom.value[0].getDataFun() : {}
  const obj15 =
    subjectiveRefraction.value && subjectiveRefraction.value.length > 0
      ? subjectiveRefraction.value[0].getDataFun()
      : {}
  const obj16 = tryOn.value && tryOn.value.length > 0 ? tryOn.value[0].getDataFun() : {}
  const obj17 =
    upSubjectiveRefraction.value && upSubjectiveRefraction.value.length > 0
      ? upSubjectiveRefraction.value[0].getDataFun()
      : {}
  const obj18 = glasses.value && glasses.value.length > 0 ? glasses.value[0].getDataFun() : {}
  const obj19 = slitLamp.value && slitLamp.value.length > 0 ? slitLamp.value[0].getDataFun() : {}
  const obj20 =
    handlingSuggestion.value && handlingSuggestion.value.length > 0 ? handlingSuggestion.value[0].getDataFun() : {}
  const obj21 = sliceExtraction.value && sliceExtraction.value.length > 0 ? sliceExtraction.value[0].getDataFun() : {}
  const obj22 = train.value && train.value.length > 0 ? train.value[0].getDataFun() : {}
  const obj23 = writtenConsent.value && writtenConsent.value.length > 0 ? writtenConsent.value[0].getDataFun() : {}
  const obj24 = documents.value && documents.value.length > 0 ? documents.value[0].getDataFun() : {}
  const obj25 =
    upComputerRefraction.value && upComputerRefraction.value.length > 0
      ? upComputerRefraction.value[0].getDataFun()
      : {}
  const obj26 =
    consultationForm.value && consultationForm.value.length > 0 ? consultationForm.value[0].getDataFun() : {}
  const obj27 = adapterEstimate.value && adapterEstimate.value.length > 0 ? adapterEstimate.value[0].getDataFun() : {}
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
  let newObj = { ...oldObj.value, ...nObj }
  loading.value = true
  if (formId.value) {
    updateForm({
      id: formId.value,
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(newObj),
      type: activeTab.value,
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      formId.value = resp.data
    })
  } else {
    addForm({
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(newObj),
      type: activeTab.value,
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      formId.value = resp.data
    })
  }
}

function updateZhusu(val) {
  remarkStr.value = val
}

const initFormJiben = item => {
  loading.value = true
  id.value = item.patientId
  listForm({ patientId: id.value, type: 'jiBenXinXi' }).then(res => {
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
  if (!visitIdStr.value) {
    proxy.$modal.msgSuccess('问诊单ID不能为空。')
  }
  const { patientId, patientName, assignDocId: docId, patientPhone, room, patientIdCard } = patientInfo.value
  const obj = jibenxinxi.value ? jibenxinxi.value.getDataFun() : {}

  loading.value = true
  if (jiBenId.value) {
    updateForm({
      id: jiBenId.value,
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(obj),
      type: 'jiBenXinXi',
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      initFormJiben(patientInfo.value)
      proxy.$modal.msgSuccess('更新成功')
    })
  } else {
    addForm({
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(obj),
      type: 'jiBenXinXi',
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      initFormJiben(patientInfo.value)
      proxy.$modal.msgSuccess('提交成功')
    })
  }
}

const updateFormAction = async e => {
  if (!visitIdStr.value) {
    proxy.$modal.msgSuccess('问诊单ID不能为空。')
  }
  const { patientId, patientName, assignDocId: docId, patientPhone, room, patientIdCard } = patientInfo.value
  const obj = visualInspect.value && visualInspect.value.length > 0 ? visualInspect.value[0].getDataFun() : {}
  const obj1 = subjectiveFour.value && subjectiveFour.value.length > 0 ? subjectiveFour.value[0].getDataFun() : {}
  const obj2 =
    computerRefraction.value && computerRefraction.value.length > 0 ? computerRefraction.value[0].getDataFun() : {}
  const obj3 = corneaTopography.value && corneaTopography.value.length > 0 ? corneaTopography.value[0].getDataFun() : {}
  const obj4 =
    biometricInstrument.value && biometricInstrument.value.length > 0 ? biometricInstrument.value[0].getDataFun() : {}
  const obj5 = endothelial.value && endothelial.value.length > 0 ? endothelial.value[0].getDataFun() : {}
  const obj6 = mrt.value && mrt.value.length > 0 ? mrt.value[0].getDataFun() : {}
  const obj7 = dryEyeTest.value && dryEyeTest.value.length > 0 ? dryEyeTest.value[0].getDataFun() : {}
  const obj8 = fundusTest.value && fundusTest.value.length > 0 ? fundusTest.value[0].getDataFun() : {}
  const obj9 = iop.value && iop.value.length > 0 ? iop.value[0].getDataFun() : {}
  const obj10 = threecheck.value && threecheck.value.length > 0 ? threecheck.value[0].getDataFun() : {}
  const obj11 =
    upCorneaTopography.value && upCorneaTopography.value.length > 0 ? upCorneaTopography.value[0].getDataFun() : {}
  const obj12 =
    upCorneaDianTopography.value && upCorneaDianTopography.value.length > 0
      ? upCorneaDianTopography.value[0].getDataFun()
      : {}
  const obj13 = skiascopy.value && skiascopy.value.length > 0 ? skiascopy.value[0].getDataFun() : {}
  const obj14 = sightTestRoom.value && sightTestRoom.value.length > 0 ? sightTestRoom.value[0].getDataFun() : {}
  const obj15 =
    subjectiveRefraction.value && subjectiveRefraction.value.length > 0
      ? subjectiveRefraction.value[0].getDataFun()
      : {}
  const obj16 = tryOn.value && tryOn.value.length > 0 ? tryOn.value[0].getDataFun() : {}
  const obj17 =
    upSubjectiveRefraction.value && upSubjectiveRefraction.value.length > 0
      ? upSubjectiveRefraction.value[0].getDataFun()
      : {}
  const obj18 = glasses.value && glasses.value.length > 0 ? glasses.value[0].getDataFun() : {}
  const obj19 = slitLamp.value && slitLamp.value.length > 0 ? slitLamp.value[0].getDataFun() : {}
  const obj20 =
    handlingSuggestion.value && handlingSuggestion.value.length > 0 ? handlingSuggestion.value[0].getDataFun() : {}
  const obj21 = sliceExtraction.value && sliceExtraction.value.length > 0 ? sliceExtraction.value[0].getDataFun() : {}
  const obj22 = train.value && train.value.length > 0 ? train.value[0].getDataFun() : {}
  const obj23 = writtenConsent.value && writtenConsent.value.length > 0 ? writtenConsent.value[0].getDataFun() : {}
  const obj24 = documents.value && documents.value.length > 0 ? documents.value[0].getDataFun() : {}
  const obj25 =
    upComputerRefraction.value && upComputerRefraction.value.length > 0
      ? upComputerRefraction.value[0].getDataFun()
      : {}
  const obj26 =
    consultationForm.value && consultationForm.value.length > 0 ? consultationForm.value[0].getDataFun() : {}
  const obj27 = adapterEstimate.value && adapterEstimate.value.length > 0 ? adapterEstimate.value[0].getDataFun() : {}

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
  let newObj = { ...oldObj.value, ...nObj }
  loading.value = true
  if (formId.value) {
    updateForm({
      id: formId.value,
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(newObj),
      type: activeTab.value,
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      formId.value = resp.data
      initForm(patientInfo.value)
      proxy.$modal.msgSuccess('更新成功')
    })
  } else {
    addForm({
      regNo: patientInfo.value.patientLogNo,
      patientId,
      patientName,
      patientPhone,
      patientIdCard,
      docId: userStore.userId,
      room,
      formContent: JSON.stringify(newObj),
      type: activeTab.value,
      formTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      visitId: visitIdStr.value,
      remark: remarkStr.value
    }).then(resp => {
      loading.value = false
      formId.value = resp.data
      initForm(patientInfo.value)
      proxy.$modal.msgSuccess('提交成功')
    })
  }
}

const loopFormat = data => {
  if (!data) {
    return []
  }
  return data.map(el => ({
    ...el,
    value: el.label,
    children: loopFormat(el.children)
  }))
}
/** 查询部门下拉树结构 */
function getDeptTree() {
  return new Promise(resolve => {
    deptTreeSelect({ parentId: userStore.deptArr[0].parentId }).then(response => {
      let arr = []
      arr = response.data.filter(item => {
        return item.label !== '结束'
      })
      resolve(loopFormat(arr))
    })
  })
}
const waitProps = {
  checkStrictly: true,
  lazy: true,
  lazyLoad(node, resolve) {
    const { level } = node
    if (level === 0) {
      getDeptTree().then(res => {
        resolve(res)
      })
    } else if (node.children.length === 0) {
      listUser({
        pageNum: 1,
        pageSize: 990,
        userName: undefined,
        phonenumber: undefined,
        status: undefined,
        deptId: node.data.id
      }).then(res => {
        resolve(
          res.rows.map(el => ({
            ...el,
            value: el.userId,
            label: el.nickName,
            leaf: true
          }))
        )
      })
    } else {
      resolve([])
    }
  }
}
function timeClick(data) {
  showDetail.value = true
  formDetail.value = data.value
}
function handleOk() {
  userStore.deptArr.forEach(item => {
    if (item.deptName === deptStr.value) {
      userStore.deptInfo = item
      deptInfo.value = item
      initData()
    }
  })
}

function initData() {
  initSelect()
  getWaitList()
  getPatientInfoFun({})
  toggleSideBar()
}
function init() {
  if (userStore.deptArr && userStore.deptArr.length === 1) {
    userStore.deptInfo = userStore.deptArr[0]
    deptInfo.value = userStore.deptArr[0]
    initData()
  }
}
init()

function hangdleJiben() {
  showJiben.value = true
}
</script>

<style scoped lang="scss">
.home {
  blockquote {
    padding: 10px 20px;
    margin: 0 0 20px;
    font-size: 17.5px;
    border-left: 5px solid #eee;
  }

  hr {
    margin-top: 20px;
    margin-bottom: 20px;
    border: 0;
    border-top: 1px solid #eee;
  }

  .col-item {
    margin-bottom: 20px;
  }

  ul {
    padding: 0;
    margin: 0;
  }

  font-family: 'open sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 13px;
  color: #676a6c;
  overflow-x: hidden;

  ul {
    list-style-type: none;
  }

  h4 {
    margin-top: 0px;
  }

  h2 {
    margin-top: 10px;
    font-size: 26px;
    font-weight: 100;
  }

  p {
    margin-top: 10px;

    b {
      font-weight: 700;
    }
  }

  .update-log {
    ol {
      display: block;
      list-style-type: decimal;
      margin-block-start: 1em;
      margin-block-end: 1em;
      margin-inline-start: 0;
      margin-inline-end: 0;
      padding-inline-start: 40px;
    }
  }
}

:deep(.el-card) {
  border: none;
  overflow-y: overlay;
}

:deep(.el-input__wrapper) {
  width: 180px;
}

.patient {
  font-size: 14px;
  line-height: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 5px;
}

:deep(.el-divider--horizontal) {
  margin: 12px 0;
}
.custom-tabs-label {
  font-size: 15px;
  font-weight: 500;
  position: relative;
}
.tab-item {
  width: 100%;
  height: 100%;
  .item-title {
    height: 20px;
    font-size: 14px;
    font-weight: 600;
  }
  .item-body {
    padding-top: 10px;
    .item-row {
      display: flex;
      .table-title-body {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-grow: 1;
        min-width: 150px;
        padding: 10px;
        box-sizing: border-box;
        border: 1px solid #e5e5e5;
        .item-table-text {
          font-size: 14px;
          font-weight: 600px;
        }
      }
      .item-table {
        flex-grow: 1;
        padding: 10px;
        box-sizing: border-box;
        border: 1px solid #e5e5e5;
        .table-row {
          display: flex;
          padding: 2px;
          align-items: center;
          .row-label {
            width: 60px;
          }
        }
      }
      .item-table-title {
        font-size: 14px;
        font-weight: 600px !important;
      }
    }
  }
}
.time-body {
  padding-top: 15px;
}
.time-item {
  position: relative;
  min-height: 80px;
}
.time-icon-text {
  position: absolute;
  width: 15px;
  height: 15px;
  left: 0;
  border-radius: 8px;
  top: 3px;
  background: #48cd06;
  cursor: pointer;
}
.patient-name {
  padding-left: 15px;
  font-size: 12px;
  color: red;
}
.edit-btn {
  padding-bottom: 5px;
  margin-bottom: 10px;
  display: flex;
  justify-content: right;
}
:deep(.btn .el-card__body) {
  display: flex;
  justify-content: space-between;
}
.card-box {
  position: relative;
}
.zhe-zhao {
  position: absolute;
  top: 53px;
  bottom: 0;
  left: 15px;
  right: 15px;
  /* background: #f4f4f5; */
  z-index: 9;
  opacity: 1;
}
.xiao-shou {
  cursor: pointer;
  border-radius: 4px;
}
.active {
  background: #d4f1c6;
}
:deep(.el-button) {
  margin-left: 6px;
  margin-bottom: 5px;
}
.check-tip {
  width: 10px;
  height: 10px;
  position: absolute;
  top: 15px;
  right: -14px;
  background: #009999;
  border-radius: 50%;
}
.body-card {
  margin: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: calc(100vh - 120px);
}
.btn-body {
  margin-top: 20px;
  justify-content: center;
}
.tab-item {
  margin-top: 10px;
}
.jiao-hao {
  display: flex;
  min-width: 108px;
}
.item-text {
  position: absolute;
  top: -15px;
  left: 0;
}
:deep(.body-card .el-radio) {
  min-width: 145px;
  margin-bottom: 20px;
}
:deep(.jiben-xinxi-d .el-dialog__body) {
  padding-top: 0 !important;
}
.my-header {
  text-align: center;
  span {
    font-size: 26px;
    font-weight: 600;
  }
}
</style>
