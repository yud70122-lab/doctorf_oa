import axios from 'axios'
import { ElNotification , ElMessageBox, ElMessage, ElLoading } from 'element-plus'
import { getToken } from '@/utils/auth'
import errorCode from '@/utils/errorCode'
import { tansParams, blobValidate } from '@/utils/ruoyi'
import { saveAs } from 'file-saver'
import useUserStore from '@/store/modules/user'

if (import.meta.env.VITE_APP_ENV === 'production') {
  console.log = () => {}
  console.warn = () => {}
  console.error = () => {}
}

const maskSensitiveData = (data) => {
  if (!data) return data
  if (typeof data === 'string') {
    return data
      .replace(/(1[3-9]\d)\d{4}(\d{4})/g, '$1****$2')
      .replace(/(\d{6})\d{8,11}([\dXx])/g, '$1********$2')
  }
  if (typeof data === 'object') {
    const masked = { ...data }
    if (masked.phone) {
      masked.phone = masked.phone.replace(/(1[3-9]\d)\d{4}(\d{4})/g, '$1****$2')
    }
    if (masked.idCard) {
      masked.idCard = masked.idCard.replace(/(\d{6})\d{8,11}([\dXx])/g, '$1********$2')
    }
    return masked
  }
  return data
}

let downloadLoadingInstance;
export let isRelogin = { show: false };
const pendingRequests = new Map()

const generateRequestKey = (config) => {
  const { method, url, data, params } = config
  const dataStr = typeof data === 'object' ? JSON.stringify(data) : String(data || '')
  const paramsStr = typeof params === 'object' ? JSON.stringify(params) : String(params || '')
  return `${method}:${url}:${dataStr}:${paramsStr}`
}

const addPendingRequest = (config) => {
  const key = generateRequestKey(config)
  const controller = new AbortController()
  config.signal = controller.signal
  pendingRequests.set(key, controller)
}

const removePendingRequest = (config) => {
  const key = generateRequestKey(config)
  if (pendingRequests.has(key)) {
    const controller = pendingRequests.get(key)
    controller.abort()
    pendingRequests.delete(key)
  }
}

export const cancelAllPendingRequests = () => {
  pendingRequests.forEach(controller => controller.abort())
  pendingRequests.clear()
}

const requestCache = new Map()
const DEFAULT_REPEAT_INTERVAL = 1000

axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8'
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 10000
})

service.interceptors.request.use(config => {
  const isToken = (config.headers || {}).isToken === false
  const isRepeatSubmit = (config.headers || {}).repeatSubmit === false
  const repeatInterval = (config.headers || {}).repeatSubmitInterval || DEFAULT_REPEAT_INTERVAL

  removePendingRequest(config)
  addPendingRequest(config)

  if (getToken() && !isToken) {
    config.headers['Authorization'] = 'Bearer ' + getToken()
  }

  if (config.method === 'get' && config.params) {
    let url = config.url + '?' + tansParams(config.params);
    url = url.slice(0, -1);
    config.params = {};
    config.url = url;
  }

  if (!isRepeatSubmit && (config.method === 'post' || config.method === 'put')) {
    const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.data || '')}`
    const lastTime = requestCache.get(requestKey) || 0
    const currentTime = Date.now()

    if (currentTime - lastTime < repeatInterval) {
      const message = '数据正在处理，请勿重复提交'
      return Promise.reject(new Error(message))
    }
    requestCache.set(requestKey, currentTime)
  }

  return config
}, error => {
    console.log(error)
    return Promise.reject(error)
})

service.interceptors.response.use(res => {
    removePendingRequest(res.config)

    const code = res.data.code || 200;
    const msg = errorCode[code] || res.data.msg || errorCode['default']

    if (res.request.responseType ===  'blob' || res.request.responseType ===  'arraybuffer') {
      return res.data
    }

    if (code === 401) {
      if (!isRelogin.show) {
        isRelogin.show = true;
        ElMessageBox.confirm('登录状态已过期，您可以继续留在该页面，或者重新登录', '系统提示', { confirmButtonText: '重新登录', cancelButtonText: '取消', type: 'warning' }).then(() => {
          isRelogin.show = false;
          useUserStore().logOut().then(() => {
            location.href = '/index';
          })
      }).catch(() => {
        isRelogin.show = false;
      });
    }
      return Promise.reject('无效的会话，或者会话已过期，请重新登录。')
    } else if (code === 500) {
      const maskedMsg = import.meta.env.VITE_APP_ENV === 'production' ? '系统错误，请稍后重试' : msg
      ElMessage({ message: maskedMsg, type: 'error' })
      return Promise.reject(new Error(maskedMsg))
    } else if (code === 601) {
      ElMessage({ message: msg, type: 'warning' })
      return Promise.reject(new Error(msg))
    } else if (code !== 200) {
      const maskedMsg = import.meta.env.VITE_APP_ENV === 'production' ? '操作失败，请稍后重试' : msg
      ElNotification.error({ title: maskedMsg })
      return Promise.reject('error')
    } else {
      return  Promise.resolve(res.data)
    }
  },
  error => {
    if (error.config) {
      removePendingRequest(error.config)
    }

    if (error.code === 'ERR_CANCELED') {
      return Promise.reject(error)
    }

    let { message } = error;
    if (message == "Network Error") {
      message = "后端接口连接异常";
    } else if (message.includes("timeout")) {
      message = "系统接口请求超时";
    } else if (message.includes("Request failed with status code")) {
      message = "系统接口" + message.substr(message.length - 3) + "异常";
    }
    ElMessage({ message: message, type: 'error', duration: 5 * 1000 })
    return Promise.reject(error)
  }
)

export function download(url, params, filename, config) {
  downloadLoadingInstance = ElLoading.service({ text: "正在下载数据，请稍候", background: "rgba(0, 0, 0, 0.7)", })
  return service.post(url, params, {
    transformRequest: [(params) => { return tansParams(params) }],
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    responseType: 'blob',
    ...config
  }).then(async (data) => {
    const isBlob = blobValidate(data);
    if (isBlob) {
      const blob = new Blob([data])
      saveAs(blob, filename)
    } else {
      const resText = await data.text();
      const rspObj = JSON.parse(resText);
      const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default']
      ElMessage.error(errMsg);
    }
    downloadLoadingInstance.close();
  }).catch((r) => {
    console.error(r)
    ElMessage.error('下载文件出现错误，请联系管理员！')
    downloadLoadingInstance.close();
  })
}

export default service
