/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-12-09 16:21:14
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-07-14 16:31:00
 * @FilePath: \doctorf_oa\src\api\log\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 医生列表
export function doctorListApi(query) {
  return request({
    url: '/system/doc/list',
    method: 'get',
    params: query
  })
}

// 新增医生介绍
export function addDocIntroduceApi(data) {
  return request({
    url: `/system/doc`,
    method: 'post',
    data: data
  })
}

// 更新医生介绍
export function editDocIntroduceApi(data) {
  return request({
    url: `/system/doc`,
    method: 'put',
    data: data
  })
}

// 删除医生介绍
export function deleteDocIntroduceApi(id) {
  return request({
    url: `/system/doc/${id}`,
    method: 'delete'
  })
}
