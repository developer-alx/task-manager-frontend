import { apiFetch } from "../api/client";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}

export async function getUsers(): Promise<User[]> {
  return apiFetch<User[]>("/users", {
    method: "GET",
  });
}

export async function createUser(data: CreateUserDTO): Promise<User> {
  return apiFetch<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}