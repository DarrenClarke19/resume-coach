import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/globals/auth-context";
import "@/globals/styles.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Resume Coach - Build Professional Resumes",
  description: "Create professional resumes that get you hired with our AI-powered resume builder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
