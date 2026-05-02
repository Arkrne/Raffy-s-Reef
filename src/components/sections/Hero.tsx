"use client";

import React from "react";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Waves, ArrowRight, Play, Star, Sparkles, Zap, MapPin, Anchor } from "lucide-react";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.6, type: "spring", stiffness: 100 } as any
    },
  };

  return (
    <ScrollExpandMedia
      mediaType="video"
      // Foreground video: Cosmic Journey from the prompt
      mediaSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYuZ5R8ahEEZ4aQK56LizRdfBSqeDMsmUIrJN1"
      posterSrc="https://images.pexels.com/videos/5752729/space-earth-universe-cosmos-5752729.jpeg"
      // Background image: webp from the prompt (it's a photo, not a video)
      bgImageSrc="https://me7aitdbxq.ufs.sh/f/2wsMIGDMQRdYMNjMlBUYHaeYpxduXPVNwf8mnFA61L7rkcoS"
      title="Raffy's Reef"
      date="Est. 2026"
      scrollToExpand="Scroll to Explode"
      textBlend={false}
    >
      <motion.div 
        className="max-w-7xl mx-auto py-20 relative z-50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Layered Decorative Blobs */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full animate-float pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center relative">
          
          {/* Hero Storytelling */}
          <motion.div variants={itemVariants} className="lg:col-span-8 space-y-12">
            <div className="inline-flex items-center gap-4 px-8 py-3 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-3xl border-b-4 border-accent transform -rotate-2">
              <Zap size={20} className="text-accent fill-accent" />
              <span className="text-sm font-black uppercase tracking-[0.4em] text-foreground">The New Standard of Beach Life</span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-8xl md:text-[14rem] font-serif font-black leading-[0.7] tracking-tight text-foreground">
                Ocean <br />
                <span className="text-gradient italic drop-shadow-[0_15px_40px_rgba(249,115,22,0.3)]">Power.</span> <br />
                <span className="text-foreground uppercase tracking-tighter">Family Joy.</span>
              </h2>
              <div className="h-2 w-32 bg-primary rounded-full animate-pulse" />
            </div>

            <div className="space-y-8 max-w-2xl">
              <p className="text-muted-foreground text-2xl md:text-4xl font-sans font-light leading-snug">
                Welcome to Raffy’s Reef—where the raw energy of the Pacific meets the refined comfort of a private estate. 
                Designed for those who believe a vacation should be as vibrant as the ocean itself.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-16 pt-10">
              <div className="flex gap-4 items-center group cursor-default">
                <div className="p-4 bg-secondary rounded-2xl text-accent group-hover:bg-accent group-hover:text-white transition-all shadow-lg"><Anchor /></div>
                <div className="space-y-1">
                  <p className="text-2xl font-serif font-black text-foreground leading-none">Pristine</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Marine Life</p>
                </div>
              </div>
              <div className="flex gap-4 items-center group cursor-default">
                <div className="p-4 bg-secondary rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-lg"><MapPin /></div>
                <div className="space-y-1">
                  <p className="text-2xl font-serif font-black text-foreground leading-none">Exclusive</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Lian Address</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Community Card */}
          <motion.div 
            variants={itemVariants} 
            className="lg:col-span-4"
          >
            <div className="p-14 bg-white rounded-[6rem] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.2)] border-t-8 border-primary relative group overflow-hidden">
              <div className="absolute bottom-0 right-0 p-12 opacity-5">
                <Waves size={120} strokeWidth={4} />
              </div>
              
              <div className="space-y-12 relative z-10">
                <div className="flex justify-between items-start">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center text-white shadow-2xl transform rotate-6 group-hover:rotate-0 transition-all duration-700">
                    <Play fill="currentColor" size={40} />
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-5xl font-serif font-black text-foreground leading-none tracking-tight text-balance">The reef vibe is alive.</h3>
                  <p className="text-xl text-muted-foreground font-sans font-light leading-relaxed">Join hundreds of families who have redefined their summer at the reef.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-4">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-secondary overflow-hidden shadow-lg">
                          <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="Guest" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <span className="text-xs font-black text-accent ml-2 tracking-widest uppercase">Join the vibe</span>
                  </div>
                  
                  <Button className="w-full h-24 rounded-[3rem] bg-foreground hover:bg-accent text-white text-2xl font-black uppercase tracking-widest shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95">
                    Reserve Now
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </ScrollExpandMedia>
  );
}
