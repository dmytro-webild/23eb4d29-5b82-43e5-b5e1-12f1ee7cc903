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
  title: 'AutoFind - Your Premier Car Shopping Destination',
  description: 'Discover a seamless car shopping experience with AutoFind. Browse our extensive inventory, compare models, and connect with trusted dealers effortlessly. Buy or sell your next car with confidence.',
  keywords: ["car shopping, buy car, sell car, used cars, new cars, car dealership, automotive marketplace, car finance, vehicle search"],
  openGraph: {
    "title": "AutoFind - Your Premier Car Shopping Destination",
    "description": "Discover a seamless car shopping experience with AutoFind. Browse our extensive inventory, compare models, and connect with trusted dealers effortlessly. Buy or sell your next car with confidence.",
    "url": "https://www.autofind.com",
    "siteName": "AutoFind",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/closeup-shot-headlight-silver-car_181624-22638.jpg",
        "alt": "Sleek car in a modern showroom"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AutoFind - Your Premier Car Shopping Destination",
    "description": "Discover a seamless car shopping experience with AutoFind. Browse our extensive inventory, compare models, and connect with trusted dealers effortlessly. Buy or sell your next car with confidence.",
    "images": [
      "http://img.b2bpic.net/free-photo/closeup-shot-headlight-silver-car_181624-22638.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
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
