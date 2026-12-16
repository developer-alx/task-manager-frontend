"use server";

import { cookies } from "next/headers";

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export async function loginAction(email: string, password: string) {

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    }
  );

  if (!response.ok) {
    throw new Error("Invalid credentials");
  }

  const data: LoginResponse = await response.json();

  const cookieStore = cookies();
  
  (await cookieStore).set("token", data.accessToken, { 
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production"
  });

  (await cookieStore).set("refreshToken", data.refreshToken, {
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production"
  });
}