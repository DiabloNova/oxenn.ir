"use client";

import React, { use } from "react";
import { Header } from "@/components/marketing/Header";
import { LandingFooter } from "@/components/marketing/LandingFooter";
import AppSidebar from "@/components/navigation/AppSidebar";
import { Sparkles, Users, Award, ShieldCheck, Milestone } from "lucide-react";

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = use(params);
  const locale = resolvedParams.locale;
  const isFa = locale === "fa";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]" style={{ direction: isFa ? "rtl" : "ltr" }}>
      <AppSidebar />
      <Header />

      <main className="flex-1 pt-32 pb-24 relative overflow-hidden">
        {/* Decorative background orbs */}
        <div className="absolute top-1/4 right-1/4 w-[35vw] h-[35vw] bg-gradient-to-br from-[#38bdf8]/15 to-[#f97316]/5 rounded-full blur-[100px] pointer-events-none -z-10" />
        <div className="absolute inset-0 grid-backdrop opacity-[0.25] pointer-events-none -z-10" />

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-bold text-sky-400">
              <Sparkles size={12} className="animate-pulse" />
              <span>{isFa ? "درباره‌ی ما" : "About Us"}</span>
            </span>
            <h1 className="font-display font-black text-4xl sm:text-5xl text-gradient-brand">
              {isFa ? "اوژن؛ شناخت دقیق‌تر برند در دنیای هوش مصنوعی" : "oxenn: clearer brand intelligence for the AI era"}
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
              {isFa
                ? "اوژن به کسب‌وکارها کمک می‌کند بفهمند سامانه‌های هوشمند، برند و محصولاتشان را چگونه می‌شناسند و معرفی می‌کنند؛ سپس با تحلیل داده‌ها و شناسایی کاستی‌ها، مسیر بهبود حضور دیجیتالشان را پیدا کنند."
                : "oxenn helps businesses understand how AI-powered search and answer systems represent their brands and products, identify gaps, and make evidence-led improvements."}
            </p>
          </div>

          {/* Core values grid */}
          <div className="grid md:grid-cols-2 gap-6 pt-6">
            <div className="glass-panel p-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Users size={20} />
              </div>
              <h3 className="text-lg font-bold font-display">{isFa ? "ماموریت ما" : "Our Mission"}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed font-medium">
                {isFa
                  ? "مأموریت ما این است که به کسب‌وکارها دید روشنی از برداشت سامانه‌های هوشمند نسبت به برندشان بدهیم و راه بهبود محتوا، اطلاعات و اعتبار دیجیتال آن‌ها را هموار کنیم."
                  : "We help organizations understand how AI systems interpret their brands and improve the information and evidence behind their digital presence."}
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-bg)] space-y-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Award size={20} />
              </div>
              <h3 className="text-lg font-bold font-display">{isFa ? "فناوری و تحلیل پیشرفته" : "Advanced technology and analysis"}</h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed font-medium">
                {isFa
                  ? "با ترکیب تحلیل معنایی، بررسی منابع و سنجش دیده‌شدن برند، تصویری روشن و قابل اتکا از جایگاه آن در فضای دیجیتال ارائه می‌کنیم."
                  : "We combine semantic analysis, source evaluation, and visibility measurement to provide a clear, evidence-based view of each brand’s digital presence."}
              </p>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] space-y-4">
            <h2 className="text-xl font-bold font-display flex items-center gap-2">
              <Milestone className="text-[#38bdf8]" size={22} />
              <span>{isFa ? "چشم‌انداز و مسیر پیش‌رو" : "Vision & Strategic Road"}</span>
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-medium">
              {isFa
                ? "چشم‌انداز اوژن، فراهم‌کردن ابزارهایی دقیق برای شناخت بهتر بازار، ارزیابی جایگاه برند و تبدیل داده‌ها به تصمیم‌های آگاهانه‌تر است."
                : "oxenn aims to give teams the insight they need to understand their market, evaluate their brand position, and make better-informed decisions."}
            </p>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
