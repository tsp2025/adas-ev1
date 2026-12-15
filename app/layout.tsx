import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const font = IBM_Plex_Sans_Thai({ subsets: ["thai", "latin"], weight: ["400", "500", "700"], display: "swap" });

export const metadata: Metadata = {
  title: "ระบบช่วยขับขี่อัจฉริยะ (ADAS) ในรถยนต์ไฟฟ้า",
  description: "เรียนรู้การทำงานร่วมกันของ LiDAR, Radar, กล้องตรวจจับวัตถุ และ OCR",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th"><body className={font.className}><Nav /><main>{children}</main>
      <footer>เนื้อหาเพื่อการเรียนรู้ ค่าตัวเลขเป็นช่วงโดยทั่วไป</footer></body></html>
  );
}
