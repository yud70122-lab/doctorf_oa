<!-- 配适评估 -->
<template>
  <div>
    <el-card class="update-log" shadow="never">
      <!-- 角膜接触镜片上主观验光 -->
      <div class="zhu-guan">
        <div
          class="body"
          style="margin-bottom: 15px"
          v-for="(item, index) in patientInfo.upComputerRefractionList"
          :key="index + 'aaa'"
        >
          <div class="body-m">
            <div class="row m-b">
              <el-button :disabled="!isEdit" type="primary" @click="adds">添加表单</el-button>
              <el-button :disabled="!isEdit" type="" @click="dels(index)">删除表单</el-button>
              <el-input
                v-if="isEdit || (!isEdit && item.yanguanginput !== '')"
                v-model="item.yanguanginput"
                placeholder=""
                style="width: 300px; margin-left: 10px"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div class="row">
              <div class="row-item">
                <div class="item">
                  <div class="label" style="width: 50px">R：VA&nbsp;</div>
                  <div class="item-ipt">
                    <el-input v-model="item.rva" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
                <div class="item">
                  <div class="label">&nbsp;X&nbsp;&nbsp;&nbsp;S</div>
                  <div class="item-ipt">
                    <el-input v-model="item.rxs" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
                <div class="item">
                  <div class="label" style="width: 50px">&nbsp;&nbsp;&nbsp;近VA</div>
                  <div class="item-ipt">
                    <el-input v-model="item.rjinva" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="row-item">
                <div class="item">
                  <div class="label" style="width: 50px">L：VA&nbsp;</div>
                  <div class="item-ipt">
                    <el-input v-model="item.lva" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
                <div class="item">
                  <div class="label">&nbsp;X&nbsp;&nbsp;&nbsp;&nbsp;S</div>
                  <div class="item-ipt">
                    <el-input v-model="item.lxs" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
                <div class="item">
                  <div class="label" style="width: 50px">&nbsp;&nbsp;&nbsp;近VA</div>
                  <div class="item-ipt">
                    <el-input v-model="item.ljinva" placeholder="" class="" :disabled="!isEdit"></el-input>
                  </div>
                </div>
              </div>
            </div>

            <div class="row m-b">
              <div class="row-title">片上检影</div>
            </div>
            <div class="row">
              <div class="right-body">
                <div class="row-item">
                  <div class="item">
                    <div class="label">R：</div>
                    <div class="item-text">
                      <el-input
                        v-model="item.glassesJyR"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                      &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
                      <el-input
                        v-model="item.glassesJyX"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                    </div>
                  </div>
                </div>
                <div class="row-item">
                  <div class="item">
                    <div class="label">R：</div>
                    <div class="item-text">
                      <el-input
                        v-model="item.glassesJyRTwo"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                      &nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;
                      <el-input
                        v-model="item.glassesJyXTwo"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                    </div>
                  </div>
                </div>
              </div>
              <div class="left-body">
                <div class="row-item">
                  <div class="item">
                    <div class="label">L：</div>
                    <div class="item-text">
                      <el-input
                        v-model="item.glassesJyL"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                      &nbsp;&nbsp;X&nbsp;&nbsp;
                      <el-input
                        v-model="item.glassesJyXL"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                    </div>
                  </div>
                </div>
                <div class="row-item">
                  <div class="item">
                    <div class="label">L：</div>
                    <div class="item-text">
                      <el-input
                        v-model="item.glassesJyLTwo"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                      &nbsp;&nbsp;X&nbsp;&nbsp;
                      <el-input
                        v-model="item.glassesJyXLTwo"
                        placeholder=""
                        class=""
                        style="width: calc(50% - 30px)"
                        :disabled="!isEdit"
                      ></el-input>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 试戴 -->
      <div class="body-shidai m-t">
        <div class="body-shidai m-t-10" v-for="(item, index) in patientInfo.shidaiList" :key="'sd' + index">
          <div class="row m-b-10">
            <div class="row-item">
              <div class="item-p">
                <div class="label-p">品牌：</div>
                <div class="item-d">
                  <el-input v-model="item.sdPingpai" placeholder="" class="input-w-180" :disabled="!isEdit"></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="body-text">R</div>
          </div>
          <div class="row">
            <div class="row-item item-b">
              <div class="item">
                <div class="label-w-20">Fk</div>
                <div class="item-d">
                  <el-input
                    v-model="item.sdRfk"
                    placeholder=""
                    class="input-w-50"
                    :disabled="!isEdit"
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">TP</div>
                <div class="item-d">
                  <el-input v-model="item.sdRt" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">CP</div>
                <div class="item-d">
                  <el-input v-model="item.sdRp" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">P</div>
                <div class="item-d">
                  <el-input v-model="item.sdRdia" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-40">Dia</div>
                <div class="item-d">
                  <el-input v-model="item.sdRgjl" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
            </div>
          </div>
          <div class="row">
            <div class="body-text">L</div>
          </div>
          <div class="row">
            <div class="row-item item-b">
              <div class="item">
                <div class="label-w-20">Fk</div>
                <div class="item-d">
                  <el-input v-model="item.sdLfk" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">TP</div>
                <div class="item-d">
                  <el-input v-model="item.sdLt" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">CP</div>
                <div class="item-d">
                  <el-input v-model="item.sdLp" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-20">P</div>
                <div class="item-d">
                  <el-input v-model="item.sdLdia" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
              <div class="item">
                <div class="label-w-40">Dia</div>
                <div class="item-d">
                  <el-input v-model="item.sdLgjl" placeholder="" :disabled="!isEdit" style="width: 100%"></el-input>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ping-gu m-t">
        <div class="row">
          <div class="row-title">最终处方</div>
        </div>
        <div class="row m-t">
          <div class="label">荧光素染色显像：</div>
        </div>
        <div class="row m-t" style="display: flex; align-items: baseline">
          <div style="margin-right: 20px">R:</div>
          <div>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">BC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.yingguangBcR" :disabled="!isEdit">
                <el-radio label="1">4~5</el-radio>
                <el-radio label="2">3~4</el-radio>
                <el-radio label="3">&lt;3</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.yingguangBcR && patientInfo.yingguangBcR.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.qitaBcR"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">RC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.yingguangRcR" :disabled="!isEdit">
                <el-radio label="1">1</el-radio>
                <el-radio label="2">&gt;1</el-radio>
                <el-radio label="3">&lt;1</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.yingguangRcR && patientInfo.yingguangRcR.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.qitarcR"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">AC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.zuizhongacR" :disabled="!isEdit">
                <el-radio label="1">1~1.5</el-radio>
                <el-radio label="2">&gt;1.5</el-radio>
                <el-radio label="3">&lt;1</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.zuizhongacR && patientInfo.zuizhongacR.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.acqitar"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">PC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.zuizhongpcR" :disabled="!isEdit">
                <el-radio label="1">0.5</el-radio>
                <el-radio label="2">&gt;0.5</el-radio>
                <el-radio label="3">&lt;0.5</el-radio>
                <el-radio label="4">0.2</el-radio>
                <el-radio label="5">&gt;0.2</el-radio>
                <el-radio label="6">&lt;0.2</el-radio>
                <el-radio label="7">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.zuizhongpcR && patientInfo.zuizhongpcR.includes('7')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.pcRqita"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center">
              <div class="label" style="width: 60px">活动度&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.huodongdur" :disabled="!isEdit">
                <el-radio label="1">1</el-radio>
                <el-radio label="2">1~2</el-radio>
                <el-radio label="3">0.5</el-radio>
                <el-radio label="4">&gt;2</el-radio>
                <el-radio label="5">&lt;0.5</el-radio>
                <el-radio label="6">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.huodongdur && patientInfo.huodongdur.includes('6')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.huogongduqitar"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-top: 10px">
              <div class="label">安定位置&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.andingweizhiR" :disabled="!isEdit">
                <el-radio label="1">居中</el-radio>
                <el-radio label="2">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.andingweizhiR && patientInfo.andingweizhiR.includes('2')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.juzhongqitar"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-top: 10px; font-weight: 700">
              FK&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongfkr"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;TP&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongtpr"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;CP&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongcpr"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;P&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongpr"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;Dia&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongdiar"
                placeholder=""
                class=""
                style="width: 120px"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div style="margin-top: 10px; font-weight: 700">
              过矫量&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongguojiaor"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;JF附加值&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongjfr"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;备注&nbsp;&nbsp;
              <el-input
                :disabled="!isEdit"
                placeholder=""
                v-model="patientInfo.zuizhongbeizhur"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                style="width: 290px"
              ></el-input>
            </div>
          </div>
        </div>
        <div class="row m-t" style="display: flex; align-items: baseline">
          <div style="margin-right: 20px">L:</div>
          <div>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">BC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.yingguangBcL" :disabled="!isEdit">
                <el-radio label="1">4~5</el-radio>
                <el-radio label="2">3~4</el-radio>
                <el-radio label="3">&lt;3</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.yingguangBcL && patientInfo.yingguangBcL.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.qitaBcL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">RC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.yingguangRcL" :disabled="!isEdit">
                <el-radio label="1">1</el-radio>
                <el-radio label="2">&gt;1</el-radio>
                <el-radio label="3">&lt;1</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.yingguangRcL && patientInfo.yingguangRcL.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.qitarcL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">AC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.zuizhongacL" :disabled="!isEdit">
                <el-radio label="1">1~1.5</el-radio>
                <el-radio label="2">&gt;1.5</el-radio>
                <el-radio label="3">&lt;1</el-radio>
                <el-radio label="4">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.zuizhongacL && patientInfo.zuizhongacL.includes('4')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.acqitaL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-bottom: 10px">
              <div class="label">PC&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.zuizhongpcL" :disabled="!isEdit">
                <el-radio label="1">0.5</el-radio>
                <el-radio label="2">&gt;0.5</el-radio>
                <el-radio label="3">&lt;0.5</el-radio>
                <el-radio label="4">0.2</el-radio>
                <el-radio label="5">&gt;0.2</el-radio>
                <el-radio label="6">&lt;0.2</el-radio>
                <el-radio label="7">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.zuizhongpcL && patientInfo.zuizhongpcL.includes('7')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.pcRqitL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center">
              <div class="label" style="width: 60px">活动度&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.huodongduL" :disabled="!isEdit">
                <el-radio label="1">1</el-radio>
                <el-radio label="2">1~2</el-radio>
                <el-radio label="3">0.5</el-radio>
                <el-radio label="4">&gt;2</el-radio>
                <el-radio label="5">&lt;0.5</el-radio>
                <el-radio label="6">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.huodongduL && patientInfo.huodongduL.includes('6')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.huogongduqitaL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-top: 10px">
              <div class="label">安定位置&nbsp;&nbsp;</div>
              <el-radio-group v-model="patientInfo.andingweizhiL" :disabled="!isEdit">
                <el-radio label="1">居中</el-radio>
                <el-radio label="2">其他</el-radio>
              </el-radio-group>
            </div>
            <el-input
              v-if="patientInfo.andingweizhiL && patientInfo.andingweizhiL.includes('2')"
              :disabled="!isEdit"
              placeholder=""
              v-model="patientInfo.juzhongqitaL"
              type="textarea"
              maxlength="200"
              autosize
              show-word-limit
              style="width: 100%; margin-bottom: 10px"
            ></el-input>
            <div style="display: flex; align-items: center; margin-top: 10px; font-weight: 700">
              FK&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongfkL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;TP&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongtpL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;CP&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongcpL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;P&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongpL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;Dia&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongdiaL"
                placeholder=""
                class=""
                style="width: 120px"
                :disabled="!isEdit"
              ></el-input>
            </div>
            <div style="margin-top: 10px; font-weight: 700">
              过矫量&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongguojiaoL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;JF附加值&nbsp;&nbsp;
              <el-input
                v-model="patientInfo.zuizhongjfL"
                placeholder=""
                class=""
                style="width: 100px"
                :disabled="!isEdit"
              ></el-input>
              &nbsp;&nbsp;备注&nbsp;&nbsp;
              <el-input
                :disabled="!isEdit"
                placeholder=""
                v-model="patientInfo.zuizhongbeizhuL"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                style="width: 290px"
              ></el-input>
            </div>
          </div>
        </div>
      </div>
      <div class="m-t">
        <el-form :inline="true" label-position="right" label-width="80px" :model="patientInfo">
          <el-form-item label="上传附件" class="font14" style="margin-bottom: 0px">
            <ImageUpload
              ref="fileUpload"
              :modelValue="patientInfo.fileList"
              :limit="5"
              :disabled="!isEdit"
              @uploadChange="onchange"
            />
          </el-form-item>
        </el-form>
      </div>
      <div
        style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
        v-if="showDoc"
      >
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn m-t" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </el-card>
  </div>
