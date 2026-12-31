"use client";

import React from "react";
import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import { ServiceStatusBadge } from "./service-status-badge";
import { LanguageSwitcher } from "./language-switcher";
import { useNavigation } from "./navigation-context";
import { useLanguage } from "./language-context";
import { Sprout, Sparkles, Menu, X, LogIn } from "lucide-react";

export function Navbar() {
  const { isMobileOpen, toggleMobile } = useNavigation();
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-[#0c110e]">
      <div className="flex h-14 items-center justify-between px-4 md:px-6">
        {/* Left: Mobile Hamburger & Logo */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleMobile}
            className="md:hidden p-1.5 rounded-lg text-[#98a69e] hover:text-[#edf2ef] hover:bg-white/5 border border-white/10 transition-colors focus:outline-none"
            aria-label="Buka Menu Navigasi"
          >
            {isMobileOpen ? (
              <X className="h-5 w-5 text-emerald-400" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Sprout className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base tracking-tight text-[#edf2ef] group-hover:text-emerald-400 transition-colors">
                {t("app_name", "AgriSensa AI")}
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[#98a69e] border border-white/10 hidden sm:inline">
                v2.5
              </span>
            </div>
          </Link>
        </div>

        {/* Right: Engine Status, Language Switcher, AI Chat Quick Action & Clerk Auth */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <ServiceStatusBadge />

          <LanguageSwitcher />

          <Link
            href="/chat"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#151d19] hover:bg-[#1a241f] text-[#edf2ef] border border-white/10 text-xs font-semibold transition-colors shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t("open_ai_chat", "AI Chat")}</span>
          </Link>

          {/* Clerk Auth Integration */}
          <div className="flex items-center gap-2 pl-2 border-l border-white/10">
            <Show when="signed-out">
              <Link
                href="/sign-in"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#052014] text-xs font-bold transition-colors shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t("auth_sign_in", "Masuk")}</span>
              </Link>
            </Show>

            <Show when="signed-in">
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-8 w-8 ring-1 ring-emerald-500/40 hover:ring-emerald-400 transition-all",
                  },
                }}
              />
            </Show>
          </div>
        </div>
      </div>
    </header>
  );
}


