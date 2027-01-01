import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Navbar } from "@/components/navbar";
import { Sidebar } from "@/components/sidebar";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { NavigationProvider } from "@/components/navigation-context";
import { LanguageProvider } from "@/components/language-context";

export const metadata: Metadata = {
  title: "AgriSensa AI — Smart Agriculture & MLOps Platform",
  description:
    "Platform analitik pertanian presisi terintegrasi bertenaga DeepSeek AI, MLOps Inference Engine, simulasi risiko Monte Carlo, dan orkestrasi otomatis n8n.",
  keywords: ["Pertanian Presisi", "Smart Agriculture", "AgriSensa", "MLOps", "DeepSeek", "Monte Carlo"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#059669",
          colorBackground: "#ffffff",
          borderRadius: "0.75rem",
        },
        elements: {
          card: "border border-[#dfe6e1] shadow-lg bg-white",
          formFieldInput: "bg-[#f6f8f6] border-[#dfe6e1] text-[#111c16] focus:border-emerald-600",
          formButtonPrimary:
            "bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors",
          footerActionLink: "text-emerald-700 hover:text-emerald-800 font-semibold",
          userButtonAvatarBox: "h-8 w-8 ring-1 ring-emerald-600/30 hover:ring-emerald-600 transition-all",
          userButtonPopoverCard: "border border-[#dfe6e1] bg-white shadow-xl",
        },
      }}
    >
      <html lang="id" className="light-studio">
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
            rel="stylesheet"
          />
        </head>
        <body className="min-h-screen bg-[#f6f8f6] text-[#111c16] antialiased selection:bg-emerald-500 selection:text-white print:bg-white print:text-black overflow-x-hidden">
          <LanguageProvider>
            <NavigationProvider>
              <div className="flex flex-col min-h-screen print:min-h-0 print:block">
                <div className="print:hidden">
                  <Navbar />
                </div>

                <div className="flex flex-1 overflow-hidden print:overflow-visible print:block">
                  <Sidebar />

                  <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pb-24 md:pb-8 bg-[#f6f8f6] print:p-0 print:bg-none print:overflow-visible print:block">
                    {children}
                  </main>
                </div>

                <div className="print:hidden">
                  <MobileBottomNav />
                </div>
              </div>
            </NavigationProvider>
          </LanguageProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

