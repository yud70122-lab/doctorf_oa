import router from './router'
import { ElMessage } from 'element-plus'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { getToken } from '@/utils/auth'
import { isHttp } from '@/utils/validate'
import { isRelogin, cancelAllPendingRequests } from '@/utils/request'
import useUserStore from '@/store/modules/user'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/register']

router.onError((error) => {
  console.error('Router Error:', error)
  NProgress.done()
  if (error.message.includes('Failed to fetch dynamically imported module') || 
      error.message.includes('Loading chunk')) {
    ElMessage.error('页面加载失败，请刷新页面重试')
  } else {
    ElMessage.error('路由跳转异常，请重试')
  }
})

router.beforeEach((to, from, next) => {
  NProgress.start()
  
  cancelAllPendingRequests()
  
  if (getToken()) {
    to.meta.title && useSettingsStore().setTitle(to.meta.title)
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      if (useUserStore().roles.length === 0) {
        isRelogin.show = true
        useUserStore()
          .getInfo()
          .then(() => {
            isRelogin.show = false
            usePermissionStore()
              .generateRoutes()
              .then(accessRoutes => {
                accessRoutes.forEach(route => {
                  if (!isHttp(route.path)) {
                    router.addRoute(route)
                  }
                })
                next({ ...to, replace: true })
              })
          })
          .catch(err => {
            useUserStore()
              .logOut()
              .then(() => {
                ElMessage.error(err)
                next({ path: '/' })
              })
          })
      } else {
        next()
      }
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      next()
    } else {
      next(`/login?redirect=${to.fullPath}`)
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})
