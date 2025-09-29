"use client";
import { useMutation } from "@tanstack/react-query";
import { signup, AuthPayload, login } from "../services/authService";

export function useSignup() {
  return useMutation({
    mutationFn: (payload: AuthPayload) => signup(payload),
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (payload: AuthPayload) => login(payload),
  });
}
