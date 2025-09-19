"use client";
import { BASE_URL } from "../../constants/baseUrl";

interface LoginParams {
  username: string;
  password: string;
}

const authProvider = {
  login: async ({ username, password }: LoginParams): Promise<void> => {
    const request = new Request(`${BASE_URL}/admin-auth/login`, {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: new Headers({ "Content-Type": "application/json" }),
    });

    const response = await fetch(request);

    if (response.status < 200 || response.status >= 300) {
      throw new Error(response.statusText);
    }

    const { adminToken } = await response.json();
    localStorage.setItem("adminToken", adminToken);
  },

  logout: (): Promise<void> => {
    localStorage.removeItem("adminToken");
    return Promise.resolve();
  },

  checkAuth: (): Promise<void> => {
    return localStorage.getItem("adminToken") ? Promise.resolve() : Promise.reject();
  },

  checkError: (error: { status: number }): Promise<void> => {
    const status = error.status;
    if (status === 401 || status === 403) {
      localStorage.removeItem("adminToken");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getPermissions: (): Promise<void> => Promise.resolve(),
};

export default authProvider;
