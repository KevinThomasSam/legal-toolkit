import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Legal Toolkit",
  description: "Starter scaffold for a legal document assistant."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="corporate">
      <body>
        <header className="border-b border-stone-200 bg-white">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-semibold tracking-normal text-ink">
              Legal Toolkit
            </Link>
            <div className="flex gap-3 text-sm">
              <Link href="/templates" className="text-stone-700 hover:text-ink">
                Templates
              </Link>
              <Link href="/workspace" className="text-stone-700 hover:text-ink">
                Workspace
              </Link>
              <Link href="/admin" className="text-stone-700 hover:text-ink">
                Admin
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
