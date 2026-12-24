import React from "react";
import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/components/AuthProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { persianPrimary, persianDisplay, englishTitleFont } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import FloatingSidebar from "../../../components/navigation/FloatingSidebar";
import GlobalNavigationControls from "@/components/navigation/GlobalNavigationControls";
import "../globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isFa = locale === "fa";
  const brandName = isFa ? "اوژن" : "oxenn";
  const title = isFa
    ? "اوژن | تحلیل و بهبود حضور برند در فضای هوش مصنوعی"
    : "oxenn | AI brand visibility and optimization";
  const description = isFa
    ? "اوژن به کسب‌وکارها کمک می‌کند تصویر برند خود را در سامانه‌های هوش مصنوعی بشناسند، فرصت‌های بهبود را پیدا کنند و حضور مؤثرتری در فضای دیجیتال بسازند."
    : "oxenn helps businesses understand how AI-powered search and answer systems represent their brands, identify opportunities, and improve their digital presence.";

  return {
    title: {
      default: title,
      template: isFa ? `%s | اوژن` : `%s | oxenn`,
    },
    description,
    keywords: isFa
      ? ["اوژن", "تحلیل برند", "دیده‌شدن در نتایج جستجو", "هوش مصنوعی", "بهینه‌سازی موتورهای پاسخ‌گو"]
      : ["oxenn", "AI visibility", "brand intelligence", "answer engine optimization"],
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: brandName,
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  colorScheme: "light dark",
};

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

/**
 * Configures the localized application layout and provider hierarchy.
 *
 * @param params - Resolves to the current route locale.
 * @returns The document layout containing the localized direction, theme provider, authentication provider, and page content.
 */
export default async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  // Apply all primary, display, and English title font variable classes to html
  const fontClasses = `${persianPrimary.variable} ${persianDisplay.variable} ${englishTitleFont.variable}`;

  return (
    <html
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={fontClasses}
      style={{ backgroundColor: "var(--background)" }}
    >
      <body>
        <ThemeProvider initialLanguage={locale as "en" | "fa"}>
          <AuthProvider>
            {children}
            <FloatingSidebar />
            <GlobalNavigationControls />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
