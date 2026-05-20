<!-- 裂隙灯检查 -->
<template>
  <div class="visual-inspect">
    <div class="item-body">
      <el-tabs tab-position="top" v-model="patientInfo.tabName">
        <el-tab-pane label="初诊" name="初诊">
          <template v-if="patientInfo.tabName === '初诊'">
            <div class="table-row">
              <div class="row-label">主诉：</div>
              <el-input
                v-model="patientInfo.czzhusu"
                placeholder="请输入"
                style="width: 100%"
                :disabled="!isEdit"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                @change="change"
              ></el-input>
            </div>
            <div class="table-row" style="margin-bottom: 15px">
              <div class="row-label">查体：</div>
              <el-input
                v-model="patientInfo.czchati"
                placeholder="请输入"
                style="width: 100%"
                :disabled="!isEdit"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
            <template v-if="!patientInfo.czchati">
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">眼别</span>
                </div>
                <div class="item-table d-f-c">
                  <div class="row-label">R</div>
                </div>
                <div class="item-table d-f-c">
                  <div class="row-label">L</div>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">瞬 目</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czshunmuListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'不完全'">不完全</el-checkbox>
                      <el-checkbox style="width: 140px; height: 32px" label="频率">
                        频率 =
                        <el-input
                          placeholder="  "
                          v-model="patientInfo.czpinlvR"
                          style="width: 80px"
                          :disabled="!isEdit"
                        ></el-input>
                        <div style="position: absolute; top: 0; right: 0; left: 155px; height: 32px; line-height: 32px">
                          次/分
                        </div>
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czscardamyxisL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'不完全'">不完全</el-checkbox>
                      <el-checkbox style="width: 140px; height: 32px" label="频率">
                        频率 =
                        <el-input
                          placeholder="  "
                          v-model="patientInfo.czpinlvL"
                          style="width: 80px"
                          :disabled="!isEdit"
                        ></el-input>
                        <div style="position: absolute; top: 0; right: 0; left: 155px; height: 32px; line-height: 32px">
                          次/分
                        </div>
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">泪液检查</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">BUT：</div>
                    <el-input
                      v-model="patientInfo.czbutR"
                      placeholder="请输入"
                      class="mr24 w180i"
                      :disabled="!isEdit"
                    ></el-input>
                    <div>秒</div>
                  </div>
                  <div class="table-row">
                    <div class="row-label-w">Schirmer I Test：</div>
                    <el-input
                      v-model="patientInfo.czschirmerSecondR"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                    mm/5min
                  </div>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">BUT：</div>
                    <el-input
                      v-model="patientInfo.czbutL"
                      placeholder="请输入"
                      class="mr24 w180i"
                      :disabled="!isEdit"
                    ></el-input>
                    <div>秒</div>
                  </div>
                  <div class="table-row">
                    <div class="row-label-w">Schirmer I Test：</div>
                    <el-input
                      v-model="patientInfo.czschirmerSecondL"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                    mm/5min
                  </div>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">泪 器</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czLeimuListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'泪腺肿大'">泪腺肿大</el-checkbox>
                      <el-checkbox :label="'流泪'">流泪</el-checkbox>
                      <el-checkbox :label="'溢泪'">溢泪</el-checkbox>
                      <el-checkbox :label="'压迫泪囊脓性分泌物'">压迫泪囊脓性分泌物</el-checkbox>
                      <el-checkbox label="其他">其他</el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czLeiqiQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czLeimuListL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'泪腺肿大'">泪腺肿大</el-checkbox>
                      <el-checkbox :label="'流泪'">流泪</el-checkbox>
                      <el-checkbox :label="'溢泪'">溢泪</el-checkbox>
                      <el-checkbox :label="'压迫泪囊脓性分泌物'">压迫泪囊脓性分泌物</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czLeiqiQitaL"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czLeiqiQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">眼球运动</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czYanqiuyundongListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czYanqiuyundongQitaR"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czYanqiuyundongQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czYanqiuyundongListL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czYanqiuyundongQitaL"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czYanqiuyundongQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">眼 睑</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czYanjianListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'睑板腺开口阻塞'">睑板腺开口阻塞</el-checkbox>
                      <el-checkbox :label="'红肿'">红肿</el-checkbox>
                      <el-checkbox :label="'睑板腺囊肿'">睑板腺囊肿</el-checkbox>
                      <el-checkbox :label="'压痛'">压痛</el-checkbox>
                      <el-checkbox :label="'眼睑张力'">
                        眼睑张力
                        <el-select v-model="patientInfo.czYanjianzhangliR" placeholder="请选择" :disabled="!isEdit">
                          <el-option
                            v-for="item in eyelidOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox label="上睑遮盖角膜">
                        上睑遮盖角膜
                        <el-input
                          :disabled="!isEdit"
                          v-model="patientInfo.shangJianzhegaijiaomoR"
                          placeholder="请输入"
                          class="mr24 w80i"
                        ></el-input>
                        mm
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czYanjianQitaR"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czYanjianQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czYanjianListL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'睑板腺开口阻塞'">睑板腺开口阻塞</el-checkbox>
                      <el-checkbox :label="'红肿'">红肿</el-checkbox>
                      <el-checkbox :label="'睑板腺囊肿'">睑板腺囊肿</el-checkbox>
                      <el-checkbox :label="'压痛'">压痛</el-checkbox>
                      <el-checkbox :label="'眼睑张力'">
                        眼睑张力
                        <el-select v-model="patientInfo.czYanjianzhangliL" placeholder="请选择" :disabled="!isEdit">
                          <el-option
                            v-for="item in eyelidOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox label="上睑遮盖角膜">
                        上睑遮盖角膜
                        <el-input
                          :disabled="!isEdit"
                          v-model="patientInfo.shangJianzhegaijiaomoL"
                          placeholder="请输入"
                          class="mr24 w80i"
                        ></el-input>
                        mm
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czYanjianQitaL"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czYanjianQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">睑结膜</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czLianjiemoListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'充血'">充血</el-checkbox>
                      <el-checkbox :label="'乳头'">乳头</el-checkbox>
                      <el-checkbox :label="'滤泡'">滤泡</el-checkbox>
                      <el-checkbox :label="'结石'">结石</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czLianjiemoqitaR"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czLianjiemoqitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czLianjiemoListL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'充血'">充血</el-checkbox>
                      <el-checkbox :label="'乳头'">乳头</el-checkbox>
                      <el-checkbox :label="'滤泡'">滤泡</el-checkbox>
                      <el-checkbox :label="'结石'">结石</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder=""
                  v-model="patientInfo.czLianjiemoqitaL"
                  :autosize="{ minRows: 1, maxRows: 1 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czLianjiemoqitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">球结膜</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czQiUjiemoListR" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'充血'">充血</el-checkbox>
                      <el-checkbox :label="'胬肉'">胬肉</el-checkbox>
                      <el-checkbox :label="'睑裂斑'">睑裂斑</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czQiujieqitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czQiujieqitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czQiUjiemoListL" :disabled="!isEdit">
                      <el-checkbox :label="'正常'">正常</el-checkbox>
                      <el-checkbox :label="'充血'">充血</el-checkbox>
                      <el-checkbox :label="'胬肉'">胬肉</el-checkbox>
                      <el-checkbox :label="'睑裂斑'">睑裂斑</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czQiujieqitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czQiujieqitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">角 膜</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czJiaomoListR" :disabled="!isEdit">
                      <el-checkbox :label="'光滑透明'">光滑透明</el-checkbox>
                      <el-checkbox :label="'横径'" style="height: 80px">
                        横径
                        <div style="padding-left: 5px">
                          <div style="margin-bottom: 5px">
                            <el-input
                              v-model="patientInfo.czJiaomohengjingbtbR"
                              placeholder=""
                              style="width: 150px"
                              :disabled="!isEdit"
                            ></el-input>
                            mm/BTB;
                          </div>
                          <div>
                            <el-input
                              v-model="patientInfo.czJiaomohengjinggtgR"
                              placeholder=""
                              style="width: 150px"
                              :disabled="!isEdit"
                            ></el-input>
                            mm/GTG;
                          </div>
                        </div>
                      </el-checkbox>
                      <el-checkbox :label="'上皮剥脱'">上皮剥脱</el-checkbox>
                      <el-checkbox :label="'浸润'">浸润</el-checkbox>
                      <el-checkbox :label="'水肿'">水肿</el-checkbox>
                      <el-checkbox :label="'瘢痕'">瘢痕</el-checkbox>
                      <el-checkbox :label="'新生血管'">新生血管</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czJiaomoqitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czJiaomoqitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czJiaomoListL" :disabled="!isEdit">
                      <el-checkbox :label="'光滑透明'">光滑透明</el-checkbox>
                      <el-checkbox :label="'横径'" style="height: 80px">
                        横径
                        <div style="padding-left: 5px">
                          <div style="margin-bottom: 5px">
                            <el-input
                              v-model="patientInfo.czJiaomohengjingbtbL"
                              placeholder=""
                              style="width: 150px"
                              :disabled="!isEdit"
                            ></el-input>
                            mm/BTB;
                          </div>
                          <div>
                            <el-input
                              v-model="patientInfo.czJiaomohengjinggtgL"
                              placeholder=""
                              style="width: 150px"
                              :disabled="!isEdit"
                            ></el-input>
                            mm/GTG;
                          </div>
                        </div>
                      </el-checkbox>
                      <el-checkbox :label="'上皮剥脱'">上皮剥脱</el-checkbox>
                      <el-checkbox :label="'浸润'">浸润</el-checkbox>
                      <el-checkbox :label="'水肿'">水肿</el-checkbox>
                      <el-checkbox :label="'瘢痕'">瘢痕</el-checkbox>
                      <el-checkbox :label="'新生血管'">新生血管</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czJiaomoqitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czJiaomoqitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">前 房</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czQianfangListR" :disabled="!isEdit">
                      <el-checkbox :label="'常深'">常深</el-checkbox>
                      <el-checkbox :label="'浅'">浅</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czQianfangQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czQianfangQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czQianfangListL" :disabled="!isEdit">
                      <el-checkbox :label="'常深'">常深</el-checkbox>
                      <el-checkbox :label="'浅'">浅</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czQianfangQitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czQianfangQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">虹 膜</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czHongmoListR" :disabled="!isEdit">
                      <el-checkbox :label="'纹理清晰'">纹理清晰</el-checkbox>
                      <el-checkbox :label="'水肿'">水肿</el-checkbox>
                      <el-checkbox :label="'结节'">结节</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czHongmoQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czHongmoQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czHongmoListL" :disabled="!isEdit">
                      <el-checkbox :label="'纹理清晰'">纹理清晰</el-checkbox>
                      <el-checkbox :label="'水肿'">水肿</el-checkbox>
                      <el-checkbox :label="'结节'">结节</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czHongmoQitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czHongmoQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">瞳 孔</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czTongkongListR" :disabled="!isEdit">
                      <el-checkbox :label="'直径'">
                        直径: 明&nbsp;&nbsp;
                        <el-input
                          v-model="patientInfo.czTongkongOneR"
                          placeholder=""
                          style="width: 50px"
                          :disabled="!isEdit"
                        ></el-input>
                        &nbsp;&nbsp;mm &nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;暗&nbsp;&nbsp;
                        <el-input
                          v-model="patientInfo.czTongkongTwoR"
                          placeholder=""
                          style="width: 50px"
                          :disabled="!isEdit"
                        ></el-input>
                        &nbsp;&nbsp;mm
                      </el-checkbox>
                      <el-checkbox :label="'直接对光反射'">
                        直接对光反射&nbsp;&nbsp;&nbsp;
                        <el-radio-group v-model="patientInfo.czTongkongzhijieR" :disabled="!isEdit">
                          <el-radio :label="1">+</el-radio>
                          <el-radio :label="2">-</el-radio>
                        </el-radio-group>
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czTongkongQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czTongkongQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czTongkongListL" :disabled="!isEdit">
                      <el-checkbox :label="'直径'">
                        直径: 明&nbsp;&nbsp;
                        <el-input
                          v-model="patientInfo.czTongkongOneL"
                          placeholder=""
                          style="width: 50px"
                          :disabled="!isEdit"
                        ></el-input>
                        &nbsp;&nbsp;mm &nbsp;&nbsp;/&nbsp;&nbsp;&nbsp;&nbsp;暗&nbsp;&nbsp;
                        <el-input
                          v-model="patientInfo.czTongkongTwoL"
                          placeholder=""
                          style="width: 50px"
                          :disabled="!isEdit"
                        ></el-input>
                        &nbsp;&nbsp;mm
                      </el-checkbox>
                      <el-checkbox :label="'直接对光反射'">
                        直接对光反射&nbsp;&nbsp;&nbsp;
                        <el-radio-group v-model="patientInfo.czTongkongzhijieL" :disabled="!isEdit">
                          <el-radio :label="1">+</el-radio>
                          <el-radio :label="2">-</el-radio>
                        </el-radio-group>
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                          :disabled="!isEdit"
                          type="textarea"
                          placeholder="其他"
                          v-model="patientInfo.czTongkongQitaL"
                          :autosize="{ minRows: 1, maxRows: 2 }"
                          show-word-limit
                          style="width: 180px"
                        ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czTongkongQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">晶状体</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czJingzhuangtiListR" :disabled="!isEdit">
                      <el-checkbox :label="'透明'">透明</el-checkbox>
                      <el-checkbox :label="'混浊'">
                        混浊
                        <el-select v-model="patientInfo.czJingzhuangHunzhuoR" placeholder="请选择" :disabled="!isEdit">
                          <el-option
                            v-for="item in muddyOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czJingzhuangtiQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czJingzhuangtiQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.czJingzhuangtiListL" :disabled="!isEdit">
                      <el-checkbox :label="'透明'">透明</el-checkbox>
                      <el-checkbox :label="'混浊'">
                        混浊
                        <el-select v-model="patientInfo.czJingzhuangHunzhuoL" placeholder="请选择" :disabled="!isEdit">
                          <el-option
                            v-for="item in muddyOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.czJingzhuangtiQitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.czJingzhuangtiQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row item-mr">
                <div class="table-title-body">
                  <span class="item-table-text">备注</span>
                </div>
                <div class="row-all">
                  <el-input
                    :disabled="!isEdit"
                    type="textarea"
                    placeholder=""
                    v-model="patientInfo.czbeizhuliexi"
                    maxlength="200"
                    autosize
                    show-word-limit
                  ></el-input>
                </div>
              </div>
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
            </template>
          </template>
        </el-tab-pane>
        <el-tab-pane label="复诊" name="复诊">
          <template v-if="patientInfo.tabName === '复诊'">
            <div class="table-row">
              <div class="row-label">主诉：</div>
              <el-input
                v-model="patientInfo.fzzhusu"
                placeholder="请输入"
                style="width: 100%"
                :disabled="!isEdit"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
                @change="change"
              ></el-input>
            </div>
            <div class="table-row" style="margin-bottom: 15px">
              <div class="row-label">查体：</div>
              <el-input
                v-model="patientInfo.fzchati"
                placeholder="请输入"
                style="width: 100%"
                :disabled="!isEdit"
                type="textarea"
                maxlength="200"
                autosize
                show-word-limit
              ></el-input>
            </div>
            <template v-if="!patientInfo.fzchati">
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">眼别</span>
                </div>
                <div class="item-table d-f-c">
                  <div class="row-label">R</div>
                </div>
                <div class="item-table d-f-c">
                  <div class="row-label">L</div>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">镜 片</span>
                </div>
                <div class="item-table">
                  <div class="row-label">清洁度：</div>
                  <el-checkbox-group
                    v-model="patientInfo.fzJingpianQingjieListR"
                    class="check-right"
                    :disabled="!isEdit"
                  >
                    <el-checkbox :label="'(-)'">(-)</el-checkbox>
                    <el-checkbox :label="'(+)'">(+)</el-checkbox>
                    <el-checkbox :label="'(++)'">(++)</el-checkbox>
                    <el-checkbox :label="'(+++)'">(+++)</el-checkbox>
                  </el-checkbox-group>

                  <div class="row-label">划痕：</div>
                  <el-checkbox-group
                    v-model="patientInfo.fzJingpianHuahenListR"
                    class="check-right"
                    :disabled="!isEdit"
                  >
                    <el-checkbox :label="'(-)'">(-)</el-checkbox>
                    <el-checkbox :label="'(+)'">(+)</el-checkbox>
                    <el-checkbox :label="'(++)'">(++)</el-checkbox>
                    <el-checkbox :label="'(+++)'">(+++)</el-checkbox>
                  </el-checkbox-group>

                  <div class="row-label">其他：</div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzJingpianQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                  <!-- <el-input
            :disabled="!isEdit"
            placeholder="请输入"
            type="textarea"
            v-model="patientInfo.fzJingpianQitaR"
            :autosize="{ minRows: 1, maxRows: 1 }"
            show-word-limit
            style="width: 180px"
          ></el-input> -->
                </div>
                <div class="item-table">
                  <div class="row-label">清洁度：</div>
                  <el-checkbox-group
                    v-model="patientInfo.fzJingpianQingjieListL"
                    class="check-right"
                    :disabled="!isEdit"
                  >
                    <el-checkbox :label="'(-)'">(-)</el-checkbox>
                    <el-checkbox :label="'(+)'">(+)</el-checkbox>
                    <el-checkbox :label="'(++)'">(++)</el-checkbox>
                    <el-checkbox :label="'(+++)'">(+++)</el-checkbox>
                  </el-checkbox-group>

                  <div class="row-label">划痕：</div>
                  <el-checkbox-group
                    v-model="patientInfo.fzJingpianHuahenListL"
                    class="check-right"
                    :disabled="!isEdit"
                  >
                    <el-checkbox :label="'(-)'">(-)</el-checkbox>
                    <el-checkbox :label="'(+)'">(+)</el-checkbox>
                    <el-checkbox :label="'(++)'">(++)</el-checkbox>
                    <el-checkbox :label="'(+++)'">(+++)</el-checkbox>
                  </el-checkbox-group>

                  <div class="row-label">其他：</div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzJingpianQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                  <!-- <el-input
            :disabled="!isEdit"
            placeholder="请输入"
            type="textarea"
            v-model="patientInfo.fzJingpianQitaL"
            :autosize="{ minRows: 1, maxRows: 1 }"
            show-word-limit
            style="width: 180px"
          ></el-input> -->
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">眼表健康</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.fzYaobianJkListR" :disabled="!isEdit">
                      <el-checkbox :label="'角膜光滑透明'"></el-checkbox>
                      <el-checkbox :label="'角膜点染'">
                        角膜点染
                        <el-select
                          v-model="patientInfo.fzYaobianJkJiaomodianranR"
                          placeholder="请选择"
                          :disabled="!isEdit"
                        >
                          <el-option
                            v-for="item in cornealStainingOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox :label="'睑板腺开口阻塞'">睑板腺开口阻塞</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.fzYaobianJkQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzYaobianJkQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.fzYaobianJkListL" :disabled="!isEdit">
                      <el-checkbox :label="'角膜光滑透明'"></el-checkbox>
                      <el-checkbox :label="'角膜点染'">
                        角膜点染
                        <el-select
                          v-model="patientInfo.fzYaobianJkJiaomodianranL"
                          placeholder="请选择"
                          :disabled="!isEdit"
                        >
                          <el-option
                            v-for="item in cornealStainingOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-checkbox>
                      <el-checkbox :label="'睑板腺开口阻塞'">睑板腺开口阻塞</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.fzYaobianJkQitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzYaobianJkQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">泪液检查</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">BUT：</div>
                    <el-input
                      v-model="patientInfo.fzbutR"
                      placeholder="请输入"
                      class="mr24 w180i"
                      :disabled="!isEdit"
                    ></el-input>
                    <div>秒</div>
                  </div>
                  <div class="table-row">
                    <div class="row-label-w">Schirmer I Test：</div>
                    <el-input
                      v-model="patientInfo.fzschirmerSecondR"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                    mm/5min
                  </div>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">BUT：</div>
                    <el-input
                      v-model="patientInfo.fzbutL"
                      placeholder="请输入"
                      class="mr24 w180i"
                      :disabled="!isEdit"
                    ></el-input>
                    <div>秒</div>
                  </div>
                  <div class="table-row">
                    <div class="row-label-w">Schirmer I Test：</div>
                    <el-input
                      v-model="patientInfo.fzschirmerSecondL"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                    mm/5min
                  </div>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">配适状态</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.fzShipeizhuangtaiListR" :disabled="!isEdit">
                      <el-checkbox :label="'Ⅰ级'">Ⅰ级</el-checkbox>
                      <el-checkbox :label="'Ⅱ级'">Ⅱ级</el-checkbox>
                      <el-checkbox :label="'Ⅲ级'">Ⅲ级</el-checkbox>
                      <el-checkbox :label="'Ⅳ级'">Ⅳ级</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.fzShipeizhuangtaiQitaR"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzShipeizhuangtaiQitaR"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <el-checkbox-group v-model="patientInfo.fzShipeizhuangtaiListL" :disabled="!isEdit">
                      <el-checkbox :label="'Ⅰ级'">Ⅰ级</el-checkbox>
                      <el-checkbox :label="'Ⅱ级'">Ⅱ级</el-checkbox>
                      <el-checkbox :label="'Ⅲ级'">Ⅲ级</el-checkbox>
                      <el-checkbox :label="'Ⅳ级'">Ⅳ级</el-checkbox>
                      <el-checkbox label="其他">
                        其他
                        <!-- <el-input
                  :disabled="!isEdit"
                  type="textarea"
                  placeholder="其他"
                  v-model="patientInfo.fzShipeizhuangtaiQitaL"
                  :autosize="{ minRows: 1, maxRows: 2 }"
                  show-word-limit
                  style="width: 180px"
                ></el-input> -->
                      </el-checkbox>
                    </el-checkbox-group>
                  </div>
                  <el-input
                    :disabled="!isEdit"
                    placeholder=""
                    v-model="patientInfo.fzShipeizhuangtaiQitaL"
                    type="textarea"
                    maxlength="200"
                    autosize
                    show-word-limit
                    style="width: 100%"
                  ></el-input>
                </div>
              </div>
              <div class="item-row">
                <div class="table-title-body">
                  <span class="item-table-text">片上检影</span>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">R：</div>
                    <el-input
                      v-model="patientInfo.skiascopyOneRR"
                      placeholder="请输入"
                      style="width: 150px; margin-right: 10px"
                      :disabled="!isEdit"
                    ></el-input>
                    <div class="row-label">X</div>
                    <el-input
                      v-model="patientInfo.skiascopyOneXR"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                  <div class="table-row">
                    <div class="row-label">R：</div>
                    <el-input
                      v-model="patientInfo.skiascopyTwoRR"
                      style="width: 150px; margin-right: 10px"
                      placeholder="请输入"
                      :disabled="!isEdit"
                    ></el-input>
                    <div class="row-label">X</div>
                    <el-input
                      v-model="patientInfo.skiascopyTwoXR"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
                <div class="item-table">
                  <div class="table-row">
                    <div class="row-label">L：</div>
                    <el-input
                      v-model="patientInfo.skiascopyOneRL"
                      placeholder="请输入"
                      style="width: 150px; margin-right: 10px"
                      :disabled="!isEdit"
                    ></el-input>
                    <div class="row-label">X</div>
                    <el-input
                      v-model="patientInfo.skiascopyOneXL"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                  <div class="table-row">
                    <div class="row-label">L：</div>
                    <el-input
                      v-model="patientInfo.skiascopyTwoRL"
                      placeholder="请输入"
                      style="width: 150px; margin-right: 10px"
                      :disabled="!isEdit"
                    ></el-input>
                    <div class="row-label">X</div>
                    <el-input
                      v-model="patientInfo.skiascopyTwoXL"
                      placeholder="请输入"
                      class="mr24 w80i"
                      :disabled="!isEdit"
                    ></el-input>
                  </div>
                </div>
              </div>
              <div class="item-row item-mr">
                <div class="table-title-body">
                  <span class="item-table-text">备注</span>
                </div>
                <div class="row-all">
                  <el-input
                    :disabled="!isEdit"
                    type="textarea"
                    placeholder=""
                    v-model="patientInfo.beizhuliexi"
                    maxlength="200"
                    autosize
                    show-word-limit
                  ></el-input>
                </div>
              </div>
              <el-form :inline="true" label-position="right" label-width="80px" :model="patientInfo">
                <el-form-item label="上传附件" class="font14" style="margin-bottom: 0px">
                  <ImageUpload
                    ref="fileUpload"
                    :modelValue="patientInfo.fzFileList"
                    :limit="5"
                    :disabled="!isEdit"
                    @uploadChange="onfzChange"
                  />
                </el-form-item>
              </el-form>
            </template>
          </template>
        </el-tab-pane>
      </el-tabs>
      <div
        style="width: 100%; text-align: right; padding-top: 10px; padding-right: 5px; padding-bottom: 12px"
        v-if="showDoc"
      >
        就诊医生：{{ patientInfo.docName ? patientInfo.docName : '' }}
      </div>
      <el-row class="card-btn" v-if="showBtn">
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="primary" @click="submitForm">提交</el-button>
      </el-row>
    </div>
  </div>
