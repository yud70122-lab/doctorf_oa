<!-- 基本信息 -->
<template>
  <div class="jibne-xin">
    <el-card shadow="never">
      <div class="table">
        <div class="row bottom-line">
          <div class="title">基础信息</div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">推荐人</span>
          </div>
          <div class="column width-85 left-line">
            <el-input
              v-model="patientInfo.tuijianren"
              placeholder=""
              class=""
              style="width: 100%"
              :disabled="!isEdit"
            ></el-input>
          </div>
        </div>
        <div v-for="(item, index) in patientInfo.zgList" :key="'zhuguan' + index">
          <div class="row">
            <div class="column width-15"></div>
            <div class="column bottom-line left-line width-7">
              <span class="label">次数</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">眼别</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <span class="label">检查日期</span>
            </div>
            <div class="column bottom-line left-line width-13">
              <span class="label">处方</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">PD</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">PH</span>
            </div>
            <div class="column bottom-line left-line width-18">
              <span class="label">检影结果</span>
            </div>
            <div class="column bottom-line left-line width-15">
              <span class="label">备注</span>
            </div>
          </div>
          <div class="row">
            <div class="column width-15">
              <span class="label">主观验光结果</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="item.zgycishu"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">右眼</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <el-date-picker
                v-model="item.zgyjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column bottom-line left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="item.zgycf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input v-model="item.zgycf" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input> -->
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input v-model="item.zgypd" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input v-model="item.zgyph" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input>
            </div>
            <div class="column bottom-line left-line width-18">
              <el-input
                v-model="item.zgyjyjg"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="item.zgybz"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line">
            <div class="column width-15">
              <span class="label"></span>
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="item.zgzcishu"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-7">
              <span class="label">左眼</span>
            </div>
            <div class="column left-line width-11">
              <el-date-picker
                v-model="item.zgzjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="item.zgzcf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input v-model="item.zgzcf" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input> -->
            </div>
            <div class="column left-line width-7">
              <el-input v-model="item.zgzpd" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input>
            </div>
            <div class="column left-line width-7">
              <el-input v-model="item.zgzph" placeholder="" class="" style="width: 100%" :disabled="!isEdit"></el-input>
            </div>
            <div class="column left-line width-18">
              <el-input
                v-model="item.zgzjyjg"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="item.zgzbeizhu"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line text-height p-l-15" v-if="index == patientInfo.zgList.length - 1">
            <el-icon :size="20" @click="addZhuGuan"><Plus /></el-icon>
            <el-icon class="m-l-15" :size="20" @click="delZhuGuan(index)"><Minus /></el-icon>
          </div>
        </div>

        <div class="row bottom-line">
          <div class="title">配镜信息</div>
        </div>
        <div v-for="(itemk, indexk) in patientInfo.kjList" :key="'kuangjia' + indexk">
          <div class="row">
            <div class="column width-15"></div>
            <div class="column bottom-line left-line width-7">
              <span class="label">副数</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">眼别</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <span class="label">检查日期</span>
            </div>
            <div class="column bottom-line left-line width-13">
              <span class="label">处方</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">品牌</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">折扣</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <span class="label">取镜首日</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">戴镜时长</span>
            </div>
            <div class="column bottom-line left-line width-15">
              <span class="label">备注</span>
            </div>
          </div>
          <div class="row">
            <div class="column width-15">
              <span class="label">框架镜</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemk.kjyfs"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">右眼</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <el-date-picker
                v-model="itemk.kjyjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column bottom-line left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemk.kjycf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input
                v-model="itemk.kjycf"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input> -->
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemk.kjypp"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemk.kjyzk"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-11">
              <el-date-picker
                v-model="itemk.kjyqjsr"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
                @change="kjydjscChange(itemk.kjyqjsr, indexk)"
              />
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input v-model="itemk.kjydjsc" placeholder="" class="" :disabled="true" style="width: 100%"></el-input>
            </div>
            <div class="column bottom-line left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemk.kjybz"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line">
            <div class="column width-15">
              <span class="label"></span>
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemk.kjzfs"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-7">
              <span class="label">左眼</span>
            </div>
            <div class="column left-line width-11">
              <el-date-picker
                v-model="itemk.kjzjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemk.kjzcf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input
                v-model="itemk.kjzcf"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input> -->
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemk.kjzpp"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemk.kjzzk"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-11">
              <el-date-picker
                v-model="itemk.kjzqjsr"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
                @change="kjzdjscChange(itemk.kjzqjsr, indexk)"
              />
            </div>
            <div class="column left-line width-7">
              <el-input v-model="itemk.kjzdjsc" placeholder="" class="" style="width: 100%" :disabled="true"></el-input>
            </div>
            <div class="column left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemk.kjzbz"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line text-height p-l-15" v-if="indexk == patientInfo.kjList.length - 1">
            <el-icon :size="20" @click="addKuangJia"><Plus /></el-icon>
            <el-icon class="m-l-15" :size="20" @click="delKuangJia(indexk)"><Minus /></el-icon>
          </div>
        </div>

        <div class="row bottom-line">
          <div class="title text-height"></div>
        </div>
        <div v-for="(itemj, indexj) in patientInfo.jcList" :key="'jiechu' + indexj">
          <div class="row">
            <div class="column width-15"></div>
            <div class="column bottom-line left-line width-7">
              <span class="label">副数</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">眼别</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <span class="label">检查日期</span>
            </div>
            <div class="column bottom-line left-line width-13">
              <span class="label">处方</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">品牌</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">折扣</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <span class="label">取镜首日</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">戴镜时长</span>
            </div>
            <div class="column bottom-line left-line width-15">
              <span class="label">备注</span>
            </div>
          </div>
          <div class="row">
            <div class="column width-15">
              <span class="label">接触镜</span>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemj.jcyfs"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <span class="label">右眼</span>
            </div>
            <div class="column bottom-line left-line width-11">
              <el-date-picker
                v-model="itemj.jcyjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column bottom-line left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemj.jcycf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input
                v-model="itemj.jcycf"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input> -->
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemj.jcypp"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input
                v-model="itemj.jcyzk"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column bottom-line left-line width-11">
              <el-date-picker
                v-model="itemj.jcyqjsr"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
                @change="jcydjscChange(itemj.jcyqjsr, indexj)"
              />
            </div>
            <div class="column bottom-line left-line width-7">
              <el-input v-model="itemj.jcydjsc" placeholder="" class="" style="width: 100%" :disabled="true"></el-input>
            </div>
            <div class="column bottom-line left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemj.jcybz"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line">
            <div class="column width-15">
              <span class="label"></span>
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemj.jczfs"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-7">
              <span class="label">左眼</span>
            </div>
            <div class="column left-line width-11">
              <el-date-picker
                v-model="itemj.jczjcrq"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
              />
            </div>
            <div class="column left-line width-13">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemj.jczcf"
                maxlength="80"
                autosize
                show-word-limit
              ></el-input>
              <!-- <el-input
                v-model="itemj.jczcf"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input> -->
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemj.jczpp"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-7">
              <el-input
                v-model="itemj.jczzk"
                placeholder=""
                class=""
                style="width: 100%"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="column left-line width-11">
              <el-date-picker
                v-model="itemj.jczqjsr"
                :disabled="!isEdit"
                style="width: 140px"
                type="date"
                value-format="YYYY-MM-DD"
                @change="jczdjscChange(itemj.jczqjsr, indexj)"
              />
            </div>
            <div class="column left-line width-7">
              <el-input v-model="itemj.jczdjsc" placeholder="" class="" style="width: 100%" :disabled="true"></el-input>
            </div>
            <div class="column left-line width-15">
              <el-input
                :disabled="!isEdit"
                type="textarea"
                placeholder=""
                v-model="itemj.jczbz"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
          </div>
          <div class="row bottom-line text-height p-l-15" v-if="indexj == patientInfo.jcList.length - 1">
            <el-icon :size="20" @click="addJieChu"><Plus /></el-icon>
            <el-icon class="m-l-15" :size="20" @click="delJieChu(indexj)"><Minus /></el-icon>
          </div>
        </div>

        <div class="row bottom-line">
          <div class="title text-height"></div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">阿托品使用情况说明</span>
          </div>
          <div class="column width-85 left-line">
            <el-input
              :disabled="!isEdit"
              type="textarea"
              placeholder=""
              v-model="patientInfo.atp"
              maxlength="200"
              autosize
              show-word-limit
            ></el-input>
          </div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">视功能训练说明</span>
          </div>
          <div class="column width-85 left-line">
            <el-input
              :disabled="!isEdit"
              type="textarea"
              placeholder=""
              v-model="patientInfo.sgnxl"
              maxlength="200"
              autosize
              show-word-limit
            ></el-input>
          </div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">欧普特训练说明</span>
          </div>
          <div class="column width-85 left-line">
            <el-input
              :disabled="!isEdit"
              type="textarea"
              placeholder=""
              v-model="patientInfo.optxl"
              maxlength="200"
              autosize
              show-word-limit
            ></el-input>
          </div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">其他</span>
          </div>
          <div class="column width-85 left-line">
            <el-input
              :disabled="!isEdit"
              type="textarea"
              placeholder=""
              v-model="patientInfo.qita"
              maxlength="200"
              autosize
              show-word-limit
            ></el-input>
          </div>
        </div>
        <div class="row bottom-line">
          <div class="column width-15">
            <span class="label">调查问卷考核情况</span>
          </div>
          <div class="column width-85 left-line">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :limit="5"
              :disabled="!isEdit"
              @uploadChange="onchange"
            />
          </div>
        </div>
      </div>
      <div style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px">
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn" v-if="showBtn" style="padding-top: 15px">
        <!-- <el-button @click="resetQuery">重置</el-button> -->
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="jibenxinxi">
import { formatFile } from '@/utils/index.js'
import useUserStore from '@/store/modules/user'
import { setShouriApi } from '@/api/system/form'
import moment from 'moment'
const { proxy } = getCurrentInstance()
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
  }
})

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
  tuijianren: '',
  zgList: [
    {
      zgycishu: '',
      zgyjcrq: '',
      zgycf: '',
      zgypd: '',
      zgyph: '',
      zgyjyjg: '',
      zgybz: '',
      zgzcishu: '',
      zgzjcrq: '',
      zgzcf: '',
      zgzpd: '',
      zgzph: '',
      zgzjyjg: '',
      zgzbeizhu: ''
    }
  ],
  kjList: [
    {
      kjyfs: '',
      kjyjcrq: '',
      kjycf: '',
      kjypp: '',
      kjyzk: '',
      kjyqjsr: '',
      kjydjsc: '',
      kjybz: '',
      kjzfs: '',
      kjzjcrq: '',
      kjzcf: '',
      kjzpp: '',
      kjzzk: '',
      kjzqjsr: '',
      kjzdjsc: '',
      kjzbz: ''
    }
  ],
  jcList: [
    {
      jcyfs: '',
      jcyjcrq: '',
      jcycf: '',
      jcypp: '',
      jcyzk: '',
      jcyqjsr: '',
      jcydjsc: '',
      jcybz: '',
      jczfs: '',
      jczjcrq: '',
      jczcf: '',
      jczpp: '',
      jczzk: '',
      jczqjsr: '',
      jczdjsc: '',
      jczbz: ''
    }
  ],

  atp: '',
  sgnxl: '',
  optxl: '',
  qita: '',
  fileList: []
})

