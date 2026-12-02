"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import EnquiryModal from "./EnquiryModal";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#ffffff] border-b border-[#390066]/8">
      
      {/* Clevaro Top Utility Row */}
      <div className="bg-[#390066] text-[#f3e8ff] text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff6b00] inline-block animate-pulse" />
            <span className="font-semibold text-white">Yashin Facilities Management & Services W.L.L.</span>
            <span className="hidden sm:inline text-[#f3e8ff]/80">| C.R. No: 191809 • Doha, Qatar</span>
          </div>
          <div className="flex items-center space-x-6 text-xs font-medium">
            <a href="tel:+97477715332" className="hover:text-[#ff6b00] transition-colors">
              Tel: +974 7771 5332 / 7776 2177
            </a>
          </div>
        </div>
      </div>

      {/* Main Clevaro Navbar: Prominent Yashin Logo, Center Pill Navigation, Right Lime CTA Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/media/yashin-logo-color.png"
            alt="Yashin Facilities Management & Services W.L.L."
            width={180}
            height={60}
            priority
            className="h-10 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Center Navigation Links (Exact Clevaro floating pill container) */}
        <nav className="hidden md:flex items-center bg-[#ffffff] px-6 py-2 rounded-full border border-[#390066]/8 shadow-xs space-x-7 text-sm font-semibold text-[#1d122b]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors py-1 relative ${
                  isActive
                    ? "text-[#390066] font-bold"
                    : "text-[#645b70] hover:text-[#390066]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#390066] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action: Clevaro Lime CTA Pill Button opening Enquiry Modal */}
        <div className="hidden lg:flex items-center space-x-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] hover:from-[#ff5b00] hover:to-[#e65100] text-white font-bold text-xs tracking-tight transition-all shadow-xs hover:scale-105 cursor-pointer"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#390066]" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#390066] hover:bg-[#f3e8ff] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#ffffff] border-b border-[#390066]/10 px-6 py-6 overflow-hidden"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-bold transition-colors ${
                    pathname === link.href ? "text-[#390066]" : "text-[#645b70]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-[#390066]/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff5b00] text-white font-bold text-sm tracking-tight cursor-pointer"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reusable Enquiry Modal */}
      <EnquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </header>
  );
}
