import { create } from "zustand";
import { useEffect } from "react";

export interface User {
	id: string;
	name: string;
	email: string;
	token: string;
	category?: string;
	clientRole?: string;
	companySize?: string;
	budget?: string;
	deadline?: string;
}

interface UserStore {
	user: User | null;
	token: string | null;
	setUser: (user: User) => void;
	clearUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
	user: null,
	token: null,
	setUser: (user: User) => {
		set({ user });
		if (typeof window !== "undefined") {
			localStorage.setItem("user", JSON.stringify(user));
		}
	},
	clearUser: () => {
		set({ user: null, token: null });
		if (typeof window !== "undefined") {
			localStorage.removeItem("user");
		}
	},
}));


export const useInitialLoad = () => {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
	  if (storedUser == "undefined") return;
      if (storedUser) { 
        useUserStore.getState().setUser(JSON.parse(storedUser));
      }
    }
  }, []);
};
