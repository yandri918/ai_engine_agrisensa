"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Show } from "@clerk/nextjs";
import { useNavigation } from "./navigation-context";
import { useLanguage } from "./language-context";
import {
  X,
  Sprout,
  LayoutDashboard,
  LineChart,
  Leaf,
  BookOpen,
  Cpu,
  MessageSquareCode,
  FileText,
  TrendingUp,
  Calculator,
  Globe,
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();
  const { isMobileOpen, closeMobile } = useNavigation();
  const { t } = useLanguage();

  const navigationSections = [
    {
      title: t("nav_control_center", "Pusat Kontrol"),
      items: [
        { name: t("nav_command_center", "Command Center"), href: "/", icon: LayoutDashboard },
        { name: t("nav_data_analyst", "Data Analyst Eksekutif"), href: "/analyst", icon: LineChart, tag: "AI" },
      ],
    },
    {
      title: t("nav_lab_analysis", "Laboratorium & Analisis"),
      items: [
        { name: t("nav_fertilizer_lab", "Laboratorium Pupuk"), href: "/fertilizer", icon: Leaf },
        { name: t("nav_research_library", "Perpustakaan Riset & SOP"), href: "/documents", icon: BookOpen },
        { name: t("nav_mlops_lab", "Laboratorium MLOps"), href: "/mlops", icon: Cpu, tag: "16" },
        { name: t("nav_ai_assistant", "Asisten AI Agronomi"), href: "/chat", icon: MessageSquareCode },
      ],
    },
    {
      title: t("nav_sim_planning", "Simulasi & Perencanaan"),
      items: [
        { name: t("nav_sop_generator", "Generator SOP Komoditas"), href: "/sop", icon: FileText },
        { name: t("nav_monte_carlo", "Simulasi Monte Carlo"), href: "/monte-carlo", icon: TrendingUp },
        { name: t("nav_rab_generator", "Generator RAB Otomatis"), href: "/rab", icon: Calculator },
        { name: t("nav_market_intel", "Intelijen Pasar"), href: "/market", icon: Globe },
      ],
    },
  ];

  const renderNavContent = () => (
    <div className="flex flex-col justify-between h-full">
      <div className="p-3.5 space-y-5 overflow-y-auto">
        {navigationSections.map((section, sIdx) => (
          <div key={sIdx} className="space-y-1">
            <p className="px-2.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-[#68766e]">
              {section.title}
            </p>
            <nav className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? "bg-emerald-500/12 text-emerald-300 border border-emerald-500/25 font-semibold"
                        : "text-[#98a69e] hover:text-[#edf2ef] hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-emerald-400" : "text-[#68766e]"}`} />
                      <span className="truncate">{item.name}</span>
                    </span>
                    {item.tag && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                          isActive
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-white/5 text-[#68766e]"
                        }`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-white/8 mx-3 mb-3 rounded-lg bg-[#101613] space-y-2">
        <Show when="signed-out">
          <Link
            href="/sign-in"
            onClick={closeMobile}
            className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/20 transition-colors"
          >
            <span>{t("auth_sign_in", "Masuk ke Akun")}</span>
            <span className="text-[10px] font-mono text-emerald-300">Auth</span>
          </Link>
        </Show>

        <div className="flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#98a69e]">
              AgriSensa Engine
            </p>
            <p className="text-[10px] font-medium text-emerald-400">
              {t("status_online", "Sistem Aktif & Terhubung")}
            </p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/8 bg-[#0c110e] shrink-0 min-h-[calc(100vh-3.5rem)] font-sans select-none">
        {renderNavContent()}
      </aside>

      {/* MOBILE SLIDE-IN DRAWER */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-[#060908]/80 backdrop-blur-sm transition-opacity"
            onClick={closeMobile}
          />

          <div className="relative w-4/5 max-w-xs bg-[#0c110e] border-r border-white/10 h-full flex flex-col z-10 shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-white/8">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                  <Sprout className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <span className="font-bold text-sm text-[#edf2ef]">AgriSensa Menu</span>
                  <p className="text-[10px] text-[#98a69e]">Navigasi Terpadu</p>
                </div>
              </div>

              <button
                onClick={closeMobile}
                className="p-1.5 rounded-lg text-[#98a69e] hover:text-[#edf2ef] hover:bg-white/5 border border-white/10"
                aria-label="Tutup Menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pb-6">
              {renderNavContent()}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
