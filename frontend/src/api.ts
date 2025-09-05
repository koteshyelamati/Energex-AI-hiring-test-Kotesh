import axios from "axios"

// lumen backend (auth + writes)
export const apiBackend = axios.create({
  baseURL: "http://localhost:8000/api",
});

// node cache backend (reads)
export const apiCache = axios.create({
  baseURL: "http://localhost:4000/cache",
})

// attach token automatically to backend requests
apiBackend.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
