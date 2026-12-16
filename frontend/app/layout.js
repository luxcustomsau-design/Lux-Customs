import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://luxcustoms.au"),
  title: {
    default: "Car Window Tinting & Vehicle Protection in Springvale, Melbourne",
    template: "%s | Lux Customs",
  },
  description:
    "Expert car window tinting, paint protection film, ceramic coating and detailing from Lux Customs in Springvale, serving South East Melbourne.",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Lux Customs",
    title: "Car Window Tinting & Vehicle Protection in Springvale, Melbourne",
    description:
      "Expert car window tinting, paint protection film, ceramic coating and detailing from Lux Customs in Springvale, serving South East Melbourne.",
    url: "https://luxcustoms.au",
    images: [{ url: "/Requirements/newLogo.png", alt: "Lux Customs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Window Tinting & Vehicle Protection in Springvale, Melbourne",
    description:
      "Expert car window tinting, paint protection film, ceramic coating and detailing from Lux Customs in Springvale, serving South East Melbourne.",
    images: ["/Requirements/newLogo.png"],
  },
  icons: {
    icon: "/Requirements/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
