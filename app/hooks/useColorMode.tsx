"use client";
import { useEffect } from "react";
import useLocalStorage from "./useLocalStorage";
import useThemeStore from "../store/themeStore";

const useColorMode = () => {
  const [colorMode, setColorMode] = useLocalStorage("color-theme", "light");
  const { themeMode, setThemeMode } = useThemeStore();

  useEffect(() => {
    setThemeMode(colorMode);
  }, [colorMode, setThemeMode]);

  useEffect(() => {
    const className = "dark";
    const bodyClass = window.document.body.classList;

    if (colorMode === "dark") {
      bodyClass.add(className);
    } else {
      bodyClass.remove(className);
    }
  }, [themeMode]);

  return [colorMode, setColorMode];
};

export default useColorMode;
