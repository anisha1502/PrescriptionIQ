import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "PrescriptionIQ – AI Medication Safety Assistant",
  description:
    "AI-powered medication safety assistant providing drug interaction checks, dosage guidance, side effect information, and safety alerts powered by RAG and clinical NLP.",
  keywords: [
    "medication safety",
    "drug interactions",
    "AI pharmacist",
    "side effects",
    "dosage guide",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