</template>

<script setup name="slitLamp">
import { ref } from '@vue/reactivity'
import { formatFile } from '@/utils/index.js'
import useUserStore from '@/store/modules/user'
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
  },
  showDoc: {
    type: Boolean,
    default: false
  }
})
const reamrkStr = ref('')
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
// const tabName = ref('初诊')
const patientInfo = ref({
  fzzhusu: '',
  fzchati: '',
  czzhusu: '',
  czchati: '',
  tabName: '初诊',
  czshunmuListR: [],
  czpinlvR: '',
  czscardamyxisL: [],
  czpinlvL: '',
  czbutR: '',
  czschirmerSecondR: '',
  czbutL: '',
  czschirmerSecondL: '',
  czLeimuListR: [],
  czLeiqiQitaR: '',
  czLeimuListL: [],
  czLeiqiQitaL: '',
  czYanqiuyundongListR: [],
  czYanqiuyundongQitaR: '',
  czYanqiuyundongListL: [],
  czYanqiuyundongQitaL: '',
  czYanjianListR: [],
  czYanjianzhangliR: '',
  czYanjianQitaR: '',
  czYanjianListL: [],
  czYanjianzhangliL: '',
  czYanjianQitaL: '',
  czLianjiemoListR: [],
  czLianjiemoqitaR: '',
  czLianjiemoListL: [],
  czLianjiemoqitaL: '',
  czQiUjiemoListR: [],
  czQiujieqitaR: '',
  czQiUjiemoListL: [],
  czQiujieqitaL: '',
  czJiaomoListR: [],
  czJiaomohengjingbtbR: '',
  czJiaomohengjinggtgR: '',
  czJiaomoqitaR: '',
  czJiaomoListL: [],
  czJiaomohengjingbtbL: '',
  czJiaomohengjinggtgL: '',
  czJiaomoqitaL: '',
  czQianfangListR: [],
  czQianfangQitaR: '',
  czQianfangListL: [],
  czQianfangQitaL: '',
  czHongmoListR: [],
  czHongmoQitaR: '',
  czHongmoListL: [],
  czHongmoQitaL: '',
  czTongkongListR: [],
  czTongkongOneR: '',
  czTongkongTwoR: '',
  czTongkongzhijieR: '',
  czTongkongQitaR: '',
  czTongkongListL: [],
  czTongkongOneL: '',
  czTongkongTwoL: '',
  czTongkongzhijieL: '',
  czTongkongQitaL: '',
  czJingzhuangtiListR: [],
  czJingzhuangHunzhuoR: '',
  czJingzhuangtiQitaR: '',
  czJingzhuangtiListL: [],
  czJingzhuangHunzhuoL: '',
  czJingzhuangtiQitaL: '',
  fzJingpianQingjieListR: [],
  fzJingpianHuahenListR: [],
  fzJingpianQitaR: '',
  fzJingpianQingjieListL: [],
  fzJingpianHuahenListL: [],
  fzJingpianQitaL: '',
  fzYaobianJkListR: [],
  fzYaobianJkJiaomodianranR: '',
  fzYaobianJkQitaR: '',
  fzYaobianJkListL: [],
  fzYaobianJkJiaomodianranL: '',
  fzYaobianJkQitaL: '',
  fzbutR: '',
  fzschirmerSecondR: '',
  fzbutL: '',
  fzschirmerSecondL: '',
  fzShipeizhuangtaiListR: [],
  fzShipeizhuangtaiQitaR: '',
  fzShipeizhuangtaiListL: [],
  fzShipeizhuangtaiQitaL: '',
  skiascopyOneRR: '',
  skiascopyOneXR: '',
  skiascopyTwoRR: '',
  skiascopyTwoXR: '',
  skiascopyOneRL: '',
  skiascopyOneXL: '',
  skiascopyTwoRL: '',
  skiascopyTwoXL: '',
  shangJianzhegaijiaomoR: '',
  shangJianzhegaijiaomoL: '',
  beizhuliexi: '',
  czbeizhuliexi: '',
  fileList: [],
  fzFileList: [],
  docName: ''
})
watch(
  () => props.data,
  val => {
    if (val && JSON.stringify(val) !== '{}') {
      patientInfo.value = val
      if (!patientInfo.value.tabName) {
        patientInfo.value.tabName = '初诊'
      }
    } else {
      resetQuery()
    }
  },
  {
    immediate: true
  }
)
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    fzzhusu: '',
    fzchati: '',
    czzhusu: '',
    czchati: '',
    czshunmuListR: [],
    czpinlvR: '',
    czscardamyxisL: [],
    czpinlvL: '',
    czbutR: '',
    czschirmerSecondR: '',
    czbutL: '',
    czschirmerSecondL: '',
    czLeimuListR: [],
    czLeiqiQitaR: '',
    czLeimuListL: [],
    czLeiqiQitaL: '',
    czYanqiuyundongListR: [],
    czYanqiuyundongQitaR: '',
    czYanqiuyundongListL: [],
    czYanqiuyundongQitaL: '',
    czYanjianListR: [],
    czYanjianzhangliR: '',
    czYanjianQitaR: '',
    czYanjianListL: [],
    czYanjianzhangliL: '',
    czYanjianQitaL: '',
    czLianjiemoListR: [],
    czLianjiemoqitaR: '',
    czLianjiemoListL: [],
    czLianjiemoqitaL: '',
    czQiUjiemoListR: [],
    czQiujieqitaR: '',
    czQiUjiemoListL: [],
    czQiujieqitaL: '',
    czJiaomoListR: [],
    czJiaomohengjingbtbR: '',
    czJiaomohengjinggtgR: '',
    czJiaomoqitaR: '',
    czJiaomoListL: [],
    czJiaomohengjingbtbL: '',
    czJiaomohengjinggtgL: '',
    czJiaomoqitaL: '',
    czQianfangListR: [],
    czQianfangQitaR: '',
    czQianfangListL: [],
    czQianfangQitaL: '',
    czHongmoListR: [],
    czHongmoQitaR: '',
    czHongmoListL: [],
    czHongmoQitaL: '',
    czTongkongListR: [],
    czTongkongOneR: '',
    czTongkongTwoR: '',
    czTongkongzhijieR: '',
    czTongkongQitaR: '',
    czTongkongListL: [],
    czTongkongOneL: '',
    czTongkongTwoL: '',
    czTongkongzhijieL: '',
    czTongkongQitaL: '',
    czJingzhuangtiListR: [],
    czJingzhuangHunzhuoR: '',
    czJingzhuangtiQitaR: '',
    czJingzhuangtiListL: [],
    czJingzhuangHunzhuoL: '',
    czJingzhuangtiQitaL: '',
    fzJingpianQingjieListR: [],
    fzJingpianHuahenListR: [],
    fzJingpianQitaR: '',
    fzJingpianQingjieListL: [],
    fzJingpianHuahenListL: [],
    fzJingpianQitaL: '',
    fzYaobianJkListR: [],
    fzYaobianJkJiaomodianranR: '',
    fzYaobianJkQitaR: '',
    fzYaobianJkListL: [],
    fzYaobianJkJiaomodianranL: '',
    fzYaobianJkQitaL: '',
    fzbutR: '',
    fzschirmerSecondR: '',
    fzbutL: '',
    fzschirmerSecondL: '',
    fzShipeizhuangtaiListR: [],
    fzShipeizhuangtaiQitaR: '',
    fzShipeizhuangtaiListL: [],
    fzShipeizhuangtaiQitaL: '',
    skiascopyOneRR: '',
    skiascopyOneXR: '',
    skiascopyTwoRR: '',
    skiascopyTwoXR: '',
    skiascopyOneRL: '',
    skiascopyOneXL: '',
    skiascopyTwoRL: '',
    skiascopyTwoXL: '',
    shangJianzhegaijiaomoR: '',
    shangJianzhegaijiaomoL: '',
    beizhuliexi: '',
    czbeizhuliexi: '',
    fileList: [],
    tabName: '初诊',
    fzFileList: [],
    docName: ''
  }
}

