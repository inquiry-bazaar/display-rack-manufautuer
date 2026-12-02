
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Info,
  Package,
  Mail,
  PhoneCall,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const navItems = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "About",
    href: "/about-us",
    icon: Info,
  },
  {
    name: "Products",
    href: "/our-products",
    icon: Package,
    featured: true,
  },
  {
    name: "Whatsapp",
    href: "https://wa.me/918587901795",
    icon: FaWhatsapp,
    external: true,
  },
  {
    name: "Call Us",
    href: "tel:+918587901795",
    icon: PhoneCall,
    external: true,
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 z-[9999] w-full"
      aria-label="Mobile navigation"
    >
      <div className="relative flex h-[70px] items-center justify-between border border-white/80 bg-white/95 px-2 shadow-[0_-5px_35px_rgba(15,35,75,0.12)] backdrop-blur-xl">

        {navItems.map((item) => {
          const Icon = item.icon;

          const active = item.href === "/"
            ? pathname === "/"
            : !item.external &&
            (pathname === item.href ||
              pathname.startsWith(item.href + "/"));

          const commonClasses = item.featured
            ? "relative -mt-9 flex flex-col items-center"
            : "flex flex-1 flex-col items-center justify-center py-2";

          const content = (
            <>
              {item.featured ? (
                <>
                  <div className="flex h-[66px] w-[66px] items-center justify-center rounded-full border-[5px] border-white bg-[#f58220] text-white shadow-[0_8px_22px_rgba(18,59,130,0.30)] transition-transform duration-300 active:scale-90">
                    <Icon size={27} strokeWidth={2.2} />
                  </div>

                  <span className="mt-1 text-[11px] font-bold tracking-wide text-[#f58220]">
                    {item.name}
                  </span>
                </>
              ) : (
                <>
                  <div
                    className={`flex h-9 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${active
                      ? "bg-[#EAF1FF] text-[#f58220]"
                      : "text-gray-500"
                      }`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={active ? 2.5 : 2}
                    />
                  </div>

                  <span
                    className={`text-[10px] font-semibold tracking-wide ${active
                      ? "text-[#f58220]"
                      : "text-gray-500"
                      }`}
                  >
                    {item.name}
                  </span>

                  {active && (
                    <span className="absolute bottom-2 h-[3px] w-6 rounded-full bg-[#f58220]" />
                  )}
                </>
              )}
            </>
          );

          return item.external ? (
            <a
              key={item.name}
              href={item.href}
              className={commonClasses}
              aria-label={item.name}
            >
              {content}
            </a>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              className={commonClasses}
              aria-label={item.name}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
