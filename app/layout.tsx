import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClientWrapper } from "@/components/ClientWrapper";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "VenueOS | Real-Time Crowd Intelligence",
  description: "Advanced crowd management and navigation for large-scale sporting venues.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark", inter.variable)}>
      <body className="font-sans antialiased bg-slate-950 text-slate-50 min-h-screen">
        <ClientWrapper>
          {children}
          <Toaster 
            theme="dark" 
            position="top-right" 
            toastOptions={{
              className: "bg-slate-900 border-slate-800 text-white rounded-xl shadow-2xl",
            }}
          />
        </ClientWrapper>
      </body>
    </html>
  );
}