/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  emit('update')
}
const onchange = val => {
  patientInfo.value.fileList = val
}

const onfzChange = val => {
  patientInfo.value.fzFileList = val
}

function change(val) {
  emit('ok', val)
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    fzzhusu: patientInfo.value.fzzhusu,
    fzchati: patientInfo.value.fzchati,
    czzhusu: patientInfo.value.czzhusu,
    czchati: patientInfo.value.czchati,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    fzFileList: patientInfo.value.fzFileList,
    czshunmuListR: patientInfo.value.czshunmuListR,
    czpinlvR: patientInfo.value.czpinlvR,
    czscardamyxisL: patientInfo.value.czscardamyxisL,
    czpinlvL: patientInfo.value.czpinlvL,
    czbutR: patientInfo.value.czbutR,
    czschirmerSecondR: patientInfo.value.czschirmerSecondR,
    czbutL: patientInfo.value.czbutL,
    czschirmerSecondL: patientInfo.value.czschirmerSecondL,
    czLeimuListR: patientInfo.value.czLeimuListR,
    czLeiqiQitaR: patientInfo.value.czLeiqiQitaR,
    czLeimuListL: patientInfo.value.czLeimuListL,
    czLeiqiQitaL: patientInfo.value.czLeiqiQitaL,
    czYanqiuyundongListR: patientInfo.value.czYanqiuyundongListR,
    czYanqiuyundongQitaR: patientInfo.value.czYanqiuyundongQitaR,
    czYanqiuyundongListL: patientInfo.value.czYanqiuyundongListL,
    czYanqiuyundongQitaL: patientInfo.value.czYanqiuyundongQitaL,
    czYanjianListR: patientInfo.value.czYanjianListR,
    czYanjianzhangliR: patientInfo.value.czYanjianzhangliR,
    czYanjianQitaR: patientInfo.value.czYanjianQitaR,
    czYanjianListL: patientInfo.value.czYanjianListL,
    czYanjianzhangliL: patientInfo.value.czYanjianzhangliL,
    czYanjianQitaL: patientInfo.value.czYanjianQitaL,
    czLianjiemoListR: patientInfo.value.czLianjiemoListR,
    czLianjiemoqitaR: patientInfo.value.czLianjiemoqitaR,
    czLianjiemoListL: patientInfo.value.czLianjiemoListL,
    czLianjiemoqitaL: patientInfo.value.czLianjiemoqitaL,
    czQiUjiemoListR: patientInfo.value.czQiUjiemoListR,
    czQiujieqitaR: patientInfo.value.czQiujieqitaR,
    czQiUjiemoListL: patientInfo.value.czQiUjiemoListL,
    czQiujieqitaL: patientInfo.value.czQiujieqitaL,
    czJiaomoListR: patientInfo.value.czJiaomoListR,
    czJiaomohengjingbtbR: patientInfo.value.czJiaomohengjingbtbR,
    czJiaomohengjinggtgR: patientInfo.value.czJiaomohengjinggtgR,
    czJiaomoqitaR: patientInfo.value.czJiaomoqitaR,
    czJiaomoListL: patientInfo.value.czJiaomoListL,
    czJiaomohengjingbtbL: patientInfo.value.czJiaomohengjingbtbL,
    czJiaomohengjinggtgL: patientInfo.value.czJiaomohengjinggtgL,
    czJiaomoqitaL: patientInfo.value.czJiaomoqitaL,
    czQianfangListR: patientInfo.value.czQianfangListR,
    czQianfangQitaR: patientInfo.value.czQianfangQitaR,
    czQianfangListL: patientInfo.value.czQianfangListL,
    czQianfangQitaL: patientInfo.value.czQianfangQitaL,
    czHongmoListR: patientInfo.value.czHongmoListR,
    czHongmoQitaR: patientInfo.value.czHongmoQitaR,
    czHongmoListL: patientInfo.value.czHongmoListL,
    czHongmoQitaL: patientInfo.value.czHongmoQitaL,
    czTongkongListR: patientInfo.value.czTongkongListR,
    czTongkongOneR: patientInfo.value.czTongkongOneR,
    czTongkongTwoR: patientInfo.value.czTongkongTwoR,
    czTongkongzhijieR: patientInfo.value.czTongkongzhijieR,
    czTongkongQitaR: patientInfo.value.czTongkongQitaR,
    czTongkongListL: patientInfo.value.czTongkongListL,
    czTongkongOneL: patientInfo.value.czTongkongOneL,
    czTongkongTwoL: patientInfo.value.czTongkongTwoL,
    czTongkongzhijieL: patientInfo.value.czTongkongzhijieL,
    czTongkongQitaL: patientInfo.value.czTongkongQitaL,
    czJingzhuangtiListR: patientInfo.value.czJingzhuangtiListR,
    czJingzhuangHunzhuoR: patientInfo.value.czJingzhuangHunzhuoR,
    czJingzhuangtiQitaR: patientInfo.value.czJingzhuangtiQitaR,
    czJingzhuangtiListL: patientInfo.value.czJingzhuangtiListL,
    czJingzhuangHunzhuoL: patientInfo.value.czJingzhuangHunzhuoL,
    czJingzhuangtiQitaL: patientInfo.value.czJingzhuangtiQitaL,
    fzJingpianQingjieListR: patientInfo.value.fzJingpianQingjieListR,
    fzJingpianHuahenListR: patientInfo.value.fzJingpianHuahenListR,
    fzJingpianQitaR: patientInfo.value.fzJingpianQitaR,
    fzJingpianQingjieListL: patientInfo.value.fzJingpianQingjieListL,
    fzJingpianHuahenListL: patientInfo.value.fzJingpianHuahenListL,
    fzJingpianQitaL: patientInfo.value.fzJingpianQitaL,
    fzYaobianJkListR: patientInfo.value.fzYaobianJkListR,
    fzYaobianJkJiaomodianranR: patientInfo.value.fzYaobianJkJiaomodianranR,
    fzYaobianJkQitaR: patientInfo.value.fzYaobianJkQitaR,
    fzYaobianJkListL: patientInfo.value.fzYaobianJkListL,
    fzYaobianJkJiaomodianranL: patientInfo.value.fzYaobianJkJiaomodianranL,
    fzYaobianJkQitaL: patientInfo.value.fzYaobianJkQitaL,
    fzbutR: patientInfo.value.fzbutR,
    fzschirmerSecondR: patientInfo.value.fzschirmerSecondR,
    fzbutL: patientInfo.value.fzbutL,
    fzschirmerSecondL: patientInfo.value.fzschirmerSecondL,
    fzShipeizhuangtaiListR: patientInfo.value.fzShipeizhuangtaiListR,
    fzShipeizhuangtaiQitaR: patientInfo.value.fzShipeizhuangtaiQitaR,
    fzShipeizhuangtaiListL: patientInfo.value.fzShipeizhuangtaiListL,
    fzShipeizhuangtaiQitaL: patientInfo.value.fzShipeizhuangtaiQitaL,
    skiascopyOneRR: patientInfo.value.skiascopyOneRR,
    skiascopyOneXR: patientInfo.value.skiascopyOneXR,
    skiascopyTwoRR: patientInfo.value.skiascopyTwoRR,
    skiascopyTwoXR: patientInfo.value.skiascopyTwoXR,
    skiascopyOneRL: patientInfo.value.skiascopyOneRL,
    skiascopyOneXL: patientInfo.value.skiascopyOneXL,
    skiascopyTwoRL: patientInfo.value.skiascopyTwoRL,
    skiascopyTwoXL: patientInfo.value.skiascopyTwoXL,
    shangJianzhegaijiaomoR: patientInfo.value.shangJianzhegaijiaomoR,
    shangJianzhegaijiaomoL: patientInfo.value.shangJianzhegaijiaomoL,
    beizhuliexi: patientInfo.value.beizhuliexi,
    czbeizhuliexi: patientInfo.value.czbeizhuliexi,
    tabName: patientInfo.value.tabName,
    docName: patientInfo.value.docName
  }
  const contant = { slitLamp: sq }

  return contant
}