</template>

<script setup name="adapterEstimate">
import UploadFile from '@/components/FileUpload/index.vue'
import { formatFile } from '@/utils/index.js'
import useUserStore from '@/store/modules/user'
const userStore = useUserStore()
const emit = defineEmits(['update'])
const { proxy } = getCurrentInstance()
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
  },
  showDoc: {
    type: Boolean,
    default: false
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
const chufangList = ref([
  {
    value: '远用',
    label: '远用'
  },
  {
    value: '近用',
    label: '近用'
  },
  {
    value: '渐进',
    label: '渐进'
  }
])
const patientInfo = ref({
  shidaiList: [
    {
      sdPingpai: '',
      sdRfk: '',
      sdRt: '',
      sdRp: '',
      sdRdia: '',
      sdRgjl: '',
      sdLfk: '',
      sdLt: '',
      sdLp: '',
      sdLdia: '',
      sdLgjl: ''
    }
  ],
  upComputerRefractionList: [
    {
      rva: '',
      rxs: '',
      rjinva: '',
      lva: '',
      lxs: '',
      ljinva: '',
      glassesSlRX: '',
      glassesSlLX: '',
      glassesJyR: '',
      glassesJyX: '',
      glassesJyRTwo: '',
      glassesJyXTwo: '',
      glassesJyL: '',
      glassesJyXL: '',
      glassesJyLTwo: '',
      glassesJyXLTwo: '',
      yanguanginput: ''
    }
  ],
  // upComputerRefractionList: [{ rva: '', rxs: '', rjinva: '', lva: '', lxs: '', ljinva: '' }],
  glassesJyR: '',
  glassesJyX: '',
  glassesJyRTwo: '',
  glassesJyXTwo: '',
  glassesJyL: '',
  glassesJyXL: '',
  glassesJyLTwo: '',
  glassesJyXLTwo: '',
  yingguangBcR: '',
  qitaBcR: '',
  yingguangRcR: '',
  qitarcR: '',
  zuizhongacR: '',
  acqitar: '',
  zuizhongpcR: '',
  pcRqita: '',
  huodongdur: '',
  huogongduqitar: '',
  andingweizhiR: '',
  juzhongqitar: '',
  zuizhongfkr: '',
  zuizhongtpr: '',
  zuizhongcpr: '',
  zuizhongpr: '',
  zuizhongdiar: '',
  zuizhongguojiaor: '',
  zuizhongjfr: '',
  zuizhongbeizhur: '',
  yingguangBcL: '',
  qitaBcL: '',
  yingguangRcL: '',
  qitarcL: '',
  zuizhongacL: '',
  acqitaL: '',
  zuizhongpcL: '',
  pcRqitL: '',
  huodongduL: '',
  huogongduqitaL: '',
  andingweizhiL: '',
  juzhongqitaL: '',
  zuizhongfkL: '',
  zuizhongtpL: '',
  zuizhongcpL: '',
  zuizhongpL: '',
  zuizhongdiaL: '',
  zuizhongguojiaoL: '',
  zuizhongjfL: '',
  zuizhongbeizhuL: '',
  fileList: [],
  docName: ''
})
watch(
  () => props.data,
  val => {
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = val
      console.log('patientInfo.value::::::::::::::::::::', patientInfo.value.upComputerRefractionList)
    } else {
      resetQuery()
    }
  },
  {
    immediate: true
  }
)
const onchange = val => {
  patientInfo.value.fileList = val
}
function addZhuguan() {
  if (patientInfo.value.upComputerRefractionList.length >= 3) {
    proxy.$modal.msgError('最多可添加三组')
    return
  }
  patientInfo.value.upComputerRefractionList.push({ rva: '', rxs: '', rjinva: '', lva: '', lxs: '', ljinva: '' })
}

