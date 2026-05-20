<!-- 视力检查 -->
<template>
  <div class="sight-test-room">
    <div style="margin-bottom: 10px">
      <el-radio-group v-model="patientInfo.showForm">
        <el-radio label="1">隐藏表单</el-radio>
        <el-radio label="2">显示表单</el-radio>
      </el-radio-group>
    </div>
    <template v-if="patientInfo.showForm === '2'">
      <div class="table">
        <!-- <div class="row">
        <h3 class="column c-w-100 signtest-title">
          视&nbsp;&nbsp;功&nbsp;能&nbsp;&nbsp;&nbsp;检&nbsp;&nbsp;&nbsp;查&nbsp;&nbsp;&nbsp;表
        </h3>
      </div> -->
        <div class="row">
          <div class="column c-w-30 column-item">检查项目</div>
          <div class="column c-w-35 column-item">检查结果</div>
          <div class="column c-w-35 column-item">正常参考值</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">1</div>
          <div class="column c-w-23 column-item">屈光度</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="label">右眼:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.qgyy"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">左眼:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.qgzy"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">——</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item-2">2</div>
          <div class="column c-w-23 column-item-2">Worth's 4 dot</div>
          <div class="column c-w-35 column-item-2">
            <div class="row-item">
              <div class="item">
                <div class="item-body" style="width: calc(100% - 120px)">
                  <el-select
                    v-model="patientInfo.trafficlight"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options1" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
                <div class="label-left" style="width: 120px">个灯/红绿</div>
              </div>
            </div>

            <div class="row-item">
              <div class="item">
                <div class="item-body" style="width: calc(100% - 120px)">
                  <el-select
                    v-model="patientInfo.polarizationlight"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options2" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
                <div class="label-left" style="width: 120px">灯/偏振</div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item-new">
            <div class="column-child undeline-ui">3个绿灯（右眼抑制）, 2个红灯（左眼抑制）</div>
            <div class="column-child">5个灯2红三绿（复现）, 4个灯1红2绿1混合（正常）</div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">3</div>
          <div class="column c-w-23 column-item">立体视</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="label"></div>
                <div class="item-body">
                  <el-input
                    v-model="patientInfo.litishi"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">正确顺序为左下右上（被检查者自己看到的方向）</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">4</div>
          <div class="column c-w-23 column-item">远距隐斜</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="label">水平:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.level"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  (△)
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">垂直:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.vertical"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  (△)
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">
            -1△ ±2△(放置RBI124，LBU64，转动右眼，盯住下方的视标，上方视标移动)
          </div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item-2">5</div>
          <div class="column c-w-23 column-item-2">远距水平融像范围</div>
          <div class="column c-w-35">
            <div class="row-item p-t-l-r-10">
              <div class="item">
                <div class="label">BI (负融像范围NPC) :</div>
              </div>
            </div>
            <div class="row-item undeline-ui p-10">
              <div class="item">
                <div class="label"></div>
                <div class="item-body" style="width: 100%">
                  <el-input
                    v-model="patientInfo.binrv1"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.binrv2"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.binrv3"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
            <div class="row-item p-t-l-r-10">
              <div class="item">
                <div class="label">BO(正融像范围NPC) :</div>
              </div>
            </div>
            <div class="row-item p-10">
              <div class="item">
                <div class="item-body" style="width: 100%">
                  <el-input
                    v-model="patientInfo.boprv1"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.boprv2"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.boprv3"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item-new">
            <div class="column-child undeline-ui">X/5~9/3~5(X/4~10/2~6)</div>
            <div class="column-child">7~11/15~23/8~12(5~13/11~27/6~14)</div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">6</div>
          <div class="column c-w-23 column-item">近距隐斜</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="label">水平:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.rangelevel"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  (△)
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">垂直:</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.rangevertical"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  (△)
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">-3△ ±3△</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">7</div>
          <div class="column c-w-23 column-item">AC/A</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="label">(+1.00)</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.avaPositive"
                    placeholder=""
                    clearable
                    style="width: calc(100% - 80px)"
                    :disabled="!isEdit"
                  />
                  单位（△/D）
                </div>
              </div>
            </div>
            <div class="row-item">
              <div class="item">
                <div class="label">(-1.00)</div>
                <div class="item-body" style="width: calc(100% - 80px)">
                  <el-input
                    v-model="patientInfo.avaNegative"
                    placeholder=""
                    clearable
                    style="width: calc(100% - 80px)"
                    :disabled="!isEdit"
                  />
                  单位（△/D）
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">3~5△/D</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">8</div>
          <div class="column c-w-23 column-item">负相对调节(NRA)</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="item-body" style="width: 100%">
                  <el-input
                    :disabled="!isEdit"
                    v-model="patientInfo.fuxiangtiaojie"
                    placeholder=""
                    clearable
                    style="width: calc(100% - 80px)"
                  />
                  单位（D）
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">+2.00D±0.50D (近视力)</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">9</div>
          <div class="column c-w-23 column-item">调节反应 (BCC)</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="item-body" style="width: 100%">
                  <el-input
                    :disabled="!isEdit"
                    v-model="patientInfo.tijiaojiefanying"
                    placeholder=""
                    clearable
                    style="width: calc(100% - 80px)"
                  />
                  单位（D）
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">+0.25~+0.75 D调节超前&lt; +0.25D调节滞后>+0.75D</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">10</div>
          <div class="column c-w-23 column-item">正相对调节(PRA)</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item">
                <div class="item-body" style="width: 100%">
                  <el-input
                    :disabled="!isEdit"
                    v-model="patientInfo.zhengxiangtiaojie"
                    placeholder=""
                    clearable
                    style="width: calc(100% - 80px)"
                  />
                  单位（D）
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">-2.50D±1.00D(近视力表)</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item-2">11</div>
          <div class="column c-w-23 column-item-2">近距水平融像范围</div>
          <div class="column c-w-35">
            <div class="row-item p-t-l-r-10">
              <div class="item">
                <div class="label">BI (负融像范围NPC) :</div>
              </div>
            </div>
            <div class="row-item undeline-ui p-10">
              <div class="item">
                <div class="label"></div>
                <div class="item-body" style="width: 100%">
                  <el-input
                    v-model="patientInfo.nearbinrv1"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.nearbinrv2"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.nearbinrv3"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
            <div class="row-item p-t-l-r-10">
              <div class="item">
                <div class="label">BO(正融像范围NPC) :</div>
              </div>
            </div>
            <div class="row-item p-10">
              <div class="item">
                <div class="item-body" style="width: 100%">
                  <el-input
                    v-model="patientInfo.nearboprv1"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.nearboprv2"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                  /
                  <el-input
                    v-model="patientInfo.nearboprv3"
                    placeholder=""
                    clearable
                    style="width: 33%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item-new">
            <div class="column-child undeline-ui">11 ~15/19 ~ 23/10~16(9~17/17~25/8~18)</div>
            <div class="column-child">14~破裂或无模糊点/18 ~28/7 ~15(12~22/15~27/4~18)</div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">12</div>
          <div class="column c-w-23 column-item">调节幅度(AMP)</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item item-3" style="width: 33%">
                <div class="label">右眼:</div>
                <div class="item-body" style="width: calc(100% - 40px)">
                  <el-input
                    v-model="patientInfo.ampzyan"
                    placeholder=""
                    clearable
                    class="item-input"
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
              <div class="item item-3" style="width: 33%">
                <div class="label">左眼:</div>
                <div class="item-body" style="width: calc(100% - 40px)">
                  <el-input
                    v-model="patientInfo.ampzy"
                    placeholder=""
                    clearable
                    class="item-input"
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
              <div class="item item-3" style="width: 33%">
                <div class="label">双眼:</div>
                <div class="item-body" style="width: calc(100% - 40px)">
                  <el-input
                    v-model="patientInfo.ampsy"
                    placeholder=""
                    clearable
                    class="item-input"
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">15-0.25x年龄(查调节近点)</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item-3">13</div>
          <div class="column c-w-23 column-item-3">调节灵敏度:±2.00D(Flipper)</div>
          <div class="column c-w-35 column-item-new-3">
            <div class="row-item column-child undeline-ui">
              <div class="item" style="width: 50%">
                <div class="label" style="width: 30px; min-width: 30px">右眼:</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input
                    v-model="patientInfo.flipperyy"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
                <div>cpm</div>
              </div>
              <div class="item" style="width: 50%">
                <div class="label" style="width: 8px">f</div>
                <div class="item-body" style="width: calc(100% - 22px)">
                  <el-select
                    v-model="patientInfo.tiaojieyou"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in tiaojieArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
            <div class="row-item column-child undeline-ui">
              <div class="item" style="width: 50%">
                <div class="label" style="width: 30px; min-width: 30px">左眼:</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input
                    v-model="patientInfo.flipperzy"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
                <div>cpm</div>
              </div>
              <div class="item" style="width: 50%">
                <div class="label" style="width: 8px">f</div>
                <div class="item-body" style="width: calc(100% - 22px)">
                  <el-select
                    v-model="patientInfo.tiaojiezuo"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in tiaojieArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
            <div class="row-item column-child">
              <div class="item" style="width: 50%">
                <div class="label" style="width: 30px; min-width: 30px">双眼:</div>
                <div class="item-body" style="width: calc(100% - 60px)">
                  <el-input
                    v-model="patientInfo.flippersy"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                </div>
                <div>cpm</div>
              </div>
              <div class="item" style="width: 50%">
                <div class="label" style="width: 8px">f</div>
                <div class="item-body" style="width: calc(100% - 22px)">
                  <el-select
                    :disabled="!isEdit"
                    v-model="patientInfo.tiaojieshuang"
                    class="m-2"
                    placeholder=""
                    size="large"
                    style="width: 100%"
                  >
                    <el-option v-for="item in tiaojieArr" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item-3-new">
            <div class="column-child undeline-ui">11~12cpm (欧普特) 18cpm (视加)</div>
            <div class="column-child undeline-ui">11~12cpm (欧普特) 18cpm (视加)</div>
            <div class="column-child">8cpm(欧普特) 15cpm (视加) ，双眼差≤2cpm</div>
          </div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">14</div>
          <div class="column c-w-23 column-item">集合近点(NPC)</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item" style="width: 50%">
                <div class="label" style="width: 45px; min-width: 45px">破裂点:</div>
                <div class="item-body" style="width: calc(100% - 70px)">
                  <el-input
                    v-model="patientInfo.polie"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  cm
                </div>
              </div>
              <div class="item" style="width: 50%">
                <div class="label" style="width: 35px; min-width: 45px">恢复点:</div>
                <div class="item-body" style="width: calc(100% - 70px)">
                  <el-input
                    v-model="patientInfo.huifu"
                    placeholder=""
                    clearable
                    style="width: 100%"
                    :disabled="!isEdit"
                  />
                  cm
                </div>
              </div>
            </div>
          </div>
          <div class="column c-w-35 column-item">5cm (破裂点&lt;7cm，恢复点&lt;10cm)</div>
        </div>
        <div class="row">
          <div class="column c-w-7 column-item">15</div>
          <div class="column c-w-23 column-item">红绿阅读单位</div>
          <div class="column c-w-35 column-item">
            <div class="row-item">
              <div class="item" style="width: 50%">
                <div class="label" style="width: 15px; min-width: 15px">远:</div>
                <div class="item-body" style="width: calc(100% - 25px)">
                  <el-select
                    v-model="patientInfo.far"
                    class="m-2"
                    placeholder="Select"
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
              <div class="item" style="width: 50%">
                <div class="label" style="width: 15px; min-width: 15px">近:</div>
                <div class="item-body" style="width: calc(100% - 25px)">
                  <el-select
                    v-model="patientInfo.near"
                    class="m-2"
                    placeholder="Select"
                    size="large"
                    style="width: 100%"
                    :disabled="!isEdit"
                  >
                    <el-option v-for="item in options3" :key="item.value" :label="item.label" :value="item.value" />
                  </el-select>
                </div>
              </div>
            </div>
          </div>
          <!-- <div class="column c-w-35 column-item">
          <div class="row-item">
            <div class="item" style="width: 50%">
              <div class="label">远:</div>
              <div class="item-body" style="width: calc(100% - 25px)">
                <el-input v-model="patientInfo.far" placeholder="" clearable style="width: 98%" :disabled="!isEdit" />
              </div>
            </div>
            <div class="item" style="width: 50%">
              <div class="label">近:</div>
              <div class="item-body" style="width: calc(100% - 25px)">
                <el-input v-model="patientInfo.near" placeholder="" clearable style="width: 98%" :disabled="!isEdit" />
              </div>
            </div>
          </div>
        </div> -->
          <div class="column c-w-35 column-item"></div>
        </div>
        <div class="row">
          <div class="column c-w-30 column-item-3">视功能检查分析:</div>
          <div class="column c-w-70 column-item-new-3">
            <div class="row-item" style="padding: 15px">
              <el-checkbox-group
                v-model="patientInfo.jianhcafenxi"
                :disabled="!isEdit"
                style="display: flex; flex-direction: column"
              >
                <el-checkbox label="0">调节过度 { +调节超前 }</el-checkbox>
                <el-checkbox label="1">调节痉挛</el-checkbox>
                <el-checkbox label="2">调节不足 { +调节滞后 }</el-checkbox>
                <el-checkbox label="3">调节不持久</el-checkbox>
                <el-checkbox label="4">调节灵活度不良</el-checkbox>
                <el-checkbox label="5">集合过度</el-checkbox>
                <el-checkbox label="6">集合不足</el-checkbox>
                <el-checkbox label="8">散开过度</el-checkbox>
                <el-checkbox label="7">散开不足</el-checkbox>
                <el-checkbox label="9">融像功能障碍</el-checkbox>
                <el-checkbox label="10">立体视功能障碍</el-checkbox>
                <el-checkbox label="11">内隐斜</el-checkbox>
                <el-checkbox label="12">外隐斜</el-checkbox>
                <el-checkbox label="13">垂直斜 上隐斜/下隐斜</el-checkbox>
              </el-checkbox-group>
            </div>
            <!-- <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem1"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">调节过度 ﹛+调节超前﹜</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem2"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">调节痉挛</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem3"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">调节不足 ﹛+调节滞后﹜</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem4"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">调节不持久</div>
            </div>
          </div>
          <div class="row-item column-child undeline-ui">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem5"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">调节灵活度不良</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem6"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">集合过度</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem7"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">集合不足</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem8"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">散开过度</div>
            </div>
          </div>
          <div class="row-item column-child undeline-ui">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem9"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">散开不足</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem10"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">融像功能障碍</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem11"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">立体视功能障碍</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem12"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">内隐斜</div>
            </div>
          </div>
          <div class="row-item column-child">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem13"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">外隐斜</div>
            </div>
          </div>
          <div class="row-item column-child undeline-ui">
            <div class="item" style="width: 100%">
              <div class="item-body" style="width: calc(100% - 160px)">
                <el-input
                  v-model="patientInfo.analyseItem14"
                  placeholder=""
                  clearable
                  style="width: 99%"
                  :disabled="!isEdit"
                />
              </div>
              <div style="width: 160px">垂直斜﹛上隐斜/下隐斜﹜</div>
            </div>
          </div> -->
          </div>
        </div>
        <div class="row">
          <div class="column c-w-30 summarize-title">视功能训练方案:</div>
          <div class="column c-w-70 summarize">
            <div>一.单眼调节幅度: 1.镜片排序;2.镜片阅读:3.字母表</div>
            <div>二.单眼调节灵敏度: 1.镜片排序; 2.镜片阅读: 3.字母表: 4.单眼Flipper</div>
            <div>三.双眼调节灵敏度: 1.双眼字母表;2.双眼Flipper</div>
            <div>四.建立生理性复视: 1.Brock线;2.集合卡</div>
            <div>五.融像范围: 1.红绿可变矢量图;2.红绿固定矢量图;3.训练棒;4.三合一训练</div>
            <div>六.聚散灵敏度: 1.红绿可变矢量图;2.红绿固定矢量图;3.裂隙尺</div>
            <div>七.自主性集合: 1.救生圈卡;2.偏心圆卡</div>
            <div>八.脱抑制训练: 1.脱抑制卡;2.红绿阅读单位</div>
            <div>九.扫视追随训练: 1.视觉追随练习薄;2.扫视运动练习薄</div>
            <div>十.精细训练:1.手动训练仪;2.手眼连线</div>
            <div>十一.手眼脑协调训练: 1.训练卡;2.训练球;</div>
          </div>
        </div>
      </div>
    </template>
    <div class="up-body">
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
    <el-row class="card-btn" v-if="showBtn">
      <el-button @click="resetQuery">重置</el-button>
      <el-button type="primary" @click="submitForm">提交</el-button>
    </el-row>
  </div>
