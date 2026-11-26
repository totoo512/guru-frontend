import type { ReactNode } from "react";
import "./globals.css";

// Root layout must exist; html/body live in app/[locale]/layout.tsx.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
