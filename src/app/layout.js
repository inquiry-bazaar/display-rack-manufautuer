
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
  title: "Supermarket Racks in Delhi NCR | Arya Insulation",
  description:
    "Supermarket racks for supermarkets, hypermarkets, grocery and departmental stores in Delhi, Noida, Gurugram and Faridabad. Free layout and installation.",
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
