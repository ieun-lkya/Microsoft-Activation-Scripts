import http from '../utils/request'

// 纯本地解析
export const parseOnlyAPI = (formData) => http.post('/admin/parse', formData, { headers: { 'Content-Type': 'multipart/form-data' } })

// 终极一键上传+入库
export const publishMusicAPI = (formData) => http.post('/admin/publish', formData, { headers: { 'Content-Type': 'multipart/form-data' } })

// 上传图片/封面的接口
export const uploadFileAPI = (formData) => http.post('/common/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })

// 将最终确认的表单信息存入 MySQL 数据库
export const addMusicAPI = (musicData) => http.post('/music/add', musicData)

// 删除音乐
export const deleteMusicAPI = (id) => http.delete(`/music/delete/${id}`)

// 更新封面
export const updateCoverAPI = (id, coverUrl) => http.post('/music/updateCover', null, { params: { id, coverUrl } })

// 🚀 获取所有音乐（大厅）- 毒瘤已拔除！
export const getMusicListAPI = () => http.get('/music/list')

// 🚀 呼叫 AI 场景匹配 - 毒瘤已拔除！
export const recommendMusicAPI = (scene) => http.get('/music/ai/recommend', { params: { scene } })