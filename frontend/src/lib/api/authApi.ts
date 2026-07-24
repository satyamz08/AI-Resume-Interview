import { api } from "@/lib/axios";
import type { LoginPayload, SignupPayload, TokenResponse, User } from "@/types/auth";

export const authApi = {
  signup: (payload: SignupPayload) => api.post<TokenResponse>("/auth/signup", payload),
  login: (payload: LoginPayload) => api.post<TokenResponse>("/auth/login", payload),
  me: () => api.get<User>("/auth/me"),
};
