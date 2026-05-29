import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "萌泡泡宠物洗护",
  description: "社区宠物洗护、造型与皮毛护理预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
