import Axios, { type InternalAxiosRequestConfig } from "axios";
export const axios = Axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  config.headers.Accept = "application/json";
  return config;
}


axios.interceptors.request.use(authRequestInterceptor);
axios.interceptors.response.use(
  (response) => {
    return response;
  },
  error => {
    if (error.response?.data?.message) {
      const apiError = new Error(error.response.data.message);
      Object.assign(apiError, { response: error.response });
      return Promise.reject(apiError);
    }
    return Promise.reject(error);
  }
);
