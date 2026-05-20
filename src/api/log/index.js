/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-12-09 16:21:14
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2023-12-09 16:23:01
 * @FilePath: \doctorf_oa\src\api\log\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 表单日志
export function logListApi(query) {
  return request({
    url: '/doc/form/log/list',
    method: 'get',
    params: query
  })
}
