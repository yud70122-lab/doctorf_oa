<template>
  <div>
    <!-- 病志查询 -->
    <div class="app-container">
      <el-row>
        <el-col class="card-box">
          <el-card class="form_card" shadow="never">
            <el-form :model="queryParams" ref="queryRef" :inline="true" label-width="100px">
              <div class="flex-row">
                <div>
                  <el-form-item label="病志编号" prop="regNo">
                    <el-input
                      v-model="queryParams.regNo"
                      placeholder="请输入病志编号"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者姓名" prop="patientName">
                    <el-input
                      v-model="queryParams.patientName"
                      placeholder="请输入患者姓名"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者电话" prop="patientPhone">
                    <el-input
                      v-model="queryParams.patientPhone"
                      placeholder="请输入患者电话"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="患者证件号" prop="patientIdCard">
                    <el-input
                      v-model="queryParams.patientIdCard"
                      placeholder="请输入患者证件号"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="诊室" prop="room">
                    <el-input
                      v-model="queryParams.room"
                      placeholder="请输入诊室"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="医生姓名" prop="docName">
                    <el-input
                      v-model="queryParams.docName"
                      placeholder="请输入医生姓名"
                      clearable
                      @keyup.enter="handleQuery"
                    />
                  </el-form-item>
                  <el-form-item label="检查日期" prop="formTime">
                    <el-date-picker
                      clearable
                      v-model="queryParams.formTime"
                      type="date"
                      value-format="YYYY-MM-DD"
                      placeholder="请选择检查日期"
                    ></el-date-picker>
                  </el-form-item>
                </div>
              </div>
            </el-form>
            <el-row>
              <el-col :span="24" class="btn-box">
                <el-form-item>
                  <el-button type="primary" @click="handleQuery">搜索</el-button>
                  <el-button @click="resetQuery">重置</el-button>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </el-col>
      </el-row>
      <el-row>
        <el-col class="card-box">
          <el-card class="card-box-relative" shadow="never">
            <el-table v-loading="loading" :data="formList">
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column label="病志编号" width="150" align="center" prop="regNo" />
              <el-table-column label="病历类型" align="center" min-width="160" prop="patientLogType"></el-table-column>
              <el-table-column label="患者姓名" align="center" prop="patientName" />
              <el-table-column label="患者电话" align="center" prop="patientPhone" />
              <el-table-column label="患者证件号" align="center" width="120" prop="patientIdCard" />
              <el-table-column label="诊室" align="center" prop="room" />
              <el-table-column label="医生姓名" align="center" prop="docName" />
              <el-table-column label="检查日期" align="center" prop="formTime" width="180">
                <template #default="scope">
                  <span>{{ parseTime(scope.row.formTime, '{y}-{m}-{d}') }}</span>
                </template>
              </el-table-column>
              <el-table-column label="备注" align="center" prop="remark" />
              <el-table-column
                label="操作"
                align="center"
                fixed="right"
                width="220"
                class-name="small-padding fixed-width"
              >
                <template #default="scope">
                  <el-button link type="primary" icon="" @click="handleDetail(scope.row)">详情</el-button>
                  <el-button link type="primary" icon="" @click="handleSame(scope.row)">曾用名病志</el-button>
                </template>
              </el-table-column>
            </el-table>
            <pagination
              :total="total"
              v-model:page="queryParams.pageNum"
              v-model:limit="queryParams.pageSize"
              @pagination="getList"
            />
          </el-card>
        </el-col>
      </el-row>
      <!-- 就诊详情 -->
      <el-dialog title="就诊详情" v-model="showDetail" width="1200px" append-to-body :close-on-click-modal="false">
        <div id="printBox" class="detail-body">
          <!-- 电脑验光 -->
          <div class="tab-item" v-if="formData.computerRefraction">
            <el-card>
              <div class="card-title">电脑验光</div>
              <ComputerRefraction
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.computerRefraction"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 角膜地形图 -->
          <div class="tab-item" v-if="formData.corneaTopography">
            <el-card>
              <div class="card-title">角膜地形图</div>
              <CorneaTopography
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.corneaTopography"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 生物测量仪 -->
          <div class="tab-item" v-if="formData.biometricInstrument">
            <el-card>
              <div class="card-title">生物测量仪</div>
              <BiometricInstrument
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.biometricInstrument"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 内皮细胞检查 -->
          <div class="tab-item" v-if="formData.endothelial">
            <el-card>
              <div class="card-title">内皮细胞检查</div>
              <Endothelial
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.endothelial"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- MRT检查 -->
          <div class="tab-item" v-if="formData.mrt">
            <el-card>
              <div class="card-title">MRT检查</div>
              <MRT :isEdit="false" :id="patientIdTemp" :data="formData.mrt" :showBtn="false" :showDoc="true" />
            </el-card>
          </div>
          <!-- 干眼检查 -->
          <div class="tab-item" v-if="formData.dryEyeTest">
            <el-card>
              <div class="card-title">干眼检查</div>
              <DryEyeTest
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.dryEyeTest"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 问诊单 -->
          <div class="tab-item" v-if="formData.consultationForm">
            <el-card>
              <div class="card-title">问诊单</div>
              <ConsultationForm
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.consultationForm"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 视力检查 -->
          <div class="tab-item" v-if="formData.visualInspect">
            <el-card>
              <div class="card-title">视力检查</div>
              <VisualInspect
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.visualInspect"
                :showBtn="false"
                :showDoc="true"
              ></VisualInspect>
            </el-card>
          </div>
          <!-- 主观前四项 -->
          <div class="tab-item" v-if="formData.subjectiveFour">
            <el-card>
              <div class="card-title">主观前四项</div>
              <SubjectiveFour
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.subjectiveFour"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 主观验光 -->
          <div class="tab-item" v-if="formData.subjectiveRefraction">
            <el-card>
              <div class="card-title">主观验光</div>
              <SubjectiveRefraction
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.subjectiveRefraction"
                :showBtn="false"
                :showDoc="true"
              ></SubjectiveRefraction>
            </el-card>
          </div>
          <!-- 检影 -->
          <div class="tab-item" v-if="formData.skiascopy">
            <el-card>
              <div class="card-title">检影</div>
              <Skiascopy
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.skiascopy"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 三项视功能检查 -->
          <div class="tab-item" v-if="formData.threecheck">
            <el-card>
              <div class="card-title">三项视功能检查</div>
              <Threecheck
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.threecheck"
                :showDoc="true"
                :showBtn="false"
              ></Threecheck>
            </el-card>
          </div>
          <!-- 视功能检查 -->
          <div class="tab-item" v-if="formData.sightTestRoom">
            <el-card>
              <div class="card-title">视功能检查</div>
              <SightTestRoom
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.sightTestRoom"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 裂隙灯检查 -->
          <div class="tab-item" v-if="formData.slitLamp">
            <el-card>
              <div class="card-title">裂隙灯检查</div>
              <SlitLamp
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.slitLamp"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 眼压 -->
          <div class="tab-item" v-if="formData.iop">
            <el-card>
              <div class="card-title">眼压</div>
              <IOP :isEdit="false" :id="patientIdTemp" :data="formData.iop" :showBtn="false" :showDoc="true" />
            </el-card>
          </div>
          <!-- 眼底检查 -->
          <div class="tab-item" v-if="formData.fundusTest">
            <el-card>
              <div class="card-title">眼底检查</div>
              <FundusTest
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.fundusTest"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 试戴 -->
          <div class="tab-item" v-if="formData.tryOn">
            <el-card>
              <div class="card-title">试戴</div>
              <TryOn :isEdit="false" :id="patientIdTemp" :data="formData.tryOn" :showBtn="false" :showDoc="true" />
            </el-card>
          </div>
          <!-- 角膜接触镜片上主观验光 -->
          <div class="tab-item" v-if="formData.upComputerRefraction">
            <el-card>
              <div class="card-title">角膜接触镜片上主观验光</div>
              <UpComputerRefraction
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.upComputerRefraction"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上检影 -->
          <div class="tab-item" v-if="formData.upSubjectiveRefraction">
            <el-card>
              <div class="card-title">角膜接触镜片上检影</div>
              <UpSubjectiveRefraction
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.upSubjectiveRefraction"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 配适评估 -->
          <div class="tab-item" v-if="formData.adapterEstimate">
            <el-card>
              <div class="card-title">配适评估</div>
              <AdapterEstimate
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.adapterEstimate"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上电脑验光 -->
          <div class="tab-item" v-if="formData.upCorneaDianTopography">
            <el-card>
              <div class="card-title">角膜接触镜片上电脑验光</div>
              <upCorneaDianTopography
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.upCorneaDianTopography"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 角膜接触镜片上角膜地形图 -->
          <div class="tab-item" v-if="formData.upCorneaTopography">
            <el-card>
              <div class="card-title">角膜接触镜片上角膜地形图</div>
              <UpCorneaTopography
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.upCorneaTopography"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 知情同意书签字 -->
          <div class="tab-item" v-if="formData.writtenConsent">
            <el-card>
              <div class="card-title">知情同意书签字</div>
              <WrittenConsent
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.writtenConsent"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 其他单据 -->
          <div class="tab-item" v-if="formData.documents">
            <el-card>
              <div class="card-title">其他单据</div>
              <Documents
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.documents"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 取镜 -->
          <div class="tab-item" v-if="formData.glasses">
            <el-card>
              <div class="card-title">取镜</div>
              <Glasses :isEdit="false" :id="patientIdTemp" :data="formData.glasses" :showBtn="false" :showDoc="true" />
            </el-card>
          </div>
          <!-- 取片 -->
          <div class="tab-item" v-if="formData.sliceExtraction">
            <el-card>
              <div class="card-title">取片</div>
              <SliceExtraction
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.sliceExtraction"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>

          <!-- 视功能训练 -->
          <div class="tab-item" v-if="formData.train">
            <el-card>
              <div class="card-title">视功能训练</div>
              <Train :isEdit="false" :id="patientIdTemp" :data="formData.train" :showBtn="false" :showDoc="true" />
            </el-card>
          </div>

          <div class="tab-item" v-if="formData.shouDongShangChuan">
            <el-card>
              <div class="card-title">手动上传</div>
              <ImgShoudong
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.shouDongShangChuan"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 视功能训练 -->
          <div class="tab-item" v-if="formData.visualFunctionTraining">
            <el-card>
              <div class="card-title">视功能训练</div>
              <VisualFunctionTraining
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.visualFunctionTraining"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 处理意见 -->
          <div class="tab-item" v-if="formData.handlingSuggestion">
            <el-card>
              <div class="card-title">处理意见</div>
              <handlingSuggestion
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.handlingSuggestion"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div>
          <!-- 基础信息 -->
          <!-- <div class="tab-item" v-if="formData.jibenxinxi">
            <el-card>
              <div class="card-title">基础信息</div>
              <Jibenxinxi
                ref="Jibenxinxi"
                :isEdit="false"
                :id="patientIdTemp"
                :data="formData.jibenxinxi"
                :showBtn="false"
                :showDoc="true"
              />
            </el-card>
          </div> -->
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="showDetail = false">关 闭</el-button>
            <el-button type="primary" v-print="print">打 印</el-button>
          </div>
        </template>
      </el-dialog>
      <!-- 查看同身份证患者 -->
      <el-dialog title="曾用名病志" v-model="huanzheOpen" width="1200px" append-to-body :close-on-click-modal="false">
        <el-table :data="huanzheList" style="width: 100%" v-loading="loading">
          <el-table-column label="病志编号" width="150" align="center" prop="regNo" />
          <el-table-column label="病历类型" align="center" min-width="160" prop="patientLogType"></el-table-column>
          <el-table-column label="患者姓名" align="center" prop="patientName" />
          <el-table-column label="患者电话" align="center" prop="patientPhone" />
          <el-table-column label="患者证件号" align="center" width="120" prop="patientIdCard" />
          <el-table-column label="诊室" align="center" prop="room" />
          <el-table-column label="医生姓名" align="center" prop="docName" />
          <el-table-column label="检查日期" align="center" prop="formTime" width="180">
            <template #default="scope">
              <span>{{ parseTime(scope.row.formTime, '{y}-{m}-{d}') }}</span>
            </template>
          </el-table-column>
          <el-table-column label="备注" align="center" prop="remark" />
          <el-table-column label="操作" align="center" fixed="right" width="220" class-name="small-padding fixed-width">
            <template #default="scope">
              <el-button link type="primary" icon="" @click="handleDetail(scope.row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="huanzheOpen = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
    <el-backtop></el-backtop>
  </div>
