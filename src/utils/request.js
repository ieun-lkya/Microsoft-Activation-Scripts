import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
  // 🚀 极其关键：只写 /api！让请求发给 Vite，Vite 替你解决跨域！
  baseURL: '/api', 
  timeout: 60000
})

request.interceptors.response.use(
  response => {
    const res = response.data
    if (res.code === 200) {
      return res.data 
    } else {
      ElMessage.error(res.msg || '服务异常')
      return Promise.reject(new Error(res.msg || 'Error'))
    }
  },
  error => {
    console.error('网络请求异常:', error)
    ElMessage.error('网络连接失败，请按 F12 查看控制台报错')
    return Promise.reject(error)
  }
)

const http = {
  get(url, params) { return request.get(url, { params: params?.params ? params.params : params }) },
  post(url, data, config = {}) { return request.post(url, data, config) },
  put(url, data, config = {}) { return request.put(url, data, config) },
  delete(url, params) { return request.delete(url, { params: params?.params ? params.params : params }) }
}

export default http