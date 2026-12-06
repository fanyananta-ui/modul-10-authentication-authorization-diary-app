import { Platform } from "react-native";

const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  (Platform.OS === "web"
    ? "http://localhost:3000"
    : "http://192.168.1.183:3000");

export type User = {
  id: number;
  name: string;
  email: string;
};

export type LoginResult = {
  token: string;
  user: User;
};

export type Diary = {
  id: number;
  user_id: number;
  title: string;
  diary_date: string;
  preview: string;
  body: string;
  mood: string;
  liked: number;
  created_at: string;
  updated_at: string;
};

export type Draft = {
  title: string;
  diary_date: string;
  body: string;
  mood: string;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  method: string = "GET",
  body?: unknown,
  token?: string
): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data.message || "Request gagal"
    );
  }

  return data as T;
}

export function today() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}