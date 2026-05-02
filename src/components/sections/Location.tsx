"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Car, Bus, Compass, Play, Map } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Location() {
  return (
    <section id="location" className="section-padding bg-background relative overflow-hidden border-t border-border">
      <div className="absolute inset-0 z-0 opacity-15">
        <Image 
          src="https://images.unsplash.com/photo-1520483844508-854c9f40c767?q=80&w=2070&auto=format&fit=crop"
          alt="Beach Background"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, type: "spring" } as any}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8 text-left">
              <div className="w-20 h-2 bg-accent rounded-full" />
              <h2 className="text-6xl md:text-[8rem] font-serif font-black text-foreground leading-[0.8] tracking-tighter">
                Find <span className="text-gradient italic">Paradise.</span>
              </h2>
              <p className="text-muted-foreground text-xl md:text-2xl font-sans font-light leading-relaxed max-w-xl">
                Tucked away in a pristine pocket of Lian, Batangas. A vibrant escape just a scenic drive from the city.
              </p>
            </div>

            <div className="space-y-6">
              <motion.div whileHover={{ x: 20 }} className="flex gap-8 items-center p-8 bg-white rounded-[3rem] shadow-xl shadow-foreground/5 border border-white group transition-all duration-500">
                <div className="p-5 bg-primary text-white rounded-[2rem] shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
                  <Car size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-black text-foreground uppercase tracking-tight">The Road Trip</h4>
                  <p className="text-muted-foreground font-sans font-light">Waze: "Raffy's Reef Sanctuary". 2.5 hours of scenic Tagaytay views.</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ x: 20 }} className="flex gap-8 items-center p-8 bg-white rounded-[3rem] shadow-xl shadow-foreground/5 border border-white group transition-all duration-500">
                <div className="p-5 bg-accent text-white rounded-[2rem] shadow-lg shadow-accent/20 group-hover:-rotate-12 transition-transform">
                  <Bus size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-black text-foreground uppercase tracking-tight">The Coastal Bus</h4>
                  <p className="text-muted-foreground font-sans font-light">Direct coach from PITX to Lian Proper. Local tricycles ready for the final mile.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, type: "spring" }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-[5rem] overflow-hidden shadow-2xl border-[12px] border-white group"
          >
            <div className="absolute inset-0 bg-secondary flex items-center justify-center">
              <Image 
                src="https://images.unsplash.com/photo-1545156521-77bd85671d30?q=80&w=2080&auto=format&fit=crop"
                alt="Map View"
                fill
                className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-[5s]"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-1000" />
              <div className="relative z-10 text-center space-y-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-accent blur-3xl opacity-40 animate-ping rounded-full" />
                  <MapPin size={100} className="text-accent relative z-10 drop-shadow-2xl" />
                </div>
                <div className="bg-white/90 backdrop-blur-md px-10 py-5 rounded-[2rem] shadow-2xl border border-white">
                  <span className="text-lg font-serif font-black text-foreground block">RAFFY'S REEF</span>
                  <span className="text-[10px] font-sans font-black tracking-[0.4em] text-accent uppercase italic">Paradise Found</span>
                </div>
                <Button className="bg-foreground text-white rounded-full px-10 h-14 font-black uppercase tracking-widest text-xs hover:bg-primary shadow-2xl transform group-hover:scale-110 transition-all">
                  Get Directions <Map className="ml-2" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
