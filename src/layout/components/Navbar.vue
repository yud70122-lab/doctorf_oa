<template>
  <div class="navbar">
    <hamburger
      id="hamburger-container"
      :is-active="appStore.sidebar.opened"
      class="hamburger-container"
      @toggleClick="toggleSideBar"
    />
    <breadcrumb id="breadcrumb-container" class="breadcrumb-container" v-if="!settingsStore.topNav" />
    <top-nav id="topmenu-container" class="topmenu-container" v-if="settingsStore.topNav" />

    <div class="right-menu">
      <template v-if="appStore.device !== 'mobile'">
        <div class="msg-box">
          <el-popover placement="left" :width="400" trigger="click">
            <template #reference>
              <Message style="width: 24px; height: 24px; margin-right: 8px; color: #606266" />
            </template>
            <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
              <el-tab-pane label="我的提醒" name="1">
                <el-table :data="remindList">
                  <el-table-column width="150" prop="patientName" label="患者姓名" />
                  <el-table-column width="100" prop="patientPhone" label="患者电话" />
                  <el-table-column width="300" prop="remindContent" label="提醒说明">
                    <template #default="scope">
                      {{ stripHtml(scope.row.remindContent) }}
                    </template>
                  </el-table-column>
                </el-table>
              </el-tab-pane>
              <el-tab-pane label="我的预约" name="2">
                <el-table :data="reservationList" max-height="250">
                  <el-table-column width="150" prop="patientName" label="患者姓名" />
                  <el-table-column width="100" prop="patientPhone" label="患者电话" />
                  <el-table-column width="300" prop="preContent" label="预约说明">
                    <template #default="scope">
                      {{ scope.row.preContent.slice(3, -4) }}
                    </template>
                  </el-table-column>
                </el-table>
              </el-tab-pane>
            </el-tabs>
          </el-popover>
          <!-- <div class="tip-body"></div> -->
        </div>
        <screenfull id="screenfull" class="right-menu-item hover-effect" />

        <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <size-select id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip>
      </template>
      <div class="avatar-container">
        <el-dropdown @command="handleCommand" class="right-menu-item hover-effect" trigger="click">
          <div class="avatar-wrapper">
            <img :src="userStore.avatar" class="user-avatar" />
            <el-icon><caret-bottom /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <router-link to="/user/profile">
                <el-dropdown-item>个人中心</el-dropdown-item>
              </router-link>
              <el-dropdown-item command="setLayout">
                <span>布局设置</span>
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <span>退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ElMessageBox } from 'element-plus'
import Breadcrumb from '@/components/Breadcrumb'
import TopNav from '@/components/TopNav'
import Hamburger from '@/components/Hamburger'
import Screenfull from '@/components/Screenfull'
import SizeSelect from '@/components/SizeSelect'
import HeaderSearch from '@/components/HeaderSearch'
import RuoYiGit from '@/components/RuoYi/Git'
import RuoYiDoc from '@/components/RuoYi/Doc'
import useAppStore from '@/store/modules/app'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import { listReservation } from '@/api/system/reservation'
import { listRemind } from '@/api/system/remind'
import moment from 'moment'

const appStore = useAppStore()
const userStore = useUserStore()
const settingsStore = useSettingsStore()
const activeName = ref('1')
const reservationList = ref([])
const remindList = ref([])
const num = ref(0)

/** 预约 */
function getBookedList() {
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).format('YYYY-MM-DD')
  listReservation({
    docId: userStore.userId,
    start: `${startDate} 00:00:00`,
    end: `${endDate} 23:59:59`
  }).then(res => {
    if (res?.code === 200) {
      reservationList.value = res.rows
    }
  })
}
function stripHtml(h) {
  if (!h) {
    return ''
  }
  return h.replace(/<[^>]+>/g, '')
}
/** 提醒 */
function getRemindList() {
  let startDate = moment(new Date()).format('YYYY-MM-DD')
  let endDate = moment(new Date()).format('YYYY-MM-DD')
  listRemind({
    docId: userStore.userId,
    start: `${startDate} 00:00:00`,
    end: `${endDate} 23:59:59`
  }).then(res => {
    if (res?.code === 200) {
      remindList.value = res.rows
    }
  })
}

getBookedList()
getRemindList()

function handleClick() {}

function toggleSideBar() {
  appStore.toggleSideBar()
}

function handleCommand(command) {
  switch (command) {
    case 'setLayout':
      setLayout()
      break
    case 'logout':
      logout()
      break
    default:
      break
  }
}

function logout() {
  ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(() => {
      userStore.logOut().then(() => {
        location.href = '/index'
      })
    })
    .catch(() => {})
}

const emits = defineEmits(['setLayout'])
function setLayout() {
  emits('setLayout')
}
watch([() => settingsStore.isRemind, () => settingsStore.iseservation], (newvalue, oldvalue) => {
  getBookedList()
  getRemindList()
})
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;
    display: flex;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }

    .avatar-container {
      margin-right: 40px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        i {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
  .msg-box {
    display: flex;
    align-items: center;
    position: relative;
  }
  .tip-body {
    position: absolute;
    width: 6px;
    background: red;
    height: 6px;
    border-radius: 10px;
    top: 21px;
    left: 9px;
  }
}
</style>