</template>

<script setup name="Form">
import { listForm, getForm, delForm, addForm, updateForm } from '@/api/system/form'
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
import upCorneaDianTopography from '../../business/checkItem/components/special-examination/upCorneaDianTopography.vue'
import SightTestRoom from '../../business/checkItem/components/optometry-room/sightTestRoom.vue'
import Skiascopy from '../../business/checkItem/components/optometry-room/skiascopy.vue'
import VisualFunctionTest from '../../business/checkItem/components/optometry-room/visualFunctionTest.vue'
import SubjectiveFourRoom from '../../business/checkItem/components/optometry-room/subjectiveFourRoom.vue'
import SubjectiveRefraction from '../../business/checkItem/components/optometry-room/subjectiveRefraction.vue'
import TryOn from '../../business/checkItem/components/optometry-room/tryOn.vue'
import UpSubjectiveRefraction from '../../business/checkItem/components/optometry-room/upSubjectiveRefraction.vue'
import AdapterEstimate from '../../business/checkItem/components/optometry-room/adapterEstimate.vue'
import Jibenxinxi from '../../business/checkItem/components/tab-components/jibenxinxi.vue'
import UpSkiascopy from '../../business/checkItem/components/optometry-room/upSkiascopy.vue'
import Glasses from '../../business/checkItem/components/optometry-room/glasses.vue'
import SlitLamp from '../../business/checkItem/components/consulting-room/slitLamp.vue'
import handlingSuggestion from '../../business/checkItem/components/consulting-room/handlingSuggestion.vue'
import FundusTestRoom from '../../business/checkItem/components/consulting-room/fundusTestRoom.vue'
import skiascopyRoom from '../../business/checkItem/components/consulting-room/skiascopyRoom.vue'
import TryOnRoom from '../../business/checkItem/components/dressing-room/tryOnRoom.vue'
import SliceExtraction from '../../business/checkItem/components/dressing-room/sliceExtraction.vue'
import Train from '../../business/checkItem/components/dressing-room/train.vue'
import WrittenConsent from '../../business/checkItem/components/advisory-room/writtenConsent.vue'
import Documents from '../../business/checkItem/components/offer-document/documents.vue'
import ImgShoudong from '../../business/checkItem/components/offer-document/imgShoudong.vue'
import Threecheck from '../../business/checkItem/components/optometry-room/threecheck.vue'
import VisualFunctionTraining from '../../business/checkItem/components/optometry-room/visualFunctionTraining.vue'
import ConsultationForm from '../../business/checkItem/components/consultation-form/ConsultationForm.vue'
import { useRoute } from 'vue-router'
import { getDicts } from '@/api/system/dict/data'

