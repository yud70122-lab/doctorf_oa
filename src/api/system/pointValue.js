/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-08-13 17:52:49
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-09-27 00:11:22
 * @FilePath: \doctorf_oa\src\api\system\pointValue.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询推荐人折扣积分列表
export function listPoint(query) {
  return request({
    url: '/doc/point/value/list',
    method: 'get',
    params: query
  })
}

// 查询推荐人折扣积分详细
export function getPoint(id) {
  return request({
    url: '/doc/point/value' + id,
    method: 'get'
  })
}

// 新增推荐人折扣积分
export function addPoint(data) {
  return request({
    url: '/doc/point/value',
    method: 'post',
    data: data
  })
}

// 修改推荐人折扣积分
export function updatePoint(data) {
  return request({
    url: '/doc/point/value',
    method: 'put',
    data: data
  })
}

// 删除推荐人折扣积分
export function delPoint(id) {
  return request({
    url: '/doc/point/value' + id,
    method: 'delete'
  })
}
