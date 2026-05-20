import request from '@/utils/request'

// 查询优惠券和拥有者关系列表
export function listPatient(query) {
  return request({
    url: '/doc/coupon/patient/list',
    method: 'get',
    params: query
  })
}

// 查询优惠券和拥有者关系详细
export function getPatient(id) {
  return request({
    url: '/doc/coupon/patient/' + id,
    method: 'get'
  })
}

// 新增优惠券和拥有者关系
export function addPatient(data) {
  return request({
    url: '/doc/coupon/patient',
    method: 'post',
    data: data
  })
}

// 修改优惠券和拥有者关系
export function updatePatient(data) {
  return request({
    url: '/doc/coupon/patient',
    method: 'put',
    data: data
  })
}

// 删除优惠券和拥有者关系
export function delPatient(id) {
  return request({
    url: '/doc/coupon/patient/' + id,
    method: 'delete'
  })
}

// 优惠卷回退
export function backCoupon(couponCode) {
  return request({
    url: '/doc/coupon/patient/back/' + couponCode,
    method: 'post'
  })
}

// 批量领取优惠券
export function batchGetCoupon(data) {
  return request({
    url: '/doc/coupon/patient/batch',
    method: 'post',
    data: data
  })
}