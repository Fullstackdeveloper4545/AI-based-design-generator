"use client";

import { useUserStore } from "@/app/store/userStore";
import { useEffect } from "react";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        useUserStore.getState().setUser(JSON.parse(storedUser));
      }
    }
  }, []);
  return <div className="bg-zinc-900">{children}</div>;
}
