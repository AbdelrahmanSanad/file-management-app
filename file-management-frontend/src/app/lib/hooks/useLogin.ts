"use client";
import { useMutation } from "@tanstack/react-query";
import { AuthPayload, login } from "../services/authService";

export function useLogin() {
  return useMutation({
    mutationFn: (payload: AuthPayload) => login(payload),
  });
}
