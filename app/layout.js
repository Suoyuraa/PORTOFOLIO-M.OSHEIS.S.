import { Anton, DM_Sans } from "next/font/google";
import "./globals.css";

// Font: Anton untuk judul besar (tegas, seperti di referensi), DM Sans untuk teks isi (bersih & profesional)
const display = Anton({ subsets: ["latin"], variable: "--font-display", weight: "400" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

// 👉 GANTI: judul tab browser & deskripsi untuk Google
export const metadata = {
  title: "Portofolio | Nama Kamu",
  description: "Portofolio web developer & designer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}