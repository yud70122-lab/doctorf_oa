/*
 * @Author: yudong yudong@dlaero.com
 * @Date: 2023-06-20 22:16:09
 * @LastEditors: yudong yudong@dlaero.com
 * @LastEditTime: 2024-01-14 15:06:02
 * @FilePath: \doctorf_oa\src\api\system\form.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 查询单列表
export function listForm(query) {
  return request({
    url: '/doc/form/list',
    method: 'get',
    params: query
  })
}

// 查询单详细
export function getForm(id) {
  return request({
    url: '/doc/form/' + id,
    method: 'get'
  })
}

// 新增单
export function addForm(data) {
  return request({
    url: '/doc/form',
    method: 'post',
    data: data
  })
}

// 修改单
export function updateForm(data) {
  return request({
    url: '/doc/form',
    method: 'put',
    data: data
  })
}

// 删除单
export function delForm(id) {
  return request({
    url: '/doc/form/' + id,
    method: 'delete'
  })
}

// 新增生物测量仪
export function addPhyApi(data) {
  return request({
    url: '/doc/phy',
    method: 'post',
    data: data
  })
}

// 查询生物测量仪列表
export function getPhyListApi(query) {
  return request({
    url: '/doc/phy/list',
    method: 'get',
    params: query
  })
}

// 查询生物测量仪日期
export function getDateApi(patientId) {
  return request({
    url: `/doc/phy/patient/${patientId}`,
    method: 'get'
  })
}

// 知情同意书签字
export function getImgApi(query) {
  return request({
    url: `/doc/image/list`,
    method: 'get',
    params: query
  })
}

// 新增医生签名关系
export function addImgApi(data) {
  return request({
    url: `/doc/image`,
    method: 'post',
    data: data
  })
}

// 患者档案就诊记录
export function visitRecordsApi(query) {
  return request({
    url: '/doc/form/filter/list',
    method: 'get',
    params: query
  })
}

// 修改问诊记录
export function updateFormApi(data) {
  return request({
    url: `/doc/form/edit`,
    method: 'post',
    data: data
  })
}

// 首日
export function setShouriApi(data) {
  return request({
    url: '/doc/patient/fist/date',
    method: 'post',
    data: data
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

// 医生预约时段列表查询
export function _docBookList(query) {
  return request({
    url: '/doc/book/list',
    method: 'get',
    params: query
  })
}

// 新增医生预约时段
export function docBookApi(data) {
  return request({
    url: `/doc/book/init`,
    method: 'post',
    data: data
  })
}

// 更新医生预约时段
export function updateDocBook(data) {
  return request({
    url: `/doc/book`,
    method: 'put',
    data: data
  })
}

// 获取关联详情
export function getDocBook(id) {
  return request({
    url: `/doc/book/${id}`,
    method: 'get'
  })
}

// 创建关联关系
export function addRelationBook(data) {
  return request({
    url: `/doc/book`,
    method: 'post',
    data: data
  })
}

// 修改关联关系
export function updateRelationBook(data) {
  return request({
    url: `/doc/book`,
    method: 'put',
    data: data
  })
}

//删除医生预约时段信息
export function _delDocBook(id) {
  return request({
    url: '/doc/book/' + id,
    method: 'delete'
  })
}

// 医生预约时段列表查询
export function getDocListApi(query) {
  return request({
    url: '/doc/book/doc/list',
    method: 'get',
    params: query
  })
}

// 医生预约时段日期列表查询
export function getDateListApi(query) {
  return request({
    url: '/doc/book/date/list',
    method: 'get',
    params: query
  })
}

// 删除关联关系
export function delRelationBook(data) {
  return request({
    url: `/doc/book/del/doc?docId=${data.docId}`,
    method: 'post'
  })
}

// 删除预约日期
export function delDateApi(data) {
  return request({
    url: data.preTime ? `/doc/book/del/date?docId=${data.docId}&deptId=${data.deptId}&docName=${data.docName}&preDate=${data.preDate}&preTime=${data.preTime}` : `/doc/book/del/date?docId=${data.docId}&deptId=${data.deptId}&docName=${data.docName}&preDate=${data.preDate}`,
    method: 'post',
    data: data
  })
}