function delZhuguan(index) {
  if (patientInfo.value.upComputerRefractionList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.upComputerRefractionList.splice(index, 1)
}
function adds() {
  if (patientInfo.value.upComputerRefractionList.length >= 3) {
    proxy.$modal.msgError('最多可添加三组')
    return
  }
  patientInfo.value.upComputerRefractionList.push({ rva: '', rxs: '', rjinva: '', lva: '', lxs: '', ljinva: '' })
}

function dels(index) {
  if (patientInfo.value.upComputerRefractionList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.upComputerRefractionList.splice(index, 1)
}
function del(index) {
  if (patientInfo.value.shidaiList.length == 1) {
    proxy.$modal.msgError('不可删除！')
    return
  }
  patientInfo.value.shidaiList.splice(index, 1)
}
function add() {
  let len = patientInfo.value.shidaiList.length
  if (len >= 3) {
    proxy.$modal.msgError('最多可填加三组')
    return
  }
  patientInfo.value.shidaiList.push({
    sdPingpai: '',
    sdRfk: '',
    sdRt: '',
    sdRp: '',
    sdRdia: '',
    sdRgjl: '',
    sdLfk: '',
    sdLt: '',
    sdLp: '',
    sdLdia: '',
    sdLgjl: ''
  })
}
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    shidaiList: [
      {
        sdPingpai: '',
        sdRfk: '',
        sdRt: '',
        sdRp: '',
        sdRdia: '',
        sdRgjl: '',
        sdLfk: '',
        sdLt: '',
        sdLp: '',
        sdLdia: '',
        sdLgjl: ''
      }
    ],
    // subjectiveRefraction: [
    //   {
    //     chufang: '远用',
    //     rbcva: '',
    //     rs: '',
    //     rc: '',
    //     rax: '',
    //     rpd: '',
    //     rph: '',
    //     rdd: '',
    //     lbcva: '',
    //     ls: '',
    //     lc: '',
    //     lax: '',
    //     lpd: '',
    //     lph: '',
    //     ldd: '',
    //     asdRRa: '',
    //     sdRX: '',
    //     sdRRTwo: '',
    //     sdRXTwo: '',
    //     sdhLR: '',
    //     sdLX: '',
    //     sdhLRTwo: '',
    //     sdLXTwo: ''
    //   }
    // ],
    upComputerRefractionList: [
      {
        rva: '',
        rxs: '',
        rjinva: '',
        lva: '',
        lxs: '',
        ljinva: '',
        glassesSlRX: '',
        glassesSlLX: '',
        glassesJyR: '',
        glassesJyX: '',
        glassesJyRTwo: '',
        glassesJyXTwo: '',
        glassesJyL: '',
        glassesJyXL: '',
        glassesJyLTwo: '',
        glassesJyXLTwo: '',
        yanguanginput: ''
      }
    ],
    glassesJyR: '',
    glassesJyX: '',
    glassesJyRTwo: '',
    glassesJyXTwo: '',
    glassesJyL: '',
    glassesJyXL: '',
    glassesJyLTwo: '',
    glassesJyXLTwo: '',
    yingguangBcR: '',
    qitaBcR: '',
    yingguangRcR: '',
    qitarcR: '',
    zuizhongacR: '',
    acqitar: '',
    zuizhongpcR: '',
    pcRqita: '',
    huodongdur: '',
    huogongduqitar: '',
    andingweizhiR: '',
    juzhongqitar: '',
    zuizhongfkr: '',
    zuizhongtpr: '',
    zuizhongcpr: '',
    zuizhongpr: '',
    zuizhongdiar: '',
    zuizhongguojiaor: '',
    zuizhongjfr: '',
    zuizhongbeizhur: '',
    yingguangBcL: '',
    qitaBcL: '',
    yingguangRcL: '',
    qitarcL: '',
    zuizhongacL: '',
    acqitaL: '',
    zuizhongpcL: '',
    pcRqitL: '',
    huodongduL: '',
    huogongduqitaL: '',
    andingweizhiL: '',
    juzhongqitaL: '',
    zuizhongfkL: '',
    zuizhongtpL: '',
    zuizhongcpL: '',
    zuizhongpL: '',
    zuizhongdiaL: '',
    zuizhongguojiaoL: '',
    zuizhongjfL: '',
    zuizhongbeizhuL: '',
    fileList: [],
    docName: ''
  }
}

