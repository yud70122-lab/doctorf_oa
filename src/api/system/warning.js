/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-07-06 21:05:07
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-07-11 21:40:22
 * @FilePath: \doctorf_oa\src\api\system\warning.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询阈值列表
export function listWarning(query) {
  return request({
    url: '/doc/warning/list',
    method: 'get',
    params: query
  })
}

// 查询阈值详细
export function getWarning(id) {
  return request({
    url: '/doc/warning/' + id,
    method: 'get'
  })
}

// 新增阈值
export function addWarning(data) {
  return request({
    url: '/doc/warning/batch',
    method: 'post',
    data: data
  })
}

// 修改阈值
export function updateWarning(data) {
  return request({
    url: '/doc/warning',
    method: 'put',
    data: data
  })
}

// 删除阈值
export function delWarning(id) {
  return request({
    url: '/doc/warning/' + id,
    method: 'delete'
  })
}
