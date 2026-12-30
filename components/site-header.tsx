"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/blog", label: "Blog" },
  ];

  const brandLogo = (
    <div className="flex items-center gap-2.5 shrink-0">
      <Image
        src="/images/logo.png"
        alt="SkillKwiz Logo"
        width={42}
        height={41}
        priority
        className="w-10 h-10 object-contain shrink-0 -mt-1.5"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-lg lg:text-xl font-bold tracking-tight text-white whitespace-nowrap">
          SkillKwiz
        </span>
        <span className="text-[11px] font-medium text-blue-100 whitespace-nowrap">
          How much do you know?
        </span>
      </div>
    </div>
  );

  return (
    <div className="w-full fixed top-0 left-0 z-50 px-0 md:px-4">
      <nav className="relative flex flex-col w-full md:w-11/12 lg:w-4/5 max-w-5xl mx-auto bg-[#003b8e]/95 backdrop-blur-md text-white rounded-b-3xl shadow-lg border-x border-b border-white/15">
        <div className="relative z-20 flex items-center justify-between px-5 md:px-8 py-2.5">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center py-1 shrink-0 focus:outline-none"
            aria-label="SkillKwiz - How much do you know?"
          >
            {brandLogo}
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-3 lg:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-2.5 px-2 md:px-3 text-sm lg:text-base font-medium whitespace-nowrap transition-colors ${
                  pathname === link.href
                    ? "text-[#f6c648] font-semibold"
                    : "text-white hover:text-[#f6c648]"
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-[#c3dfff] to-[#f6c648] transform origin-left transition-transform duration-300 ${
                    pathname === link.href
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#003b8e] rounded-b-3xl border-t border-white/15 w-full shadow-lg transition-all duration-300 ease-in-out">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative group py-3 text-base font-medium w-full text-center transition-colors ${
                  pathname === link.href
                    ? "text-[#f6c648] font-semibold"
                    : "text-white hover:text-[#f6c648]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-[#c3dfff] to-[#f6c648] transform origin-left transition-transform duration-300 ${
                    pathname === link.href
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
