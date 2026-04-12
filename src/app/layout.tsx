import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adtract — AI Design Studio | UI/UX & AI Product Design",
  description: "Adtract is a premium design studio. We design and build websites, graphics, logos and branding strategies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="font-sans min-h-full flex flex-col bg-background text-foreground no-scrollbar">
        {children}
      </body>
    </html>
  );
}
