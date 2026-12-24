import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adtract",
  description: "Adtract is a premium design studio. We design and build websites, graphics, logos and branding strategies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans min-h-full flex flex-col bg-background text-foreground no-scrollbar">
        {children}
      </body>
    </html>
  );
}
