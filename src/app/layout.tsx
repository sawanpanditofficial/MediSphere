import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { QRModal } from "@/components/common/QRModal";
import { Toast } from "@/components/common/Toast";

export const metadata: Metadata = {
  title: "MediSphere AI — Your Health. Connected. Intelligent. Secure.",
  description: "Secure Digital Health Passport, Emergency QR, Clinical Decision Support & Medication Safety Ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col antialiased selection:bg-sky-500 selection:text-white">
        <AppProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <QRModal />
          <Toast />
        </AppProvider>
      </body>
    </html>
  );
}
