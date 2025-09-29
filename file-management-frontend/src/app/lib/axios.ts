"use client";
import axios from "axios";
import Cookies from "js-cookie";
import { refreshToken } from "./services/refreshTokenService";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});
axiosInstance.interceptors.request.use((config) => {
  const token = Cookies.get("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
axiosInstance.interceptors.response.use(
  (response) => {
    console.log("Interceptor response:", response);
    return response;
  },
  async (error) => {
    console.log("rejected request");
    const request = error.config;
    if (!request) return Promise.reject(error);
    console.log(error);
    if (error?.response?.status === 401 && !request._retry) {
      request._retry = true;

      try {
        const newAccessToken = await refreshToken();
        console.log(newAccessToken);
        if (newAccessToken) {
          Cookies.set("token", newAccessToken, { expires: 5 / 60 / 24 });
          request.headers = request.headers || {};
          request.headers["Authorization"] = `Bearer ${newAccessToken}`;

          return axiosInstance(request);
        } else {
          Cookies.remove("token");
          window.location.href = "/login";
        }
      } catch (e) {
        console.log(e);
        window.location.href = "/login";
        Cookies.remove("token");
        console.error("Refresh token failed:", e);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
