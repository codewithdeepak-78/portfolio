"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const theme = useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") {
        return () => {};
      }

      const handleThemeChange = () => onStoreChange();
      window.addEventListener("themechange", handleThemeChange);

      return () => {
        window.removeEventListener("themechange", handleThemeChange);
      };
    },
    () => {
      if (typeof document === "undefined") {
        return "dark";
      }

      return document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    },
    () => "dark"
  );

  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    window.dispatchEvent(new CustomEvent("themechange", { detail: nextTheme }));
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="mx-auto max-w-7xl">
        <div className="theme-navbar-shell relative overflow-hidden rounded-[1.3rem] border border-white/10 bg-black/55 shadow-[0_20px_80px_rgba(2,8,23,0.45)] backdrop-blur-2xl sm:rounded-[1.75rem]">
          <div className="theme-grid-overlay absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px]" />
          <div className="absolute left-8 top-0 h-20 w-20 rounded-full bg-cyan-400/12 blur-3xl" />
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-blue-500/10 blur-3xl" />

          <nav className="relative z-10 px-3.5 py-3 sm:px-5 sm:py-4">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex min-w-0 items-center gap-3"
              >
                <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-[1.1rem] border border-white/10 bg-gradient-to-br from-cyan-300/40 via-sky-400/30 to-blue-500/40 shadow-[0_10px_35px_rgba(34,211,238,0.28)] sm:h-11 sm:w-11 sm:rounded-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Deepak Kumar profile"
                    fill
                    sizes="44px"
                    className="object-cover"
                    priority
                  />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[0.58rem] uppercase tracking-[0.3em] text-cyan-300/75 sm:text-[0.62rem] sm:tracking-[0.34em]">
                    Portfolio
                  </span>
                  <span className="theme-text-heading truncate text-[0.92rem] font-semibold tracking-[0.04em] sm:text-base sm:tracking-[0.06em]">
                    Deepak Kumar
                  </span>
                </span>
              </Link>

              <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center">
                <div className="theme-card flex items-center gap-1.5 rounded-full border p-1.5 backdrop-blur-md">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="theme-text-muted rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:bg-cyan-400/12 hover:text-cyan-400"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="hidden items-center gap-3 lg:flex">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                  className="theme-card theme-text-muted inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:border-cyan-300/40 hover:text-cyan-300"
                >
                  {theme === "dark" ? (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 3v2.5M12 18.5V21M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M3 12h2.5M18.5 12H21M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
                    </svg>
                  )}
                </button>
              </div>

              <button
                type="button"
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setIsMenuOpen((open) => !open)}
                className="theme-card theme-text-soft inline-flex h-10 w-10 items-center justify-center rounded-[1rem] border transition-colors hover:border-cyan-300/40 hover:text-cyan-300 lg:hidden"
              >
                <svg
                  className={`h-5 w-5 transition-transform duration-300 ${isMenuOpen ? "rotate-90" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {isMenuOpen ? (
                    <path d="M18 6 6 18M6 6l12 12" />
                  ) : (
                    <>
                      <path d="M4 7h16" />
                      <path d="M4 12h16" />
                      <path d="M4 17h16" />
                    </>
                  )}
                </svg>
              </button>
            </div>

          </nav>
        </div>
      </div>

      <div
        className={`theme-backdrop fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 lg:hidden ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
      />

      <aside
        className={`theme-drawer fixed right-0 top-0 z-50 flex h-screen w-[min(88vw,22rem)] flex-col border-l border-white/10 bg-[#050505]/95 p-4 shadow-[-20px_0_80px_rgba(2,8,23,0.55)] backdrop-blur-2xl transition-transform duration-300 lg:hidden sm:p-5 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.34em] text-cyan-300/80">
              Navigation
            </p>
            <p className="theme-text-heading mt-2 text-lg font-semibold">
              Explore Sections
            </p>
          </div>

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="theme-card theme-text-soft inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors hover:border-cyan-300/40 hover:text-cyan-300"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-5 grid gap-2.5">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="theme-card theme-text-soft rounded-[1rem] border px-4 py-3 text-sm font-medium transition-colors duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="theme-card theme-text-soft inline-flex w-full items-center justify-center rounded-[1rem] border px-4 py-3 text-sm font-medium transition-colors duration-200 hover:border-cyan-300/30 hover:text-cyan-300"
          >
            {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          </button>
        </div>

        <div className="mt-auto border-t border-white/10 pt-5">
          <Link
            href="/skills"
            onClick={closeMenu}
            className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-5 py-3 text-sm font-bold text-black"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400" />
            <span className="relative z-10">Start a Project</span>
          </Link>
        </div>
      </aside>
    </header>
  );
}
