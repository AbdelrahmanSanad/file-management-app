"use client";
import axiosInstance from "./axios";
import { refreshToken } from "./services/refreshTokenService";
import Cookies from "js-cookie";

axiosInstance.interceptors.response.use(
  (response) => {
    console.log("Interceptor response:", response);
    return response;
  },
  async (error) => {
    console.log("rejected request");
    const request = error.config;
    if (!request) return Promise.reject(error);

    if (error?.response?.status === 401 && !request._retry) {
      request._retry = true;

      try {
        const newAccessToken = await refreshToken();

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
        console.error("Refresh token failed:", e);
        Cookies.remove("token");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);
