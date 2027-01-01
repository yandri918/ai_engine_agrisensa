import React from "react";
import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { Sprout, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center py-10 px-4">
      {/* Header & Logo */}
      <div className="text-center mb-8 space-y-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white border border-[#dfe6e1] hover:border-emerald-600/40 transition-colors group shadow-xs"
        >
          <div className="h-8 w-8 rounded-lg bg-emerald-50 border border-emerald-600/20 flex items-center justify-center">
            <Sprout className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="text-left">
            <span className="font-bold text-sm text-[#111c16] group-hover:text-emerald-700 transition-colors">
              AgriSensa AI
            </span>
            <p className="text-[10px] text-[#5a6d62] font-medium">
              Smart Agriculture & MLOps Engine
            </p>
          </div>
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#111c16] tracking-tight mt-4">
          Buat Akun Baru AgriSensa
        </h1>
        <p className="text-xs sm:text-sm text-[#4b5d52] max-w-md mx-auto">
          Daftar sekarang untuk mengoptimalkan hasil panen, formula nutrisi presisi, dan prediksi harga pasar berbasis AI.
        </p>
      </div>

      {/* Clerk Sign Up Component */}
      <div className="w-full max-w-md flex justify-center">
        <SignUp
          path="/sign-up"
          routing="path"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/"
        />
      </div>

      {/* Footer Features Info & Back Link */}
      <div className="mt-8 text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#4b5d52]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Privasi & Data Terenkripsi</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Akses Penuh Seluruh Modul</span>
          </div>
        </div>

        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#5a6d62] hover:text-emerald-700 transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Utama</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
