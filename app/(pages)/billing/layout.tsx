"use client";

import { useEffect } from "react";
import { useUserStore } from "../../store/userStore";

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
  return <div className="bg-white">{children}</div>;
}