</template>

<script setup name="sightTestRoom">
import UploadFile from '@/components/FileUpload/index.vue'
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

const options1 = ref([
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '4', value: '4' },
  { label: '5', value: '5' }
])
const options3 = ref([
  { label: '右眼抑制', value: 'righteyeInhibition' },
  { label: '左眼抑制', value: 'lefteyeInhibition' },
  { label: '正常', value: 'normal' }
])
const options2 = ref([
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '4', value: '4' },
  { label: '5', value: '5' }
])
const tiaojieArr = ref([
  { label: '+', value: '2' },
  { label: '-', value: '3' },
  { label: '±', value: '4' }
])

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
  qgyy: '',
  qgzy: '',
  trafficlight: '',
  polarizationlight: '',
  level: '',
  vertical: '',
  binrv1: '',
  binrv2: '',
  binrv3: '',
  boprv1: '',
  boprv2: '',
  boprv3: '',
  rangelevel: '',
  rangevertical: '',
  avaPositive: '',
  avaNegative: '',
  nearbinrv1: '',
  nearbinrv2: '',
  nearbinrv3: '',
  nearboprv1: '',
  nearboprv2: '',
  nearboprv3: '',
  ampyy: '',
  ampzy: '',
  ampzyan: '',
  ampsy: '',
  flipperyy: '',
  tiaojieyou: '',
  flipperzy: '',
  tiaojiezuo: '',
  flippersy: '',
  tiaojieshuang: '',
  near: '',
  far: '',
  polie: '',
  huifu: '',
  // analyseItem1: '',
  // analyseItem2: '',
  // analyseItem3: '',
  // analyseItem4: '',
  // analyseItem5: '',
  // analyseItem6: '',
  // analyseItem7: '',
  // analyseItem8: '',
  // analyseItem9: '',
  // analyseItem10: '',
  // analyseItem11: '',
  // analyseItem12: '',
  // analyseItem13: '',
  // analyseItem14: '',
  fuxiangtiaojie: '',
  tijiaojiefanying: '',
  zhengxiangtiaojie: '',
  fileList: [],
  jianhcafenxi: [],
  showForm: '1',
  docName: ''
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
/** 重置按钮操作 */
function resetQuery() {
  patientInfo.value = {
    qgyy: '',
    qgzy: '',
    trafficlight: '',
    polarizationlight: '',
    level: '',
    vertical: '',
    binrv1: '',
    binrv2: '',
    binrv3: '',
    boprv1: '',
    boprv2: '',
    boprv3: '',
    rangelevel: '',
    rangevertical: '',
    avaPositive: '',
    avaNegative: '',
    nearbinrv1: '',
    nearbinrv2: '',
    nearbinrv3: '',
    nearboprv1: '',
    nearboprv2: '',
    nearboprv3: '',
    ampyy: '',
    ampzy: '',
    ampzyan: '',
    ampzyan: '',
    ampsy: '',
    flipperyy: '',
    tiaojieyou: '',
    flipperzy: '',
    tiaojiezuo: '',
    flippersy: '',
    tiaojieshuang: '',
    near: '',
    far: '',
    polie: '',
    huifu: '',
    // analyseItem1: '',
    // analyseItem2: '',
    // analyseItem3: '',
    // analyseItem4: '',
    // analyseItem5: '',
    // analyseItem6: '',
    // analyseItem7: '',
    // analyseItem8: '',
    // analyseItem9: '',
    // analyseItem10: '',
    // analyseItem11: '',
    // analyseItem12: '',
    // analyseItem13: '',
    // analyseItem14: '',
    fuxiangtiaojie: '',
    tijiaojiefanying: '',
    zhengxiangtiaojie: '',
    fileList: [],
    jianhcafenxi: [],
    showForm: '1',
    docName: ''
  }
}
const onchange = val => {
  patientInfo.value.fileList = val
}

