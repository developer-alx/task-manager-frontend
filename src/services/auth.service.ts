import { apiFetch } from "../api/client";

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export async function login(
  email: string,
  password: string
): Promise<LoginResponse> {

  const data = await apiFetch<LoginResponse>("/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
    }),
  });

  if (typeof window !== "undefined") {

    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    document.cookie = `token=${data.accessToken}; path=/`;
  }

  return data;
}

export function logout() {

  if (typeof window !== "undefined") {

    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");

    document.cookie =
      "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  }
}