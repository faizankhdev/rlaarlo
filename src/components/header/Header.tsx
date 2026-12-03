
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  UserRound,
  ShoppingCart,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import CartDrawer from "@/components/CartDrawer";
import { navLinks } from "@/constant/Header-Data";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const activeLink = navLinks.find(
    (link) => link.name === activeMenu
  );

  const styleSection = activeLink?.dropdown?.sections.find(
    (section) => section.title === "SHOP BY STYLE"
  );

  return (
    <div>
      <div className="flex min-h-9.25 w-full items-center justify-center bg-[#222222] px-4 text-center text-[12px] font-medium tracking-wider font-sans text-white sm:text-[13px]">
        Free Shipping on All Orders over 200 EXCEPT 1/7th Scale Crawler and HongYan HY6
      </div>

      <header
        className={`group/header left-0 z-50 w-full transition-colors duration-300 ${
          !isHomePage
            ? "fixed top-0 bg-white text-black shadow-md"
            : isScrolled
              ? "fixed top-0 bg-white text-black shadow-md"
              : "absolute top-9.25 bg-transparent text-white hover:bg-white hover:text-black"
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="w-full">
          <div className="mx-auto grid min-h-18.75 grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 sm:min-h-25 sm:px-6 lg:min-h-31.75 lg:max-w-[1600px] lg:grid-cols-[180px_1fr_130px] lg:gap-5 lg:px-12">

            <Link
              href="/"
              className="flex items-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="/images/mainlogo/logo2.webp"
                alt="Rlaarlo"
                className={`h-auto w-28.75 object-contain sm:w-35 lg:w-42.5 ${
                  !isHomePage
                    ? "hidden"
                    : isScrolled
                      ? "hidden"
                      : "group-hover/header:hidden"
                }`}
              />

              <img
                src="/images/mainlogo/logo.webp"
                alt="Rlaarlo"
                className={`h-auto w-28.75 object-contain sm:w-35 lg:w-42.5 ${
                  !isHomePage
                    ? "block"
                    : isScrolled
                      ? "block"
                      : "hidden group-hover/header:block"
                }`}
              />
            </Link>

            <nav className="ml-4 hidden w-[77%] flex-wrap items-center justify-start gap-x-5 gap-y-12 lg:flex xl:gap-x-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setActiveMenu(link.name)}
                  className={`border-b pb-3 ${
                    link.name === "SUPPORT"
                      ? "pt-0"
                      : "pt-4"
                  } leading-0 text-[12px] font-bold tracking-[2px] transition-colors xl:text-[15px] xl:tracking-[3px] ${
                    activeMenu === link.name
                      ? "border-[#292929]"
                      : "border-transparent"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-4 sm:gap-6 lg:w-[25%] lg:gap-7 lg:pl-19">
              <button
                type="button"
                aria-label="Search"
                className="cursor-pointer transition-opacity hover:opacity-60"
              >
                <Search size={21} strokeWidth={1.8} />
              </button>

              <Link
                href="/account"
                aria-label="Account"
                className="transition-opacity hover:opacity-60"
              >
                <UserRound size={21} strokeWidth={1.8} />
              </Link>

              <button
                type="button"
                aria-label="Shopping cart"
                onClick={() => setCartOpen(true)}
                className="cursor-pointer transition-opacity hover:opacity-60"
              >
                <ShoppingCart size={21} strokeWidth={1.8} />
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setActiveMenu(null);
                }}
                className="flex cursor-pointer items-center justify-center lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X size={23} strokeWidth={1.8} />
                ) : (
                  <Menu size={23} strokeWidth={1.8} />
                )}
              </button>
            </div>
          </div>
        </div>

        {activeLink?.dropdown && (
          <div
            className={`absolute left-0 top-full hidden w-full border-t border-gray-200 bg-white text-black shadow-md lg:block ${
              activeMenu === "RC CARS"
                ? "px-30"
                : activeMenu === "RC PARTS"
                  ? "px-10"
                  : activeMenu === "VEHICLE SHOWCASE"
                    ? "pl-20"
                    : activeMenu === "ABOUT"
                      ? "pl-20"
                      : "px-20"
            }`}
          >
            <div className="mx-auto max-w-350 py-8">
              <div
                className={`flex ${
                  activeMenu === "RC CARS"
                    ? "gap-20"
                    : activeMenu === "RC PARTS"
                      ? "gap-8"
                      : "gap-12"
                }`}
              >
                <div
                  className={`h-100 overflow-y-auto scrollbar-none ${
                    activeMenu === "RC PARTS"
                      ? "grid grid-cols-9 content-start gap-x-8 gap-y-8"
                      : activeMenu === "VEHICLE SHOWCASE"
                        ? "grid grid-cols-4 content-start gap-x-12 gap-y-10"
                        : activeMenu === "ABOUT"
                          ? "grid w-250 grid-cols-3 content-start gap-x-2 pl-5"
                          : "flex flex-wrap gap-20"
                  }`}
                >
                  {activeLink.dropdown.sections
                    .filter(
                      (section) =>
                        section.title !== "SHOP BY SCALE" &&
                        section.title !== "SHOP BY STYLE"
                    )
                    .map((section) => (
                      <div key={section.title}>
                        <h3 className="mb-5 cursor-pointer text-[15px] font-bold tracking-[2px] hover:border-b">
                          {section.title}
                        </h3>

                        <div className="flex flex-col gap-4">
                          {section.items.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="w-fit text-[15px] font-medium text-[#777777] transition-colors hover:border-b hover:text-black"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}

                  {activeLink.dropdown.sections
                    .filter(
                      (section) =>
                        section.title === "SHOP BY SCALE"
                    )
                    .map((section) => (
                      <div key={section.title}>
                        <h3 className="mb-5 cursor-pointer text-[15px] font-bold tracking-[2px] hover:border-b">
                          {section.title}
                        </h3>

                        <div className="flex flex-col gap-4">
                          {section.items.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              className="w-fit text-[15px] font-medium text-[#777777] transition-colors hover:border-b hover:text-black"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}

                  {styleSection && (
                    <div>
                      <h3 className="mb-5 cursor-pointer text-[15px] font-bold tracking-[2px] hover:border-b">
                        {styleSection.title}
                      </h3>

                      <div className="flex flex-col gap-4">
                        {styleSection.items.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="w-fit text-[15px] font-medium text-[#777777] transition-colors hover:border-b hover:text-black"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {activeLink.dropdown.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-8">
                    {activeLink.dropdown.images.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group flex flex-col"
                      >
                        <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#eeeeee]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <h3 className="mt-4 w-fit self-center border-b border-transparent text-center text-[14px] font-bold tracking-[2px] transition-colors duration-300 group-hover:border-[#292929]">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-center text-[15px] text-[#777777]">
                          {item.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {mobileMenuOpen && (
          <div className="absolute left-0 top-full max-h-[calc(100vh-75px)] w-full overflow-y-auto border-t border-gray-200 bg-white text-black shadow-md lg:hidden">
            <div className="flex flex-col px-5 py-4 sm:px-8">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="border-b border-gray-100"
                >
                  <div className="flex items-center justify-between py-4">
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[13px] font-bold tracking-[2px] sm:text-[14px]"
                    >
                      {link.name}
                    </Link>

                    {link.dropdown && (
                      <button
                        type="button"
                        aria-label={`Open ${link.name} submenu`}
                        onClick={() =>
                          setActiveMenu(
                            activeMenu === link.name
                              ? null
                              : link.name
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center"
                      >
                        {activeMenu === link.name ? (
                          <X size={18} />
                        ) : (
                          <Menu size={18} />
                        )}
                      </button>
                    )}
                  </div>

                  {activeMenu === link.name &&
                    link.dropdown && (
                      <div className="flex flex-col gap-5 pb-5 pl-3">
                        {link.dropdown.sections.map((section) => (
                          <div key={section.title}>
                            <h3 className="mb-3 text-[12px] font-bold tracking-[1.5px]">
                              {section.title}
                            </h3>

                            <div className="flex flex-col gap-3">
                              {section.items.map((item) => (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    setActiveMenu(null);
                                  }}
                                  className="w-fit text-[13px] text-[#777777] hover:text-black"
                                >
                                  {item.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}

                        {link.dropdown.images.length > 0 && (
                          <div className="grid grid-cols-2 gap-4">
                            {link.dropdown.images.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                onClick={() =>
                                  setMobileMenuOpen(false)
                                }
                                className="flex flex-col"
                              >
                                <div className="aspect-square overflow-hidden rounded-lg bg-[#eeeeee]">
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="h-full w-full object-cover"
                                  />
                                </div>

                                <p className="mt-2 text-[12px] font-bold">
                                  {item.name}
                                </p>

                                <p className="mt-1 text-[12px] text-[#777777]">
                                  {item.description}
                                </p>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
      />
    </div>
  );
}