/** 提交按钮 */
function submitForm() {
  patientInfo.value.docName = userStore.name
  emit('update')
}

function getDataFun() {
  const url = formatFile(patientInfo.value.fileList)
  let sq = {
    qgyy: patientInfo.value.qgyy,
    qgzy: patientInfo.value.qgzy,
    trafficlight: patientInfo.value.trafficlight,
    polarizationlight: patientInfo.value.polarizationlight,
    level: patientInfo.value.level,
    vertical: patientInfo.value.vertical,
    binrv1: patientInfo.value.binrv1,
    binrv2: patientInfo.value.binrv2,
    binrv3: patientInfo.value.binrv3,
    boprv1: patientInfo.value.boprv1,
    boprv2: patientInfo.value.boprv2,
    boprv3: patientInfo.value.boprv3,
    rangelevel: patientInfo.value.rangelevel,
    rangevertical: patientInfo.value.rangevertical,
    avaPositive: patientInfo.value.avaPositive,
    avaNegative: patientInfo.value.avaNegative,
    nearbinrv1: patientInfo.value.nearbinrv1,
    nearbinrv2: patientInfo.value.nearbinrv2,
    nearbinrv3: patientInfo.value.nearbinrv3,
    nearboprv1: patientInfo.value.nearboprv1,
    nearboprv2: patientInfo.value.nearboprv2,
    nearboprv3: patientInfo.value.nearboprv3,
    ampyy: patientInfo.value.ampyy,
    ampzy: patientInfo.value.ampzy,
    ampzyan: patientInfo.value.ampzyan,
    ampsy: patientInfo.value.ampsy,
    flipperyy: patientInfo.value.flipperyy,
    tiaojieyou: patientInfo.value.tiaojieyou,
    flipperzy: patientInfo.value.flipperzy,
    tiaojiezuo: patientInfo.value.tiaojiezuo,
    flippersy: patientInfo.value.flippersy,
    tiaojieshuang: patientInfo.value.tiaojieshuang,
    near: patientInfo.value.near,
    far: patientInfo.value.far,
    polie: patientInfo.value.polie,
    huifu: patientInfo.value.huifu,
    // analyseItem1: patientInfo.value.analyseItem1,
    // analyseItem2: patientInfo.value.analyseItem2,
    // analyseItem3: patientInfo.value.analyseItem3,
    // analyseItem4: patientInfo.value.analyseItem4,
    // analyseItem5: patientInfo.value.analyseItem5,
    // analyseItem6: patientInfo.value.analyseItem6,
    // analyseItem7: patientInfo.value.analyseItem7,
    // analyseItem8: patientInfo.value.analyseItem8,
    // analyseItem9: patientInfo.value.analyseItem9,
    // analyseItem10: patientInfo.value.analyseItem10,
    // analyseItem11: patientInfo.value.analyseItem11,
    // analyseItem12: patientInfo.value.analyseItem12,
    // analyseItem13: patientInfo.value.analyseItem13,
    // analyseItem14: patientInfo.value.analyseItem14,
    litishi: patientInfo.value.litishi,
    fuxiangtiaojie: patientInfo.value.fuxiangtiaojie,
    tijiaojiefanying: patientInfo.value.tijiaojiefanying,
    zhengxiangtiaojie: patientInfo.value.zhengxiangtiaojie,
    fileUrl: url,
    fileList: patientInfo.value.fileList,
    jianhcafenxi: patientInfo.value.jianhcafenxi,
    showForm: patientInfo.value.showForm,
    docName: patientInfo.value.docName
  }
  const contant = { sightTestRoom: sq }

  return contant
}

