const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3333";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const refreshToken =
    typeof window !== "undefined"
      ? localStorage.getItem("refreshToken")
      : null;

  const buildHeaders = (accessToken: string | null): HeadersInit => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> | undefined),
    };
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
    return headers;
  };

  let response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: buildHeaders(token),
  });

  if (response.status === 401 && refreshToken && path !== "/login" && path !== "/refresh-token") {
    const refreshResponse = await fetch(`${API_URL}/refresh-token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });

    if (!refreshResponse.ok) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
        window.location.href = "/login";
      }
      throw new Error("Session expired");
    }

    const data = await refreshResponse.json();
    localStorage.setItem("token", data.accessToken);
    document.cookie = `token=${data.accessToken}; path=/`;

    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: buildHeaders(data.accessToken),
    });
  }

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message || "API request failed");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}
