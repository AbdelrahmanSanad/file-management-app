"use client";

import axiosInstance from "../axios";

export type AuthPayload = {
  email: string;
  password: string;
};

export async function signup(payload: AuthPayload) {
  const response = await axiosInstance.post("/user/signup", payload);
  return response.data;
}

export async function login(
  payload: AuthPayload
): Promise<{ accessToken: string }> {
  const response = await axiosInstance.post("/auth/login", payload);
  return response.data;
}
