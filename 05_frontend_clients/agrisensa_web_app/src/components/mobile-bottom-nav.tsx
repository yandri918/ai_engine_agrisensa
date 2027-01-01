"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNavigation } from "./navigation-context";
import { useLanguage } from "./language-context";
import {
  LayoutDashboard,
  LineChart,
  FlaskConical,
  FileText,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { isMobileOpen, toggleMobile } = useNavigation();
  const { t } = useLanguage();

  const primaryNavItems = [
    { name: t("bottom_home", "Beranda"), href: "/", icon: LayoutDashboard },
    { name: t("bottom_analyst", "Analyst"), href: "/analyst", icon: LineChart },
    { name: t("bottom_fertilizer", "Pupuk"), href: "/fertilizer", icon: FlaskConical },
    { name: t("bottom_sop", "SOP"), href: "/sop", icon: FileText },
    { name: t("bottom_chat", "AI Chat"), href: "/chat", icon: Sparkles },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#dfe6e1] px-2 py-1.5 safe-area-pb">
      <div className="flex items-center justify-around">
        {primaryNavItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-colors ${
                isActive
                  ? "text-emerald-700 font-semibold"
                  : "text-[#5a6d62] hover:text-[#111c16]"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-emerald-600 stroke-[2.25]" : ""}`} />
              <span className="text-[10px] mt-0.5 tracking-tight">{item.name}</span>
            </Link>
          );
        })}

        {/* Menu Drawer Toggle Button */}
        <button
          onClick={toggleMobile}
          className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg transition-colors ${
            isMobileOpen ? "text-emerald-700 font-semibold" : "text-[#5a6d62] hover:text-[#111c16]"
          }`}
          aria-label="Toggle Navigation Menu"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5 text-emerald-600" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
          <span className="text-[10px] mt-0.5 tracking-tight">{t("bottom_menu", "Menu")}</span>
        </button>
      </div>
    </nav>
  );
}
