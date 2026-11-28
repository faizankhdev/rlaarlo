
"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaPinterestP,
} from "react-icons/fa";

import { ArrowRight } from "lucide-react";

const shopLinks = [
  { text: "All RC Cars", href: "/collections/rc-cars" },
  { text: "Parts & Accessories", href: "/collections/rc-parts" },
];

const brandLinks = [
  { text: "About Rlaarlo", href: "/pages/about-us" },
  { text: "Contact Us", href: "/pages/contact-us" },
  { text: "Affiliate Program", href: "/pages/affiliate-program" },
  { text: "Become A Dealer", href: "/pages/become-a-dealer" },
];

const supportLinks = [
  { text: "FAQ", href: "/pages/faq" },
  { text: "Shipping Policy", href: "/pages/shipping-policy" },
  { text: "Returns & Refunds", href: "/pages/return-refund" },
  { text: "Warranty Statement", href: "/pages/warranty" },
  { text: "Payment Methods", href: "/pages/payment-methods" },
  { text: "Privacy Policy", href: "/policies/privacy-policy" },
  { text: "Terms of Service", href: "/policies/terms-of-service" },
  { text: "EU Legal", href: "/pages/eu-legal" },
];

// Reusable Footer Link
function FooterLink({
  text,
  href,
}: {
  text: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group/link relative inline-block w-fit text-[15px] leading-normal text-white"
    >
      {text}

      {/* Hover Underline - Left to Right */}
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[rgb(216,245,4)] transition-transform duration-300 ease-out group-hover/link:scale-x-100" />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#2c282f] text-white">
      {/* Main Footer Content */}
      <div className="px-6 pb-8 pt-16 md:pl-12 md:pr-12">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr_1.4fr] lg:gap-8">

          {/* SHOP */}
          <div>
            <h3 className="mb-8 text-[10px] font-bold tracking-[1.5px] text-white">
              SHOP
            </h3>

            <div className="flex flex-col gap-2">
              {shopLinks.map((link) => (
                <FooterLink
                  key={link.text}
                  text={link.text}
                  href={link.href}
                />
              ))}
            </div>
          </div>

          {/* BRAND */}
          <div>
            <h3 className="mb-8 text-[10px] font-bold tracking-[1.5px] text-white">
              BRAND
            </h3>

            <div className="flex flex-col gap-2">
              {brandLinks.map((link) => (
                <FooterLink
                  key={link.text}
                  text={link.text}
                  href={link.href}
                />
              ))}
            </div>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="mb-8 text-[10px] font-bold tracking-[1.5px] text-white">
              SUPPORT
            </h3>

            <div className="flex flex-col gap-2">
              {supportLinks.map((link) => (
                <FooterLink
                  key={link.text}
                  text={link.text}
                  href={link.href}
                />
              ))}
            </div>
          </div>

          {/* EXCLUSIVE BENEFITS */}
          <div id="newsletter">
            <h3 className="mb-8 text-[10px] font-bold tracking-[1.5px] text-white">
              EXCLUSIVE BENEFITS
            </h3>

            {/* Newsletter Input - Yellow Hover Border */}
            <form
              onSubmit={(event) => event.preventDefault()}
              className="flex w-full items-center hover:border border-white/60 transition-colors duration-300 hover:border-[rgb(216,245,4)] focus-within:border-[rgb(216,245,4)]"
            >
              <input
                type="email"
                placeholder="Enter email here"
                aria-label="Enter your email"
                className="h-11.25 min-w-0 flex-1 bg-transparent px-3 text-[14px] text-white outline-none placeholder:text-[#bcb9bf]"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-11.25 w-10 items-center justify-center text-white transition-colors duration-300 hover:text-[rgb(216,245,4)]"
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </form>

            <p className="mt-4 max-w-77.5 text-[13px] leading-[1.4] text-white">
              Apply for our free membership to receive exclusive deals, news,
              and events.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-2">

              {/* Facebook */}
              <a
                href="https://www.facebook.com/rlaarlo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#2c282f]"
              >
                <FaFacebookF size={17} />
              </a>

              {/* Pinterest */}
              <a
                href="https://www.pinterest.com/rlaarloRC/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#2c282f]"
              >
                <FaPinterestP size={17} />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/rlaarlo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#2c282f]"
              >
                <FaInstagram size={17} />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@rlaarloofficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#2c282f]"
              >
                <FaTiktok size={17} />
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-white transition-colors duration-300 hover:bg-white hover:text-[#2c282f]"
              >
                <FaYoutube size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-20 flex flex-col justify-between gap-6 md:flex-row md:items-center">

          {/* Copyright */}
          <p className="text-[11px] text-white">
            © 2026, Rlaarlo. All rights reserved.
          </p>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold">

            <span className="rounded-xs bg-[#1668b2] px-2 py-1 text-white">
              AMEX
            </span>

            <span className="rounded-xs bg-white px-2 py-1 text-black">
              Apple Pay
            </span>

            <span className="rounded-xs bg-white px-2 py-1 text-[#4285f4]">
              G Pay
            </span>

            <span className="flex items-center roundxs bg-white px-2 py-1">
              <span className="h-3 w-3 rounded-full bg-[#eb001b]" />
              <span className="-ml-1 h-3 w-3 rounded-full bg-[#f79e1b]" />
            </span>

            <span className="rounded-xs bg-white px-2 py-1 text-[#003087]">
              PayPal
            </span>

            <span className="rounded-xs bg-[#5a31f4] px-2 py-1 text-white">
              shop
            </span>

            <span className="rounded-xs bg-white px-2 py-1 text-[#e21836]">
              UnionPay
            </span>

            <span className="rounded-xs bg-white px-2 py-1 text-[#1434cb]">
              VISA
            </span>

          </div>
        </div>
      </div>
    </footer>
  );
}
