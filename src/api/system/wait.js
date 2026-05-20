/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:07
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-10-08 23:55:39
 * @FilePath: \doctorf_oa\src\api\system\wait.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询分诊室排队列表
export function listWait(query) {
  return request({
    url: '/doc/wait/list',
    method: 'get',
    params: query
  })
}

// 查询分诊室排队列表
export function listWaitAll(query) {
  return request({
    url: '/doc/wait/all',
    method: 'get',
    params: query
  })
}

// 其他诊室排队列表
export function consultingWaitListApi(query) {
  return request({
    url: '/doc/wait/dispatch/list',
    method: 'get',
    params: query
  })
}

// 查询排队详细
export function getWait(id) {
  return request({
    url: '/doc/wait/' + id,
    method: 'get'
  })
}

// 指派排队
export function addWait(data) {
  return request({
    url: '/doc/wait/dispatch',
    method: 'post',
    data: data
  })
}

// 叫号
export function callWait(data) {
  return request({
    url: '/doc/wait/call',
    method: 'post',
    data: data
  })
}

// 修改排队
export function updateWait(data) {
  return request({
    url: '/doc/wait',
    method: 'put',
    data: data
  })
}

// 删除排队
export function delWait(id) {
  return request({
    url: '/doc/wait/' + id,
    method: 'delete'
  })
}

// 大屏
export function largeListApi(query) {
  return request({
    url: '/doc/wait/screen/list',
    method: 'get',
    params: query
  })
}

// 取消挂号
export function cancelApi(id) {
  return request({
    url: `/doc/wait/${id}`,
    method: 'delete'
  })
}

// 信息
export function getInfoApi(data) {
  return request({
    url: `/doc/reg/card/info`,
    method: 'post',
    data: data
  })
}

// 转诊
export function referralApi(data) {
  return request({
    url: '/doc/wait/transfer',
    method: 'post',
    data: data
  })
}

// 回退
export function backApi(data) {
  return request({
    url: '/doc/wait/back',
    method: 'post',
    data: data
  })
}