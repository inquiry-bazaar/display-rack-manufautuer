
"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { usePathname } from "next/navigation";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us" },
      { label: "Our Products", href: "/our-products" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Our Articles", href: "/our-articles" },
      { label: "FAQs", href: "/#faq" },
      { label: "Why Choose Us", href: "/#why-choose-us" },
      { label: "How We Work", href: "/#how-we-work" },
      { label: "Testimonials", href: "/#testimonials" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about-us" },
      { label: "Rack Solutions", href: "/our-products" },
      { label: "Sitemap", href: "/sitemap" },
      { label: "Contact", href: "/contact-us" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      {
        label: "Kirana & Grocery Store Supermarket Racks",
        href: "/kirana-and-grocery-store-supermarket-racks",
      },
      {
        label: "Hypermarket & Departmental Store Supermarket Racks",
        href: "/hypermarket-and-departmental-store-supermarket-racks",
      },
      {
        label: "Medical & Pharmacy Store Supermarket Racks",
        href: "/medical-and-pharmacy-store-supermarket-racks",
      },
      {
        label: "Fruit, Vegetable & Organic Store Supermarket Racks",
        href: "/fruit-vegetable-and-organic-store-supermarket-racks",
      },
      {
        label: "Bakery, Snacks & Beverage Supermarket Racks",
        href: "/bakery-snacks-and-beverage-supermarket-rackss",
      },
    ],
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/aryadisplay/?igsh=MTJlaDFhaGgxeXl4eQ%3D%3D#",
    icon: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Arya-Industries/61571410907364/",
    icon: FaFacebook,
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/@aryaindustry1074",
    icon: FaYoutube,
  },
];

export default function Footer() {
  const pathname = usePathname();

  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const handleNewsletter = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const subscriberEmail = email.trim();

    if (!subscriberEmail) return;

    setIsSubmitting(true);
    setNewsletterStatus("");
    setWhatsappUrl("");
    setIsSuccess(false);

    try {
      const payload = {
        platform: `${window.location.hostname}${window.location.pathname}`,
        name: "NA",
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        phone: "Not Applicable",
        email: subscriberEmail,
        place: "NA",
        product: "NA",
        message: "Newsletter subscription",
      };

      const { data } = await axios.post("/api/contact", payload, {
        timeout: 15000,
      });

      if (!data?.success) {
        throw new Error(
          typeof data?.message === "string"
            ? data.message
            : "Unable to submit your subscription."
        );
      }

      const whatsappText = `Newsletter subscription
Email: ${subscriberEmail}
Name: NA
Product: NA
Mobile: NA`;

      const messageUrl = `https://wa.me/918587901795?text=${encodeURIComponent(
        whatsappText
      )}`;

      setWhatsappUrl(messageUrl);
      setIsSuccess(true);

      setNewsletterStatus(
        "Your email has been successfully submitted. Thank you for subscribing!"
      );

      setEmail("");
    } catch (error) {
      const responseMessage = error.response?.data?.message;

      setIsSuccess(false);

      setNewsletterStatus(
        (typeof responseMessage === "string" && responseMessage) ||
          error.message ||
          "Unable to submit your subscription. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="relative bg-white px-4 py-4 sm:mb-0 mb-20">
      {/* Main rounded footer */}

      <div className="relative mx-auto max-w-[1800px] overflow-hidden rounded-[24px] bg-[#F7F8F2] px-5 pb-8 pt-12 sm:rounded-[32px] sm:px-8 sm:pt-14 lg:rounded-[36px] lg:px-12 lg:pt-10 xl:px-16">

        {/* Background accents */}

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-secondary/5 blur-[120px]" />

        <div className="pointer-events-none absolute -bottom-60 -left-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />

        {/* Top navigation */}

        <div className="relative grid gap-12 lg:grid-cols-[1.4fr_2.6fr] lg:gap-16 xl:gap-24">

          {/* LEFT: Newsletter */}

          <div className="max-w-[380px]">

            <p className="max-w-[300px] font-heading text-[19px] font-semibold leading-[1.45] tracking-[-0.035em] text-primary sm:text-[22px]">
              Smarter racks. Better spaces.
              <br />
              Built for your business.
            </p>

            <p className="mt-4 max-w-[330px] text-sm leading-[1.8] text-muted">
              Premium display rack solutions designed to make
              every retail space more organized, functional,
              and beautiful.
            </p>

            {/* Newsletter Form */}

            <form
              onSubmit={handleNewsletter}
              className="mt-7 flex h-[56px] max-w-[340px] items-center rounded-[12px] border border-primary/20 bg-white p-1.5 transition-colors focus-within:border-secondary"
            >
              <label htmlFor="footer-email" className="sr-only">
                Your email address
              </label>

              <input
                id="footer-email"
                type="email"
                required
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setNewsletterStatus("");
                  setWhatsappUrl("");
                  setIsSuccess(false);
                }}
                placeholder="Your email address"
                className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm text-primary outline-none placeholder:text-muted/70"
              />

              <button
                type="submit"
                aria-label="Submit email"
                disabled={isSubmitting}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] bg-secondary text-white transition-all duration-300 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <ArrowUpRight size={19} />
                )}
              </button>
            </form>

            {/* SUCCESS / ERROR CONFIRMATION */}

            {newsletterStatus && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-3 flex max-w-[340px] items-start gap-2.5 rounded-xl border p-3 transition-all duration-300 ${
                  isSuccess
                    ? "border-green-200 bg-green-50"
                    : "border-red-200 bg-red-50"
                }`}
              >
                {isSuccess ? (
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                ) : (
                  <AlertCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-red-500"
                  />
                )}

                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold ${
                      isSuccess ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {isSuccess
                      ? "Successfully Subscribed!"
                      : "Subscription Failed"}
                  </p>

                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isSuccess ? "text-green-700" : "text-red-600"
                    }`}
                  >
                    {newsletterStatus}
                  </p>

                  {isSuccess && whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-green-800 underline"
                    >
                      Open WhatsApp
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            )}

            <p className="mt-3 text-xs text-muted">
              Have a project in mind? Let's connect.
            </p>
          </div>

          {/* RIGHT: Four link columns */}

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 sm:gap-x-8">

            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="mb-6 font-heading text-[15px] font-bold tracking-[-0.02em] text-primary">
                  {column.title}
                </h3>

                <ul className="space-y-3.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[13px] leading-[1.5] text-muted transition-colors duration-300 hover:text-secondary"
                      >
                        <span>{link.label}</span>

                        <ArrowUpRight
                          size={12}
                          className="translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
        </div>

        {/* Divider */}

        <div className="relative mt-14 border-t border-primary/15 pt-6 sm:mt-16 lg:mt-10">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            {/* Social links */}

            <div className="flex flex-wrap items-center gap-5 sm:gap-7">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-secondary"
                >
                  <social.icon
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5"
                  />

                  {social.name}
                </a>
              ))}

            </div>

            {/* Copyright */}

            <p className="text-xs leading-relaxed text-muted">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-primary">
                Arya Insulation
              </span>
              . All rights reserved.
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
