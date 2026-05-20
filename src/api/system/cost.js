/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-09-27 00:48:49
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-09-27 01:12:04
 * @FilePath: \doctorf_oa\src\api\system\cost.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询推荐人折扣积分列表
export function costListApi(query) {
  return request({
    url: '/doc/cost/list',
    method: 'get',
    params: query
  })
}

// 新增推荐人折扣积分
export function addCostApi(data) {
  return request({
    url: '/doc/cost',
    method: 'post',
    data: data
  })
}

// 修改推荐人折扣积分
export function updateCostApi(data) {
  return request({
    url: '/doc/cost',
    method: 'put',
    data: data
  })
}

// 删除推荐人折扣积分
export function delCostApi(id) {
  return request({
    url: '/doc/cost/' + id,
    method: 'delete'
  })
}
