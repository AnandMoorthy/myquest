import type { Metadata } from "next";
import { Fraunces, Nunito } from "next/font/google";
import { withBasePath } from "@/lib/basePath";
import { ModalProvider } from "@/components/providers/ModalProvider";
import { ComingSoonModal } from "@/components/ui/ComingSoonModal";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: "MyQuest | Meet people nearby through real-world quests",
  description:
    "Discover nearby quests or host your own meetup in minutes. MyQuest is the bright, social map for real-world hangouts — coffee walks, board games, sports, and more.",
  icons: {
    icon: [
      {
        url: withBasePath("/icon-32.png"),
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: withBasePath("/icon-16.png"),
        sizes: "16x16",
        type: "image/png",
      },
    ],
    shortcut: withBasePath("/icon-32.png"),
    apple: withBasePath("/apple-icon.png"),
  },
  openGraph: {
    title: "MyQuest | Meet people nearby through real-world quests",
    description:
      "Discover nearby quests or host your own meetup in minutes. Coffee walks, board games, sports, and more.",
    images: [
      { url: withBasePath("/og.png"), width: 1200, height: 630, alt: "MyQuest" },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyQuest",
    description: "Discover nearby quests or host your own meetup in minutes.",
    images: [withBasePath("/og.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${fraunces.variable} h-full scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-sans antialiased" suppressHydrationWarning>
        <ModalProvider>
          {children}
          <ComingSoonModal />
        </ModalProvider>
      </body>
    </html>
  );
}
