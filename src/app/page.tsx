"use client";

import { Hero } from "@/components/sections/Hero";
import { Accommodations } from "@/components/sections/Accommodations";
import { Amenities } from "@/components/sections/Amenities";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { Rules } from "@/components/sections/Rules";
import { FAQs } from "@/components/sections/FAQs";
import InteractiveSelector from "@/components/ui/interactive-selector";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-background">
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 50% 50%)" }}
            transition={{ duration: 1.5, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[100] bg-foreground flex items-center justify-center pointer-events-none"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-white text-6xl md:text-9xl font-serif font-black tracking-tighter uppercase italic">
                Raffy's <span className="text-accent">Reef</span>
              </h1>
              <div className="mt-4 flex justify-center gap-2">
                <motion.div 
                  animate={{ scaleY: [1, 2, 1] }} 
                  transition={{ repeat: Infinity, duration: 1 }} 
                  className="w-1 h-8 bg-primary rounded-full" 
                />
                <motion.div 
                  animate={{ scaleY: [1, 2, 1] }} 
                  transition={{ repeat: Infinity, duration: 1, delay: 0.1 }} 
                  className="w-1 h-8 bg-accent rounded-full" 
                />
                <motion.div 
                  animate={{ scaleY: [1, 2, 1] }} 
                  transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} 
                  className="w-1 h-8 bg-primary rounded-full" 
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Hero />
      
      {/* Full Element Beach Background Transition */}
      <div className="relative w-full h-[60vh] overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1506929199175-6ce80ff1c500?q=80&w=1920&auto=format&fit=crop"
          alt="Beach Shore"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="relative z-10 -mt-32">
        <Accommodations />
        
        {/* Kinetic Interactive Section */}
        <section className="bg-primary/5 overflow-hidden relative border-y border-border">
          <div className="absolute inset-0 opacity-10">
            <Image 
              src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop"
              alt="Nature"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-accent/5" />
          <div className="container mx-auto px-4">
            <InteractiveSelector />
          </div>
        </section>

        <Amenities />
        <Gallery />
        
        {/* Editorial Beach Moment */}
        <div className="relative w-full h-[80vh] overflow-hidden border-y border-border">
          <Image 
            src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=1920&auto=format&fit=crop"
            alt="Beach Zen"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <h2 className="text-white text-7xl md:text-[10rem] font-serif italic font-light opacity-90 leading-none drop-shadow-2xl">
              Alive.
            </h2>
          </div>
        </div>

        <Location />
        <Rules />
        <FAQs />
      </div>
    </div>
  );
}
