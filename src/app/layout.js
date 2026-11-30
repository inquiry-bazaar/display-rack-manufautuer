
import { Manrope, Inter } from "next/font/google";
import "./globals.css"; import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/Scroll";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
;

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Display Steel Rack Manufacturer in India | Arya Insulation",
  description:
    "Display steel rack manufacturer with an in-house unit in Delhi. Powder-coated racks for supermarket, garment, medical and mobile shops. Pan-India supply.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${inter.variable} antialiased`}
      >
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingContact />
          <MobileBottomNav/>
        </SmoothScroll>
      </body>
    </html>
  );
}