const { proxy } = getCurrentInstance()
const formList = ref([])
const loading = ref(false)
const total = ref(0)
const route = useRoute()
const showDetail = ref(false)
const data = reactive({
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    regNo: null,
    type: null,
    patientId: null,
    patientName: null,
    patientPhone: null,
    patientIdCard: null,
    room: null,
    docId: null,
    docName: null,
    formTime: '',
    formContent: null,
    fileUrl: null
  },
  formData: {}
})
const huanzheOpen = ref(false)
const huanzheList = ref([])
const patientIdTemp = ref(null)
const logTypeMap = ref({})
const { queryParams, formData } = toRefs(data)
// 打印
const print = ref({
  id: 'printBox', //这里的id就是上面我们的打印区域id，实现指哪打哪
  popTitle: '就诊单详情', // 打印配置页上方的标感
  extraHead: '', // 最上方的头部文字，附加在head标签上的额外标签，使用逗号分割
  perview: true, // 是否启动预览模式，飘认是false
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
// 查看同身份证患者
function handleSame(row) {
  huanzheOpen.value = true
  huanzheList.value = row.fformList || []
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
  setTimeout(() => {
    showDetail.value = true
  })
}
function initSelect() {
  getDicts('log_type_list').then(res => {
    if (res && res.code === 200) {
      res.data &&
        res.data.forEach(item => {
          logTypeMap.value[item.dictValue] = item.dictLabel
        })
    }
  })
}
initSelect()
/** 表单重置 */
function getList() {
  route.query.id ? (queryParams.value.patientId = route.query.id) : null
  listForm(queryParams.value).then(response => {
    formList.value = response.rows
    total.value = response.total
    loading.value = false
  })
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1
  getList()
}
/** 重置按钮操作 */
function resetQuery() {
  queryParams.value = {
    pageNum: 1,
    pageSize: 10,
    regNo: null,
    type: null,
    patientId: null,
    patientName: null,
    patientPhone: null,
    patientIdCard: null,
    room: null,
    docId: null,
    docName: null,
    formTime: '',
    formContent: null,
    fileUrl: null
  }
  getList()
}

getList()
</script>
<style lang="scss" scoped>
.form_card .el-card__body {
  padding: 15px 20px 0px 20px !important;
}
:deep(.el-form-item__content) {
  // justify-content: center !important;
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
@media print {
  @page {
    size: auto;
  }
  body,
  html {
    height: auto !important;
  }
}
</style>
