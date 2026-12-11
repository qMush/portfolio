import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import "@fontsource-variable/onest";
import "./globals.css";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";

// Шрифт заголовков: скачивается при сборке и раздаётся с нашего домена
const display = Geologica({ subsets: ["latin", "cyrillic"], variable: "--font-geologica", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}: сайты для малого бизнеса`,
  description:
    "Делаю современные сайты для автосервисов, кофеен, стоматологий, салонов красоты и строительных компаний. Заявки сразу в WhatsApp.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${site.name}: сайты для малого бизнеса`,
    description: "Посмотрите демо-сайты и напишите, что за бизнес у вас.",
    images: ["/works/denta-desktop.webp"],
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={display.variable}>
      <body className="antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
