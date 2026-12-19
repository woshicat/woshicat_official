import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { Lato, Noto_Sans_JP } from 'next/font/google';
import Header from "./components/header";
import Footer from "./components/footer";
import { CartProvider } from "./components/cart/cartContext";
import { ToggleProvider } from "./components/toggles/toggleContext";
import SmoothScroll from "./components/toggles/SmoothScroll";
import UserConsent from "./components/MetaPixel/userConsent";
import { PixelProvider } from "./components/MetaPixel/PixelContext";
import MetaPixel from "./components/MetaPixel/metaPixel";
import { DarkModeProvider } from "./components/toggles/Dark_Mode/darkModeContext";


const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ['latin-ext']
})

const noto_sans_jp = Noto_Sans_JP({
  weight: ['100', '200', '300', '400'],
  subsets: ['latin-ext']
})

export const metadata: Metadata = {
  title: {
    template: '%s | WoShi Cat',
    default: 'WoShi Cat'
  },
  description: "WoShi Cat",
  keywords: ['Apparel', 'Hoodies', 'T-shirts', 'Sweatshirts', 'pants', 'Comfort', 'Quality', 'cat', 'cats', 'loungewear', 'chinese', 'japanese', 'asian', 'anime', 'subway', 'japan', 'work culture', 'hustle', 'tired','streetwear', 'small business', ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {

  return (
    <html lang="en">
      
      <body className={`${noto_sans_jp.className} w-full mx-auto relative`}>
        <PixelProvider>
        <DarkModeProvider>
        <CartProvider>
        <ToggleProvider>
          
          <Header />
          <SmoothScroll>
            <MetaPixel>
              {children}
            </MetaPixel>
          </SmoothScroll>
          <Footer />
          
        </ToggleProvider>
        </CartProvider>
          <UserConsent />
        </DarkModeProvider>
        </PixelProvider>
      </body>
    </html>
  );
}
