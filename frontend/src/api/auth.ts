import { apiGet, apiPostEmpty, apiPostJson, setAccessToken } from "./client";

export type TokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

export type RegisterResponse = {
  message: string;
  debug_otp?: string | null;
};

export type MeResponse = {
  id: number;
  email: string;
  full_name: string;
  role_id: number;
  is_email_verified: boolean;
};

export async function login(email: string, password: string): Promise<TokenResponse> {
  const data = await apiPostJson<{ email: string; password: string }, TokenResponse>("/auth/login", {
    email,
    password,
  });
  setAccessToken(data.access_token);
  return data;
}

export async function register(fullName: string, email: string, password: string): Promise<RegisterResponse> {
  return apiPostJson<{ full_name: string; email: string; password: string }, RegisterResponse>(
    "/auth/register",
    { full_name: fullName, email, password },
  );
}

export async function verifyEmail(email: string, code: string): Promise<{ message: string }> {
  return apiPostJson<{ email: string; code: string }, { message: string }>("/auth/verify-email", {
    email,
    code,
  });
}

export async function fetchMe(): Promise<MeResponse> {
  return apiGet<MeResponse>("/auth/me");
}

export async function logout(): Promise<void> {
  try {
    await apiPostEmpty("/auth/logout");
  } finally {
    setAccessToken(null);
  }
}

export function googleAuthUrl(): string {
  return `${import.meta.env.VITE_API_URL}/auth/google`;
}