watch(
  () => props.data,
  val => {
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = val
      initDate()
    } else {
      resetQuery()
    }
  },
  {
    immediate: true
  }
)

function initDate() {
  if (patientInfo.value.kjList && patientInfo.value.kjList.length > 0) {
    for (let i = 0, len = patientInfo.value.kjList.length; i < len; i++) {
      let dateStrTF = moment(new Date())
      if (patientInfo.value.kjList[i].kjyqjsr) {
        let dateStrF = moment(patientInfo.value.kjList[i].kjyqjsr)
        patientInfo.value.kjList[i].kjydjsc = dateStrTF.diff(dateStrF, 'day')
      }
      if (patientInfo.value.kjList[i].kjzqjsr) {
        let dateStrT = moment(patientInfo.value.kjList[i].kjzqjsr)
        patientInfo.value.kjList[i].kjzdjsc = dateStrTF.diff(dateStrT, 'day')
      }
    }
  }
  if (patientInfo.value.jcList && patientInfo.value.jcList.length > 0) {
    for (let j = 0, len = patientInfo.value.jcList.length; j < len; j++) {
      let dateStrTTh = moment(new Date())
      if (patientInfo.value.jcList[j].jcyqjsr) {
        let dateStrTh = moment(patientInfo.value.jcList[j].jcyqjsr)
        patientInfo.value.jcList[j].jcydjsc = dateStrTTh.diff(dateStrTh, 'day')
      }
      if (patientInfo.value.jcList[j].jczqjsr) {
        let dateStrFo = moment(patientInfo.value.jcList[j].jczqjsr)
        patientInfo.value.jcList[j].jczdjsc = dateStrTTh.diff(dateStrFo, 'day')
      }
    }
  }
}

