"use client";

import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "./language-context";
import { Language } from "@/lib/translations";
import { Globe, ChevronDown, Check } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: Language; label: string; flag: string; nativeName: string }[] = [
    { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩", nativeName: "Indonesia" },
    { code: "en", label: "English", flag: "🇬🇧", nativeName: "English" },
    { code: "ja", label: "日本語", flag: "🇯🇵", nativeName: "日本語" },
  ];

  const currentLangObj = languages.find((l) => l.code === language) || languages[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#f6f8f6] hover:bg-[#eff3f0] border border-[#dfe6e1] text-xs font-semibold text-[#111c16] transition-colors"
        aria-label="Pilih Bahasa / Switch Language"
      >
        <span className="text-sm">{currentLangObj.flag}</span>
        <span className="font-bold hidden sm:inline">{currentLangObj.code.toUpperCase()}</span>
        <ChevronDown className={`w-3 h-3 text-[#5a6d62] transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white border border-[#dfe6e1] shadow-lg z-50 p-1.5">
          <div className="px-2.5 py-1.5 text-[10px] font-mono font-semibold text-[#5a6d62] uppercase tracking-wider border-b border-[#dfe6e1] mb-1">
            Pilih Bahasa / Language
          </div>
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                language === l.code
                  ? "bg-emerald-50 text-emerald-800 font-semibold border border-emerald-600/25"
                  : "text-[#36473d] hover:text-[#111c16] hover:bg-[#eff3f0]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-base">{l.flag}</span>
                <span>{l.label}</span>
              </div>
              {language === l.code && <Check className="w-3.5 h-3.5 text-emerald-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
