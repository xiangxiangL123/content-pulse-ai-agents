import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"Content Pulse · AI 内容增长工作台", description:"双 Agent 内容增长决策 Demo" };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}</body></html>}
