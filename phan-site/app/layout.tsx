import type { Metadata } from "next";
import { arsenal, bangers, geistMono, gothic } from "@/fonts/fonts";
import "./globals.css";
import { Provider } from "@/components/providers";

export const metadata: Metadata = {
  title: "Phantom Aficionado",
  description: "Phan Forum for the Phantom Theives of Hearts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${arsenal.variable} ${gothic.variable} ${geistMono.variable} ${bangers.variable} h-full antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="flex h-screen">
        <Provider>
          <div className="flex flex-col flex-1 min-h-0 items-center justify-center font-sans bg-p5-black">
            {children}
          </div>
        </Provider>
      </body>
    </html>
  );
}
