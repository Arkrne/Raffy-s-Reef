"use client";

import React from "react";
import { motion } from "framer-motion";
import { ImageAutoSlider } from "@/components/ui/image-auto-slider";
import { ArrowUpRight, Camera, Sparkles } from "lucide-react";

export function Gallery() {
  return (
    <section id="gallery" className="section-padding bg-white overflow-hidden relative border-t border-border">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <div className="container mx-auto px-8 mb-24 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-12 text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl space-y-8"
          >
            <div className="p-4 bg-primary text-white rounded-3xl w-fit mx-auto lg:mx-0 shadow-2xl shadow-primary/20 -rotate-6">
              <Camera size={32} />
            </div>
            <h2 className="text-7xl md:text-[12rem] font-serif font-black text-foreground leading-[0.75] tracking-tighter">
              The <br /><span className="text-gradient drop-shadow-sm uppercase">Perspective.</span>
            </h2>
            <p className="max-w-xl text-muted-foreground font-sans font-medium text-xl md:text-2xl leading-relaxed">
              Every shot is a story. Experience the raw beauty and vibrant energy of Raffy's Reef.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center lg:items-end gap-10"
          >
            <div className="flex gap-4 p-2 bg-secondary rounded-[2.5rem] shadow-inner">
              {["Exterior", "Internal", "Aerial"].map(tab => (
                <button key={tab} className="px-10 py-4 text-xs font-black tracking-widest uppercase hover:bg-white hover:shadow-lg rounded-full transition-all cursor-pointer">
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 text-accent animate-bounce">
              <Sparkles />
              <span className="text-xs font-black tracking-[0.3em] uppercase">Interactive Kinetic View</span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
      >
        <ImageAutoSlider />
      </motion.div>
      
      <div className="container mx-auto px-8 mt-24 flex justify-center relative z-10">
        <button className="group flex items-center gap-6 text-foreground font-sans text-lg font-black tracking-widest uppercase hover:text-primary transition-all duration-500">
          EXPLORE FULL ARCHIVE
          <div className="w-20 h-20 rounded-full bg-accent text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-45 transition-all duration-500 shadow-2xl shadow-accent/30">
            <ArrowUpRight size={32} strokeWidth={3} />
          </div>
        </button>
      </div>
    </section>
  );
}