/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  emit('update')
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    glassesJyR: patientInfo.value.glassesJyR,
    glassesJyX: patientInfo.value.glassesJyX,
    glassesJyRTwo: patientInfo.value.glassesJyRTwo,
    glassesJyXTwo: patientInfo.value.glassesJyXTwo,
    glassesJyL: patientInfo.value.glassesJyL,
    glassesJyXL: patientInfo.value.glassesJyXL,
    glassesJyLTwo: patientInfo.value.glassesJyLTwo,
    glassesJyXLTwo: patientInfo.value.glassesJyXLTwo,
    yingguangBcR: patientInfo.value.yingguangBcR,
    qitaBcR: patientInfo.value.qitaBcR,
    yingguangRcR: patientInfo.value.yingguangRcR,
    qitarcR: patientInfo.value.qitarcR,
    zuizhongacR: patientInfo.value.zuizhongacR,
    acqitar: patientInfo.value.acqitar,
    zuizhongpcR: patientInfo.value.zuizhongpcR,
    pcRqita: patientInfo.value.pcRqita,
    huodongdur: patientInfo.value.huodongdur,
    huogongduqitar: patientInfo.value.huogongduqitar,
    andingweizhiR: patientInfo.value.andingweizhiR,
    juzhongqitar: patientInfo.value.juzhongqitar,
    zuizhongfkr: patientInfo.value.zuizhongfkr,
    zuizhongtpr: patientInfo.value.zuizhongtpr,
    zuizhongcpr: patientInfo.value.zuizhongcpr,
    zuizhongpr: patientInfo.value.zuizhongpr,
    zuizhongdiar: patientInfo.value.zuizhongdiar,
    zuizhongguojiaor: patientInfo.value.zuizhongguojiaor,
    zuizhongjfr: patientInfo.value.zuizhongjfr,
    zuizhongbeizhur: patientInfo.value.zuizhongbeizhur,
    yingguangBcL: patientInfo.value.yingguangBcL,
    qitaBcL: patientInfo.value.qitaBcL,
    yingguangRcL: patientInfo.value.yingguangRcL,
    qitarcL: patientInfo.value.qitarcL,
    zuizhongacL: patientInfo.value.zuizhongacL,
    acqitaL: patientInfo.value.acqitaL,
    zuizhongpcL: patientInfo.value.zuizhongpcL,
    pcRqitL: patientInfo.value.pcRqitL,
    huodongduL: patientInfo.value.huodongduL,
    huogongduqitaL: patientInfo.value.huogongduqitaL,
    andingweizhiL: patientInfo.value.andingweizhiL,
    juzhongqitaL: patientInfo.value.juzhongqitaL,
    zuizhongfkL: patientInfo.value.zuizhongfkL,
    zuizhongtpL: patientInfo.value.zuizhongtpL,
    zuizhongcpL: patientInfo.value.zuizhongcpL,
    zuizhongpL: patientInfo.value.zuizhongpL,
    zuizhongdiaL: patientInfo.value.zuizhongdiaL,
    zuizhongguojiaoL: patientInfo.value.zuizhongguojiaoL,
    zuizhongjfL: patientInfo.value.zuizhongjfL,
    zuizhongbeizhuL: patientInfo.value.zuizhongbeizhuL,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    upComputerRefractionList: patientInfo.value.upComputerRefractionList,
    shidaiList: patientInfo.value.shidaiList,
    docName: patientInfo.value.docName
  }
  const contant = { adapterEstimate: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>

<style lang="scss" scoped>
.zhu-guan {
  .m-t {
    margin-top: 20px;
  }
  .body {
    display: flex;
    align-items: center;
  }
  .body-m {
    width: 100%;
  }
  .btn-body {
    margin-left: 15px;
    display: flex;
    height: 30px;
  }
  .row {
    display: flex;
    align-items: center;
    width: 100%;
    .left-body {
      width: 50%;
    }
    .right-body {
      width: 50%;
      margin-right: 20px;
    }
    .row-item {
      width: 100%;
      padding-bottom: 10px;
      display: flex;
      .item-label {
        height: 30px;
      }
      .item-body {
        display: flex;
        align-items: center;
      }
    }
    .item {
      display: flex;
      align-items: center;
      flex-grow: 1;
    }
  }
  .label {
    width: 45px;
  }
  :deep(.el-input__wrapper) {
    width: 70px !important;
  }
  .item-ipt {
    width: calc(100% - 30px);
  }
  .item-text {
    width: 100%;
  }
  .m-b {
    margin-bottom: 10px;
  }
}
.body-shidai {
  .row {
    display: flex;
    align-items: center;
    .row-title {
      width: 100%;
      height: 100%;
      text-align: left;
    }
    .left-body {
      width: 50%;
      height: 100%;
      text-align: center;
    }
    .right-body {
      width: 50%;
      min-height: 30px;
      height: 100%;
      text-align: center;
    }
    .row-item {
      width: 100%;
      display: flex;
      align-items: center;
      padding: 8px;
    }
    .item {
      display: flex;
      align-items: center;
      width: 20%;
      .label {
        min-width: 38px;
        margin-right: 2px;
        margin-left: 8px;
      }
    }
    .right-text {
      height: 50px;
      display: flex;
      align-items: center;
      border: 1px solid #e5e5e5;
      div {
        flex-grow: 1;
      }
    }
    .body-text {
      width: 100%;
      height: 50px;
      border: 1px solid #e5e5e5;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  .m-t-10 {
    margin-top: 10px;
  }
  .m-b-10 {
    margin-bottom: 10px;
  }
  :deep(.el-radio) {
    margin-right: 10px;
  }
  :deep(.el-input__wrapper) {
    width: 70px !important;
  }
  .item-d {
    display: flex;
    align-items: center;
    width: calc(100% - 25px);
  }
  .input-w-180 {
    width: 260px;
  }
  .input-w-50 {
    width: 42px;
  }
  .label-w-20 {
    width: 20px;
    margin-right: 2px;
    margin-left: 2px;
  }
  .label-w-40 {
    width: 40px;
    margin-right: 1px;
    margin-left: 3px;
  }
  .item-b {
    border: 1px solid #e5e5e5;
  }
  .input-w-100 {
    width: 120px;
  }
  .item-p {
    display: flex;
    align-items: center;
  }
  .label-p {
    width: 60px;
  }
}
.m-t {
  margin-top: 20px;
}

.yan-guang {
  .m-t {
    margin-top: 20px;
  }
  .body {
    display: flex;
    align-items: center;
  }
  .btn-body {
    margin-left: 15px;
    display: flex;
    height: 30px;
  }
  .row {
    display: flex;
    align-items: center;
    width: 100%;
    .left-body {
      width: 50%;
    }
    .right-body {
      width: 50%;
      margin-right: 20px;
    }
    .row-item {
      padding-bottom: 10px;
      display: flex;
      .item-label {
        height: 30px;
      }
      .item-body {
        display: flex;
        align-items: center;
      }
    }
    .item {
      display: flex;
      align-items: center;
    }
  }
  .label {
    width: 45px;
  }
  :deep(.el-input__wrapper) {
    width: 70px !important;
  }
}
.ping-gu {
}
</style>
