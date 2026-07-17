import {
  Geist_Mono,
  Arsenal,
  Bangers,
  Special_Gothic_Expanded_One,
} from "next/font/google";

export const arsenal = Arsenal({
  weight: "400",
  variable: "--font-arsenal",
  subsets: ["latin-ext"],
});

export const bangers = Bangers({
  weight: "400",
  variable: "--font-bangers",
  subsets: ["latin-ext"],
});

export const gothic = Special_Gothic_Expanded_One({
  weight: "400",
  variable: "--font-gothic",
  subsets: ["latin-ext"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin-ext"],
});
