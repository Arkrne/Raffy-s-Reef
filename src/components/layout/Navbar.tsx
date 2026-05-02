"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  
  const width = useTransform(scrollY, [0, 100], ["100%", "92%"]);
  const top = useTransform(scrollY, [0, 100], ["0rem", "1.5rem"]);
  const borderRadius = useTransform(scrollY, [0, 100], ["0px", "2.5rem"]);
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.4)"]
  );
  const backdropFilter = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(32px)"]);
  const boxShadow = useTransform(
    scrollY,
    [0, 100],
    ["0px 0px 0px rgba(0,0,0,0)", "0px 10px 40px rgba(0,0,0,0.08)"]
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <motion.header
        style={{ width, top, backgroundColor, backdropFilter, borderRadius, boxShadow }}
        className="h-20 flex items-center border border-transparent pointer-events-auto transition-all duration-500 hover:border-white/20 group"
      >
        <div className="container mx-auto px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
              <span className="text-white font-serif font-bold text-xl">R</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-lg font-serif font-black tracking-tight text-foreground uppercase">
                Raffy's <span className="text-primary italic font-light">Reef</span>
              </span>
              <span className="text-[9px] font-sans font-black tracking-[0.4em] text-accent uppercase opacity-80">Sanctuary</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-12">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[10px] font-sans font-black tracking-[0.3em] text-muted-foreground hover:text-primary transition-colors uppercase"
              >
                {link.label}
              </Link>
            ))}
            <button className="bg-foreground text-white px-8 py-3 rounded-full text-[10px] font-sans font-black tracking-[0.3em] uppercase hover:bg-accent hover:scale-105 transition-all shadow-xl shadow-foreground/10">
              Reserve
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-4 p-8 beach-glass rounded-[3rem] md:hidden flex flex-col gap-6"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-serif tracking-tight text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <button className="w-full bg-accent text-white py-5 rounded-full font-sans font-black tracking-[0.2em] uppercase">
              Reserve Stay
            </button>
          </motion.div>
        )}
      </motion.header>
    </div>
  );
}
