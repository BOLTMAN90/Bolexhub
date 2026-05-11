import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ExtensionErrorFilter } from "@/components/ExtensionErrorFilter";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SignInOfferPopup } from "@/components/SignInOfferPopup";
import { createSupabaseServerClient } from "@/infrastructure/supabase/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "bolexhub",
  description: "Modern multi-age fashion eCommerce platform",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let showFooter = false;
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    showFooter = Boolean(user);
  } catch {
    showFooter = false;
  }

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <ExtensionErrorFilter />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SignInOfferPopup />
        <Navbar />
        <div id="main-content">{children}</div>
        {showFooter ? <Footer /> : null}
      </body>
    </html>
  );
}
