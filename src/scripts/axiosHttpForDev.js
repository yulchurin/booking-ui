import axios from "axios"

const axiosHttpForDev = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-type': 'application/json',
    }
})

axiosHttpForDev.interceptors.request.use(function (config) {
    return config
}, function (error) {
    return Promise.reject(error)
});

axiosHttpForDev.interceptors.response.use(
  response => response,
  error => {
      return Promise.reject(error)
  }
)

export default axiosHttpForDev
