/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-09-14 09:48:06
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-07-14 16:21:48
 * @FilePath: \doctorf_oa\src\api\system\reg.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询挂号列表
export function listReg(query) {
  return request({
    url: '/doc/reg/list',
    method: 'get',
    params: query
  })
}

// 查询挂号详细
export function getReg(id) {
  return request({
    url: '/doc/reg/' + id,
    method: 'get'
  })
}

// 新增挂号
export function addReg(data) {
  return request({
    url: '/doc/reg',
    method: 'post',
    data: data
  })
}

// 修改挂号
export function updateReg(data) {
  return request({
    url: '/doc/reg',
    method: 'put',
    data: data
  })
}

// 删除挂号
export function delReg(id) {
  return request({
    url: '/doc/reg/' + id,
    method: 'delete'
  })
}

// 总费用
export function getRegFee(query) {
  return request({
    url: '/doc/reg/fee',
    method: 'get',
    params: query
  })
}

// 挂号信息
export function getRegInfo(logNo) {
  return request({
    url: `/doc/patient/no/${logNo}`,
    method: 'get'
  })
}

// 报到
export function checkInApi(data) {
  return request({
    url: '/doc/reg/clock',
    method: 'post',
    data: data
  })
}
