"use client";

import { useLayoutEffect } from "react";

export default function ThemeInitializer() {
  useLayoutEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      const nextTheme = savedTheme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", nextTheme);
      window.dispatchEvent(new CustomEvent("themechange", { detail: nextTheme }));
    } catch {
      document.documentElement.setAttribute("data-theme", "dark");
      window.dispatchEvent(new CustomEvent("themechange", { detail: "dark" }));
    }
  }, []);

  return null;
}
