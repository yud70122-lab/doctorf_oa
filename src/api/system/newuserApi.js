/*
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2023-07-01 09:02:52
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-11 17:07:24
 * @FilePath: \doctorf_oa\src\api\system\newuserApi.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询新用户列表
export function newuserlist(query) {
  return request({
    url: '/doc/patient/list',
    method: 'get',
    params: query
  })
}

// 查询新用户列表-new
export function newuserlistApi(query) {
  return request({
    url: '/doc/statistics/patient/list',
    method: 'get'
  })
}