const onchange = val => {
  patientInfo.value.fileList = val
}

function kjydjscChange(val, i) {
  let dateDiff = 0
  let dateStr = moment(val)
  let dateStrT = moment(new Date())
  dateDiff = dateStrT.diff(dateStr, 'day')
  patientInfo.value.kjList[i].kjydjsc = dateDiff
}

function kjzdjscChange(val, i) {
  let dateDiff = 0
  let dateStr = moment(val)
  let dateStrT = moment(new Date())
  dateDiff = dateStrT.diff(dateStr, 'day')
  patientInfo.value.kjList[i].kjzdjsc = dateDiff
}

function jcydjscChange(val, i) {
  let dateDiff = 0
  let dateStr = moment(val)
  let dateStrT = moment(new Date())
  dateDiff = dateStrT.diff(dateStr, 'day')
  patientInfo.value.jcList[i].jcydjsc = dateDiff
}

function jczdjscChange(val, i) {
  let dateDiff = 0
  let dateStr = moment(val)
  let dateStrT = moment(new Date())
  dateDiff = dateStrT.diff(dateStr, 'day')
  patientInfo.value.jcList[i].jczdjsc = dateDiff
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    tuijianren: '',
    zgList: [
      {
        zgycishu: '',
        zgyjcrq: '',
        zgycf: '',
        zgypd: '',
        zgyph: '',
        zgyjyjg: '',
        zgybz: '',
        zgzcishu: '',
        zgzjcrq: '',
        zgzcf: '',
        zgzpd: '',
        zgzph: '',
        zgzjyjg: '',
        zgzbeizhu: ''
      }
    ],
    kjList: [
      {
        kjyfs: '',
        kjyjcrq: '',
        kjycf: '',
        kjypp: '',
        kjyzk: '',
        kjyqjsr: '',
        kjydjsc: '',
        kjybz: '',
        kjzfs: '',
        kjzjcrq: '',
        kjzcf: '',
        kjzpp: '',
        kjzzk: '',
        kjzqjsr: '',
        kjzdjsc: '',
        kjzbz: ''
      }
    ],
    jcList: [
      {
        jcyfs: '',
        jcyjcrq: '',
        jcycf: '',
        jcypp: '',
        jcyzk: '',
        jcyqjsr: '',
        jcydjsc: '',
        jcybz: '',
        jczfs: '',
        jczjcrq: '',
        jczcf: '',
        jczpp: '',
        jczzk: '',
        jczqjsr: '',
        jczdjsc: '',
        jczbz: ''
      }
    ],
    atp: '',
    sgnxl: '',
    optxl: '',
    qita: '',
    fileList: []
  }
}