defineExpose({
  getDataFun
})
</script>
<style lang="scss" scoped>
.sight-test-room {
  .table {
    .row {
      width: 100%;
      display: flex;
      .column {
        border: 1px solid #e5e5e5;
      }
    }
  }
  .signtest-title {
    text-align: center;
    line-height: 50px;
    border: 1px solid #e5e5e5;
    font-weight: 800;
    margin: 0px;
  }
  .label-left {
    margin-left: 5px;
  }
  .analyse {
    .item-body {
    }
    .label-left {
      margin: 0 5px 0 10px;
    }
  }
  .column-item {
    text-align: left;
    line-height: 40px;
    padding: 5px 0 5px 20px;
  }
  .column-item-2 {
    text-align: left;
    line-height: 90px;
    padding: 5px 0 5px 20px;
  }
  .column-item-3 {
    text-align: left;
    line-height: 140px;
    padding: 5px 0 5px 20px;
  }
  .column-item-new-3 {
    text-align: left;
    line-height: 140px;
    .row-item .item {
      width: 100%;
      margin-right: 5px;
    }
  }
  .column-item-new-2 {
    text-align: left;
    line-height: 90px;
    .row-item .item {
      width: 100%;
      margin-right: 5px;
    }
  }
  .column-item-new {
    text-align: left;
    line-height: 90px;
    padding: 5px 0px;
  }
  .column-item-3-new {
    text-align: left;
    line-height: 140px;
  }
  .column-child {
    text-align: left;
    line-height: 40px;
    padding: 5px 0 5px 20px;
  }
  .summarize-title {
    line-height: 300px;
    padding-left: 20px;
  }
  .summarize {
    div {
      padding: 5px 0 5px 20px;
    }
  }
  .undeline-ui {
    border-bottom: 1px solid #e5e5e5;
  }
  .c-w-7 {
    width: 7%;
  }
  .c-w-10 {
    width: 10%;
  }
  .c-w-20 {
    width: 20%;
  }
  .c-w-23 {
    width: 23%;
  }
  .c-w-30 {
    width: 30%;
  }
  .c-w-35 {
    width: 35%;
  }
  .c-w-40 {
    width: 40%;
  }
  .c-w-70 {
    width: 70%;
  }
  .c-w-100 {
    width: 100%;
  }
  .b-t {
    border-top: 1px solid #e5e5e5;
  }
  .b-b {
    border-bottom: 1px solid #e5e5e5;
  }
  .b-l {
    border-left: 1px solid #e5e5e5;
  }
  .b-r {
    border-right: 1px solid #e5e5e5;
  }
  .row-item {
    width: 100%;
    display: flex;
    align-items: center;
    .item {
      width: 100%;
      display: flex;
      align-items: center;
      .label {
        margin-right: 5px;
      }
      .item-body {
        display: flex;
        align-items: center;
      }
    }
    .item-3 {
      width: 33%;
    }
    .item-input {
      width: 120px;
    }
  }
  .card-btn {
    margin-top: 20px;
  }
  .m-r-5 {
    margin-left: 5px;
  }
  .p-t-l-r-10 {
    padding: 10px 10px 0 10px;
  }
  .p-10 {
    padding: 10px;
  }
  .up-body {
    margin-top: 15px;
  }
}
</style>
