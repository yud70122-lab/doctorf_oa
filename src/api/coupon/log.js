import request from '@/utils/request'

// 查询优惠券使用记录列表
export function listLog(query) {
  return request({
    url: '/doc/coupon/log/list',
    method: 'get',
    params: query
  })
}

// 查询优惠券使用记录详细
export function getLog(id) {
  return request({
    url: '/doc/coupon/log/' + id,
    method: 'get'
  })
}

// 新增优惠券使用记录
export function addLog(data) {
  return request({
    url: '/doc/coupon/log',
    method: 'post',
    data: data
  })
}

// 修改优惠券使用记录
export function updateLog(data) {
  return request({
    url: '/doc/coupon/log',  
    method: 'put',
    data: data
  })
}

// 删除优惠券使用记录
export function delLog(id) {
  return request({
    url: '/doc/coupon/log/' + id,
    method: 'delete'
  })
}
