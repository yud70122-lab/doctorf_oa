<!-- 试戴 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <div class="row">
        <el-button type="primary" @click="add">添加表单</el-button>
      </div>
      <div class="body" v-for="(item, index) in patientInfo.shidaiList" :key="'sd' + index">
        <div class="row">
          <div class="right-body">R</div>
          <div class="left-body">L</div>
        </div>
        <div class="row">
          <div class="right-body">
            <div>Fk</div>
            <div>T</div>
            <div>P</div>
            <div>Dia</div>
          </div>
          <div class="left-body">
            <div>Fk</div>
            <div>T</div>
            <div>P</div>
            <div>Dia</div>
          </div>
        </div>
        <div class="row">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">荧光素染色显像</div>
                <el-radio-group v-model="item.sdyingguangR">
                  <el-radio label="BC">BC</el-radio>
                  <el-radio label="RC">RC</el-radio>
                  <el-radio label="AC">AC</el-radio>
                  <el-radio label="PC">PC</el-radio>
                </el-radio-group>
                s
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">活动度</div>
                <div>
                  <el-input v-model="item.sdhuodongR" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">安定位置</div>
                <div>
                  <el-input v-model="item.sdweizhiR" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">VA</div>
                <div>
                  <el-input v-model="item.sdvaR" placeholder="" class=""></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">XS</div>
                <div>
                  <el-input v-model="item.sdxsR" placeholder="" class=""></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">近VA</div>
                <div>
                  <el-input v-model="item.sdjinvaR" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="left-body">
            <div class="row-item">
              <div class="label">荧光素染色显像</div>
              <el-radio-group v-model="item.sdyingguangL">
                <el-radio label="BC">BC</el-radio>
                <el-radio label="RC">RC</el-radio>
                <el-radio label="AC">AC</el-radio>
                <el-radio label="PC">PC</el-radio>
              </el-radio-group>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">活动度</div>
                <div>
                  <el-input v-model="item.sdhuodongL" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">安定位置</div>
                <div>
                  <el-input v-model="item.sdweizhiL" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">VA</div>
                <div>
                  <el-input v-model="item.sdvaL" placeholder="" class=""></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">XS</div>
                <div>
                  <el-input v-model="item.sdxsL" placeholder="" class=""></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label">近VA</div>
                <div>
                  <el-input v-model="item.sdjinvaL" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="row-title">片上检影</div>
        </div>
        <div class="row">
          <div class="right-body">
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div>
                  <el-input v-model="item.sdRR" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div>
                  <el-input v-model="item.sdRX" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">R：</div>
                <div>
                  <el-input v-model="item.sdRRTwo" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div>
                  <el-input v-model="item.sdRXTwo" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="left-body">
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div>
                  <el-input v-model="item.sdhLR" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div>
                  <el-input v-model="item.sdLX" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">L：</div>
                <div>
                  <el-input v-model="item.sdhLRTwo" placeholder="" class=""></el-input>
                  mm
                </div>
              </div>
              <div class="item">
                <div class="label">X</div>
                <div>
                  <el-input v-model="item.sdLXTwo" placeholder="" class=""></el-input>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="row">
        <div class="row-title">最终处方</div>
      </div>
      <div class="row">
        <div class="row-item">
          <div class="item">
            <div class="label">R</div>
            <div>
              <el-input v-model="patientInfo.sdZuiZhChuFangR" placeholder="" class=""></el-input>
              mm
            </div>
          </div>
          <div class="item">
            <div class="label">JF附加值：</div>
            <div>
              <el-input v-model="patientInfo.sdFuJiaR" placeholder="" class=""></el-input>
            </div>
          </div>
          <div class="item">
            <div class="label">备注：</div>
            <div>
              <el-input v-model="patientInfo.sdBeiZhuR" placeholder="" class=""></el-input>
            </div>
          </div>
        </div>
        <div class="row-item">
          <div class="item">
            <div class="label">L</div>
            <div>
              <el-input v-model="patientInfo.sdZuiZhChuFangL" placeholder="" class=""></el-input>
            </div>
          </div>
          <div class="item">
            <div class="label">JF附加值：</div>
            <div>
              <el-input v-model="patientInfo.sdFuJiaL" placeholder="" class=""></el-input>
              mm
            </div>
          </div>
          <div class="item">
            <div class="label">备注：</div>
            <div>
              <el-input v-model="patientInfo.sdBeiZhuL" placeholder="" class=""></el-input>
            </div>
          </div>
        </div>
      </div>
      <el-row class="card-btn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="tryOnRoom">
const props = defineProps({
  id: {
    type: String,
    default: ''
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
  shidaiList: [],
  sdZuiZhChuFangR: '',
  sdFuJiaR: '',
  sdBeiZhuR: '',
  sdZuiZhChuFangL: '',
  sdFuJiaL: '',
  sdBeiZhuL: ''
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
function add() {
  let len = patientInfo.value.shidaiList.length
  if (len >= 3) {
    proxy.$modal.msgError('最多可填加三组')
    return
  }
  patientInfo.value.shidaiList.push({
    sdyingguangR: '',
    sdhuodongR: '',
    sdweizhiR: '',
    sdvaR: '',
    sdxsR: '',
    sdjinvaR: '',
    sdyingguangL: '',
    sdhuodongL: '',
    sdweizhiL: '',
    sdvaL: '',
    sdxsL: '',
    sdjinvaL: '',
    sdRR: '',
    sdRX: '',
    sdRRTwo: '',
    sdRXTwo: '',
    sdhLR: '',
    sdLX: '',
    sdhLRTwo: '',
    sdLXTwo: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    shidaiList: [],
    sdZuiZhChuFangR: '',
    sdFuJiaR: '',
    sdBeiZhuR: '',
    sdZuiZhChuFangL: '',
    sdFuJiaL: '',
    sdBeiZhuL: ''
  }
}
/** 提交按钮 */
function submitForm() {
  const isFile = false
  let sq = {
    shidaiList: patientInfo.value.shidaiList,
    sdZuiZhChuFangR: patientInfo.value.sdZuiZhChuFangR,
    sdFuJiaR: patientInfo.value.sdFuJiaR,
    sdBeiZhuR: patientInfo.value.sdBeiZhuR,
    sdZuiZhChuFangL: patientInfo.value.sdZuiZhChuFangL,
    sdFuJiaL: patientInfo.value.sdFuJiaL,
    sdBeiZhuL: patientInfo.value.sdBeiZhuL
  }
  const contant = JSON.stringify({ tryOnRoom: sq })
  emit('update', isFile, contant)
}
</script>

<style lang="scss" scoped>
.row {
  display: flex;
  align-items: center;
  .row-title {
    width: 100%;
    text-align: left;
  }
  .left-body {
    width: 50%;
  }
  .right-body {
    width: 50%;
  }
  .row-item {
    display: flex;
    align-items: center;
  }
  .item {
    display: flex;
    align-items: center;
    .label {
      width: 100px;
    }
  }
}
</style>
