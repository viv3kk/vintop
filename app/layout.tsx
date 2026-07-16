import type { Metadata } from "next";
import {
  Anton,
  Archivo,
  Hanken_Grotesk,
  Spline_Sans_Mono,
  Young_Serif,
} from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-spline-mono",
});

export const metadata: Metadata = {
  title: "Vintop Products — India's Softy Premix Pioneer | Food Ingredients, Bangalore",
  description:
    "Vintop Products Pvt. Ltd. manufactures premixes and instant blends for bakery, beverage, ice cream and HoReCa businesses. Pioneers of Softy ice-cream premix in India since 2001. FSSAI-standardised, contract manufacturing with low MOQs.",
};

const themeInit = `try{var p=new URLSearchParams(location.search);var qt=p.get("theme");var t=qt==="factory"||qt==="daylight"?qt:localStorage.getItem("vintop-theme");if(t==="daylight")document.documentElement.dataset.theme="daylight";if(qt)localStorage.setItem("vintop-theme",t==="daylight"?"daylight":"factory");var TY=["archivo","anton","young","mono"];var qy=p.get("type");var y=TY.indexOf(qy)>-1?qy:localStorage.getItem("vintop-type");if(TY.indexOf(y)>-1&&y!=="archivo")document.documentElement.dataset.type=y;if(qy&&TY.indexOf(qy)>-1)localStorage.setItem("vintop-type",qy)}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${anton.variable} ${hanken.variable} ${youngSerif.variable} ${splineMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