function addZhuGuan() {
  patientInfo.value.zgList &&
    patientInfo.value.zgList.push({
      zgycishu: '',
      zgyjcrq: '',
      zgycf: '',
      zgypd: '',
      zgyph: '',
      zgyjyjg: '',
      zgybz: '',
      zgzcishu: '',
      zgzjcrq: '',
      zgzcf: '',
      zgzpd: '',
      zgzph: '',
      zgzjyjg: '',
      zgzbeizhu: ''
    })
}

function delZhuGuan(index) {
  if (patientInfo.value.zgList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.zgList.splice(index, 1)
}

function addKuangJia() {
  patientInfo.value.kjList &&
    patientInfo.value.kjList.push({
      kjyfs: '',
      kjyjcrq: '',
      kjycf: '',
      kjypp: '',
      kjyzk: '',
      kjyqjsr: '',
      kjydjsc: '',
      kjybz: '',
      kjzfs: '',
      kjzjcrq: '',
      kjzcf: '',
      kjzpp: '',
      kjzzk: '',
      kjzqjsr: '',
      kjzdjsc: '',
      kjzbz: ''
    })
}

function delKuangJia(index) {
  if (patientInfo.value.kjList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.kjList.splice(index, 1)
}

function addJieChu() {
  patientInfo.value.jcList &&
    patientInfo.value.jcList.push({
      jcyfs: '',
      jcyjcrq: '',
      jcycf: '',
      jcypp: '',
      jcyzk: '',
      jcyqjsr: '',
      jcydjsc: '',
      jcybz: '',
      jczfs: '',
      jczjcrq: '',
      jczcf: '',
      jczpp: '',
      jczzk: '',
      jczqjsr: '',
      jczdjsc: '',
      jczbz: ''
    })
}

function delJieChu(index) {
  if (patientInfo.value.jcList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.jcList.splice(index, 1)
}

/** 提交按钮 */
function submitForm() {
  let len = patientInfo.value.jcList.length
  let param = {
    id: props.id,
    leftFirstDate: patientInfo.value.jcList[len - 1].jczqjsr,
    rightFirstDate: patientInfo.value.jcList[len - 1].jcyqjsr,
    leftDuration: patientInfo.value.jcList[len - 1].jczdjsc,
    rightDuration: patientInfo.value.jcList[len - 1].jcydjsc,
    leftBrand: patientInfo.value.jcList[len - 1].jczpp,
    rightBrand: patientInfo.value.jcList[len - 1].jcypp
  }
  setShouriApi(param).then(res => {})
  emit('update')
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    docName: userStore.name,
    tuijianren: patientInfo.value.tuijianren,
    zgList: patientInfo.value.zgList,
    kjList: patientInfo.value.kjList,
    jcList: patientInfo.value.jcList,
    atp: patientInfo.value.atp,
    sgnxl: patientInfo.value.sgnxl,
    optxl: patientInfo.value.optxl,
    qita: patientInfo.value.qita
  }
  const contant = { jibenxinxi: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style scoped lang="scss">
.jibne-xin {
  .table {
    border: 1px solid #000;
    .row {
      display: flex;
      align-items: stretch;
      height: 100%;
      overflow: hidden;
    }
    .column {
      height: auto;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .label {
    line-height: 32px;
  }
  .left-line {
    // width: 100%;
    border-left: 1px solid #909399;
  }
  .right-line {
    // width: 100%;
    border-right: 1px solid #909399;
  }
  .top-line {
    // width: 100%;
    border-top: 1px solid #909399;
  }
  .bottom-line {
    // width: 100%;
    border-bottom: 1px solid #909399;
  }
  .title {
    font-size: 22px;
    font-weight: 600;
    width: 100%;
    text-align: center;
  }
  .text {
  }
  .width-7 {
    width: 7%;
  }
  .width-8 {
    width: 8%;
  }
  .width-10 {
    width: 10%;
  }
  .width-11 {
    width: 11%;
  }
  .width-12 {
    width: 12%;
  }
  .width-13 {
    width: 13%;
  }
  .width-14 {
    width: 14%;
  }

  .width-15 {
    width: 15%;
  }
  .width-18 {
    width: 18%;
  }
  .width-20 {
    width: 20%;
  }
  .width-30 {
    width: 30%;
  }
  .width-40 {
    width: 40%;
  }
  .width-50 {
    width: 50%;
  }
  .width-60 {
    width: 60%;
  }
  .width-70 {
    width: 70%;
  }

  .width-80 {
    width: 80%;
  }
  .width-85 {
    width: 85%;
  }
  .width-90 {
    width: 90%;
  }
  .width-100 {
    width: 100%;
  }
  .text-height {
    height: 30px;
  }
  .p-l-15 {
    padding-left: 15px;
  }
  .m-l-15 {
    margin-left: 15px;
  }
}
</style>
