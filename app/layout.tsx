import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClubSync｜部活・サークル管理",
  description: "活動予定、出欠、戦績、選手スタッツをひとつにまとめるチーム管理アプリ",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
