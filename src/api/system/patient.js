import request from '@/utils/request'

// 查询患者信息列表
export function listPatient(query) {
  return request({
    url: '/doc/patient/list',
    method: 'get',
    params: query
  })
}

// 查询患者信息详细
export function getPatient(id) {
  return request({
    url: '/doc/patient/' + id,
    method: 'get'
  })
}

// 新增患者信息
export function addPatient(data) {
  return request({
    url: '/doc/patient',
    method: 'post',
    data: data
  })
}

// 修改患者信息
export function updatePatient(data) {
  return request({
    url: '/doc/patient',
    method: 'put',
    data: data
  })
}

// 删除患者信息
export function delPatient(id) {
  return request({
    url: '/doc/patient/' + id,
    method: 'delete'
  })
}

// 获取叫号人数
export function getRenshuApi(id) {
  return request({
    url: 'getInfo/with/count',
    method: 'get'
  })
}

// 删除家庭成员
export function delPatientChengyuan(id) {
  return request({
    url: `/doc/patient/delete/${id}`,
    method: 'delete'
  })
}

// 相同身份证校验
export function getSameByIdCardApi(idCard) {
  return request({
    url: `/doc/patient/same/${idCard}`,
    method: 'get'
  })
}
