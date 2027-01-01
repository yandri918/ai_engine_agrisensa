"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/language-context";
import {
  Sprout,
  TrendingUp,
  Cpu,
  FlaskConical,
  MessageSquareCode,
  Calculator,
  LineChart,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Leaf,
  CloudSun,
  AlertTriangle,
  Sparkles,
  Layers,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Command Center Header */}
      <div className="rounded-xl bg-white border border-[#dfe6e1] p-5 md:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-600/20 text-emerald-700 text-[11px] font-mono">
              <Zap className="w-3 h-3" />
              <span>{t("dash_hero_badge", "DeepSeek AI & MLOps Engine Live")}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#111c16]">
              AgriSensa <span className="text-emerald-600">Command Center</span>
            </h1>
            <p className="text-xs md:text-sm text-[#4b5d52] max-w-2xl leading-relaxed">
              {t("dash_hero_desc", "Pusat kendali pertanian cerdas presisi, inferensi machine learning terpadu, serta orkestrasi otomasi alur kerja tanpa batas.")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/analyst"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("nav_data_analyst", "Data Analyst Eksekutif")}</span>
            </Link>
            <Link
              href="/sop"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f6f8f6] hover:bg-[#eff3f0] border border-[#dfe6e1] text-[#111c16] text-xs font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t("nav_sop_generator", "Generator SOP")}</span>
            </Link>
            <Link
              href="/fertilizer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#f6f8f6] hover:bg-[#eff3f0] border border-[#dfe6e1] text-[#111c16] text-xs font-semibold transition-colors"
            >
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t("nav_fertilizer_lab", "Laboratorium Pupuk")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4 Telemetry & Capability KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-[#dfe6e1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#5a6d62]">
              {t("dash_stat_model_title", "Model Inference")}
            </span>
            <FlaskConical className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-[#111c16] font-mono tabular-nums">98.4%</h3>
            <p className="text-[11px] text-[#5a6d62] mt-1">
              {t("dash_stat_model_desc", "Akurasi Model Random Forest & XGBoost")}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#dfe6e1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#5a6d62]">
              {t("dash_stat_risk_title", "Simulasi Risiko")}
            </span>
            <TrendingUp className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-[#111c16] font-mono tabular-nums">10,000 Runs</h3>
            <p className="text-[11px] text-[#5a6d62] mt-1">
              {t("dash_stat_risk_desc", "Stokastik Box-Muller Distribution")}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#dfe6e1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#5a6d62]">
              {t("dash_stat_n8n_title", "Orkestrasi n8n")}
            </span>
            <Cpu className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-[#111c16] font-mono tabular-nums">14 Workflows</h3>
            <p className="text-[11px] text-[#5a6d62] mt-1">
              {t("dash_stat_n8n_desc", "Otomasi Alur Data & Webhook Live")}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-[#dfe6e1] shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#5a6d62]">
              {t("dash_stat_ai_title", "AI Reasoning")}
            </span>
            <Sparkles className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2.5">
            <h3 className="text-2xl font-bold text-[#111c16] font-mono">DeepSeek-V3</h3>
            <p className="text-[11px] text-[#5a6d62] mt-1">
              {t("dash_stat_ai_desc", "Injeksi Konteks Agronomi & Pasar")}
            </p>
          </div>
        </div>
      </div>

      {/* Main Module Grid */}
      <div className="space-y-3.5">
        <div>
          <h2 className="text-base font-bold text-[#111c16]">
            {t("dash_modules_title", "Pusat Modul & Laboratorium Unggulan")}
          </h2>
          <p className="text-xs text-[#4b5d52] mt-0.5">
            {t("dash_modules_subtitle", "Pilih modul analitik pertanian untuk memulai simulasi dan optimasi usaha tani Anda.")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: SOP Generator */}
          <Link
            href="/sop"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-600/20">
                  <FileText className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  AI + Jurnal
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_sop_generator", "Generator SOP Komoditas")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  SOP budidaya presisi GAP, Modul M-48 pestisida nabati, dan rujukan jurnal peer-reviewed (IPB, BRIN, FAO).
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Generator SOP</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Fertilizer Lab */}
          <Link
            href="/fertilizer"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-600/20">
                  <Leaf className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  Subsidi HET & Majemuk
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_fertilizer_lab", "Laboratorium Pupuk")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  Kalkulator pupuk majemuk (Phonska, Mutiara, Mahkota), komparasi subsidi HET, dan SOP pembuatan POC ROTAN.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Lab Pupuk</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Executive Analyst */}
          <Link
            href="/analyst"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-600/20">
                  <LineChart className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  AI Strategic
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_data_analyst", "Data Analyst Eksekutif")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  Advisory makro-mikro, prediksi harga panen, dan perhitungan jejak karbon (Scope 1-3) usaha tani.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Data Analyst</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          {/* Card 4: Research Library */}
          <Link
            href="/documents"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-600/20">
                  <Layers className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  PDF & Data AI
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_research_library", "Perpustakaan Riset & SOP")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  Parsing dokumen cerdas (PDF, Word, Excel, CSV) dan pustaka riset agronomi terintegrasi.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Perpustakaan</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          {/* Card 5: Monte Carlo */}
          <Link
            href="/monte-carlo"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-600/20">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  10k Iterasi
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_monte_carlo", "Simulasi Monte Carlo")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  Pemodelan probabilitas keuntungan, ketahanan anomali cuaca, dan Value at Risk (VaR 95%).
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Simulasi Risiko</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>

          {/* Card 6: AI Chat */}
          <Link
            href="/chat"
            className="group rounded-xl bg-white hover:bg-[#fafcfa] p-5 border border-[#dfe6e1] hover:border-emerald-600/45 transition-colors flex flex-col justify-between shadow-xs"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-600/20">
                  <MessageSquareCode className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff3f0] text-[#4b5d52]">
                  DeepSeek-V3
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111c16] group-hover:text-emerald-700 transition-colors">
                  {t("nav_ai_assistant", "Asisten AI Agronomi")}
                </h3>
                <p className="text-xs text-[#4b5d52] mt-1 line-clamp-2 leading-relaxed">
                  Konsultasi interaktif dosis pupuk, pengendalian hama & penyakit (PHT), dan analisis tanah presisi.
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span>Buka Chatbot AI</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
