"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bed, Users, Square, ChevronRight, Star, Heart, Camera } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const ROOMS = [
  {
    title: "The Sunrise Suite",
    description: "Bathed in golden light. This suite is an explosion of morning energy and coastal colors.",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1974&auto=format&fit=crop",
    details: ["1 King Master", "Beachfront View", "45 sqm"],
    color: "bg-orange-400"
  },
  {
    title: "The Wave Bunk",
    description: "High-energy bunk haven for the ultimate group bonding. Designed for laughter and late-night stories.",
    image: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop",
    details: ["8 Bed System", "Direct Pool Access", "60 sqm"],
    color: "bg-primary"
  },
];

export function Accommodations() {
  return (
    <section id="accommodations" className="section-padding bg-white relative overflow-hidden">
      {/* High-Energy Color Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[150px]" />

      <div className="container mx-auto px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-24 space-y-8"
        >
          <div className="p-4 bg-accent/10 text-accent rounded-3xl rotate-6 shadow-xl border border-accent/20">
            <Camera size={32} />
          </div>
          <h2 className="text-7xl md:text-[10rem] font-serif font-black text-foreground leading-[0.75] tracking-tighter">
            Tropical <br /><span className="text-gradient">Living.</span>
          </h2>
          <p className="max-w-xl text-muted-foreground font-sans font-medium text-xl md:text-3xl">
            Escape the ordinary. Our quarters are built for high-vibe family energy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {ROOMS.map((room, index) => (
            <motion.div
              key={room.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, type: "spring" } as any}
              viewport={{ once: true, margin: "-100px" }}
              whileHover={{ y: -20, rotate: index % 2 === 0 ? 1 : -1 }}
              className="bg-white rounded-[4rem] p-6 shadow-[0_50px_100px_rgba(0,0,0,0.08)] border-2 border-primary/10 group"
            >
              <div className="relative aspect-video rounded-[3.5rem] overflow-hidden mb-10 shadow-2xl">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover transition-transform duration-[3s] group-hover:scale-110"
                />
                <div className="absolute top-8 left-8 flex gap-2">
                  <div className="px-5 py-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg">
                    <span className="text-[10px] font-black tracking-widest text-accent uppercase">Top Rated</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-10 px-8 pb-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-4xl md:text-6xl font-serif font-black text-foreground tracking-tight">{room.title}</h3>
                  <div className="p-4 bg-secondary rounded-2xl text-primary"><Heart className="fill-current" /></div>
                </div>
                <p className="text-muted-foreground font-sans font-light leading-relaxed text-xl">{room.description}</p>
                
                <div className="flex flex-wrap gap-8 pt-10 border-t border-border">
                  <div className="flex items-center gap-4">
                    <Bed size={24} className="text-accent" />
                    <span className="text-sm font-black uppercase text-foreground">{room.details[0]}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Users size={24} className="text-accent" />
                    <span className="text-sm font-black uppercase text-foreground">{room.details[1]}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Square size={24} className="text-accent" />
                    <span className="text-sm font-black uppercase text-foreground">{room.details[2]}</span>
                  </div>
                </div>

                <Button className="w-full h-20 rounded-[2.5rem] bg-foreground hover:bg-primary text-white text-lg font-black uppercase tracking-widest shadow-2xl transition-all duration-500">
                  Select This Vibe
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
