"use client";

import React from "react";
import Link from "next/link";
import { NAV_LINKS, RESORT_INFO } from "@/lib/constants";
import { motion } from "framer-motion";
import { Palmtree, Mail, Phone, MapPin, Zap } from "lucide-react";
import { FaFacebookF, FaInstagram, FaEnvelope } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-32 relative overflow-hidden border-t-8 border-accent">
      {/* Intense Background Layers */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-30" />
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-accent/20 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full" />

      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Brand Power */}
          <div className="lg:col-span-6 space-y-12">
            <Link href="/" className="flex items-center gap-6 group">
              <div className="w-20 h-20 bg-accent rounded-[2rem] flex items-center justify-center shadow-[0_20px_50px_rgba(249,115,22,0.4)] transform group-hover:rotate-[360deg] transition-transform duration-1000">
                <Palmtree className="text-white" size={40} />
              </div>
              <div className="flex flex-col">
                <span className="text-5xl md:text-7xl font-serif font-black tracking-tighter uppercase italic leading-none">
                  Raffy's <span className="text-accent not-italic">Reef</span>
                </span>
                <span className="text-sm font-sans font-black tracking-[0.6em] text-primary uppercase mt-2">Sanctuary Estate</span>
              </div>
            </Link>
            
            <p className="text-white/60 font-sans font-light text-2xl max-w-xl leading-relaxed">
              "Experience the raw energy of the Pacific coast in a sanctuary designed for those who live life in full color."
            </p>

            <div className="flex gap-6">
              {[FaInstagram, FaFacebookF, FaEnvelope].map((Icon, i) => (
                <button key={i} className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:scale-110 transition-all duration-500 shadow-xl">
                  <Icon size={24} />
                </button>
              ))}
            </div>
          </div>

          {/* Explosive Links */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-xs font-black tracking-[0.5em] uppercase text-primary border-b border-primary/20 pb-4 inline-block">The Map</h4>
            <ul className="grid grid-cols-1 gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-2xl font-serif font-bold text-white/40 hover:text-white hover:pl-4 transition-all duration-500 flex items-center gap-4 group"
                  >
                    <div className="w-2 h-2 bg-accent rounded-full scale-0 group-hover:scale-100 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact High-Energy */}
          <div className="lg:col-span-3 space-y-10">
            <h4 className="text-xs font-black tracking-[0.5em] uppercase text-accent border-b border-accent/20 pb-4 inline-block">Connect</h4>
            <ul className="space-y-10">
              <li className="flex gap-6 items-start group">
                <div className="p-4 bg-primary/20 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all"><MapPin size={24} /></div>
                <div className="space-y-1">
                  <p className="text-xs font-black text-white/40 uppercase">Location</p>
                  <p className="text-lg font-medium">{RESORT_INFO.location}</p>
                </div>
              </li>
              <li className="flex gap-6 items-start group">
                <div className="p-4 bg-accent/20 rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all"><Phone size={24} /></div>
                <div className="space-y-1">
                  <p className="text-xs font-black text-white/40 uppercase">Hotline</p>
                  <p className="text-lg font-medium">{RESORT_INFO.phone}</p>
                </div>
              </li>
            </ul>
            
            <div className="pt-10">
              <div className="p-8 bg-gradient-to-br from-primary to-accent rounded-[3rem] shadow-2xl relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                <Zap size={48} className="absolute -right-4 -bottom-4 text-white/20 rotate-12" />
                <h5 className="text-xl font-black uppercase tracking-tighter">Ready?</h5>
                <p className="text-sm font-bold opacity-80">Request an exclusive private tour.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-48 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12 text-[10px] font-sans font-black tracking-[0.4em] uppercase text-white/20">
          <p>© 2026 RAFFY'S REEF ESTATE. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap justify-center gap-12">
            <Link href="/privacy" className="hover:text-accent transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-accent transition-colors">Terms</Link>
            <div className="flex items-center gap-4">
              <span>EXPERIENCE BY</span>
              <span className="text-white opacity-100 font-serif italic text-base tracking-normal normal-case">Francis T. Saldua</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
