import request from '@/utils/request'

// 查询患者信息列表
export function listStatistics(query) {
  return request({
    url: '/doc/statistics/list',
    method: 'get',
    params: query
  })
}

// 查询患者信息列表
export function listStatisticsApi(query, ids) {
  return request({
    url: `/doc/statistics/list/${ids}`,
    method: 'get',
    params: query
  })
}