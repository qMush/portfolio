import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name}: сайты для малого бизнеса`,
  description:
    "Делаю современные сайты для автосервисов, кофеен, стоматологий, салонов красоты и строительных компаний. Заявки сразу в WhatsApp.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${site.name}: сайты для малого бизнеса`,
    description: "Посмотрите демо-сайты и напишите, что за бизнес у вас.",
    images: ["/works/autoservice-desktop.webp"],
    locale: "ru_RU",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef1f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="antialiased">{children}</body>
    </html>
  );
}