defineExpose({
  getDataFun
})

const eyelidOptions = ref([
  {
    value: '正常',
    label: '正常'
  },
  {
    value: '紧张',
    label: '紧张'
  },
  {
    value: '松弛',
    label: '松弛'
  }
])
const muddyOptions = ref([
  {
    value: '皮质',
    label: '皮质'
  },
  {
    value: '核',
    label: '核'
  },
  {
    value: '前囊膜',
    label: '前囊膜'
  },
  {
    value: '后囊膜',
    label: '后囊膜'
  }
])
const cornealStainingOptions = ref([
  {
    value: '0 级',
    label: '0 级'
  },
  {
    value: 'Ⅰ级',
    label: 'Ⅰ级'
  },
  {
    value: 'Ⅱ级',
    label: 'Ⅱ级'
  },
  {
    value: 'Ⅲ级',
    label: 'Ⅲ级'
  },
  {
    value: 'Ⅳ级',
    label: 'Ⅳ级'
  }
])
</script>

<style scoped>
.visual-inspect {
}
:deep(.el-form-item--default) {
  margin: 0px !important;
}
:deep(.el-form-item) {
  margin: 0px !important;
}
.item-title {
  height: 30px;
  font-size: 14px;
  font-weight: 600;
}
.item-body {
  padding-top: 10px;
}
.item-row {
  display: flex;
}
.table-title-body {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 20%;
  min-width: 150px;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #e5e5e5;
}
.item-table-text {
  font-size: 14px;
  font-weight: 600px !important;
}
.item-table {
  width: 40%;
  padding: 10px;
  box-sizing: border-box;
  border: 1px solid #e5e5e5;
}
.table-row {
  display: flex;
  padding: 2px;
  align-items: center;
}
.row-label {
  width: 60px;
}
.item-table-title {
  font-size: 14px;
  font-weight: 600px !important;
}

.time-body {
  padding-top: 15px;
}
.time-item {
  position: relative;
  min-height: 50px;
}
.time-icon-text {
  position: absolute;
  width: 15px;
  height: 15px;
  right: 21px;
  border-radius: 8px;
  top: 3px;
}
.item-mr {
  margin-bottom: 15px;
}
.check-body {
  padding-left: 10px;
  position: relative;
}
.check-line {
  position: absolute;
  height: 50px;
  border-left: 2px solid;
  top: 7px;
  left: 2px;
}
:deep(.el-form-item__label) {
  width: 100px;
  justify-content: flex-start;
}
:deep(.el-checkbox-group) {
  display: flex;
  flex-direction: column;
}
:deep(.check-right.el-checkbox-group) {
  flex-direction: row !important;
}
.row-label-w {
  width: 115px;
}
:deep(.el-checkbox__label) {
  display: flex;
  align-items: center;
}
:deep(.el-checkbox) {
  margin-top: 5px;
}
:deep(.el-radio) {
  min-width: 0px !important;
  margin-bottom: 0px !important;
}
.d-f-c {
  display: flex;
  justify-content: center;
}
.row-all {
  width: 80%;
  padding: 10px;
  border: 1px solid #e5e5e5;
}
</style>
