import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Toshkentdagi Xususiy Bog‘cha | Farzandingiz Kelajagi',
  description: 'Toshkentdagi eng ishonchli va mehribon xususiy bog‘cha. Ingliz tili, rasm va sport mashg‘ulotlari. Farzandingizni bugun ro‘yxatdan o‘tkazing.',
  openGraph: {
    "title": "Toshkentdagi Xususiy Bog‘cha",
    "description": "Eng ishonchli va rivojlantiruvchi bog‘cha.",
    "siteName": "Xususiy Bog‘cha"
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
