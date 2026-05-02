"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Ban, AlertCircle, Info, HandHeart, Sparkles } from "lucide-react";
import Image from "next/image";

const RULES = [
  { icon: <Clock size={28} />, label: "Check-in / Out", value: "14:00 / 12:00", color: "bg-primary" },
  { icon: <Ban size={28} />, label: "Mindful Smoking", value: "Outdoor Only", color: "bg-destructive" },
  { icon: <AlertCircle size={28} />, label: "Quiet Hours", value: "22:00 - 07:00", color: "bg-accent" },
];

const POLICIES = [
  { name: "Eco Contribution", price: "₱20", detail: "Per Guest / Brgy Support" },
  { name: "Private Parking", price: "Free", detail: "Secured for 4 Vehicles" },
  { name: " Provisions", price: "No Corkage", detail: "Food & Water Only" },
];

export function Rules() {
  return (
    <section id="rules" className="section-padding bg-background relative overflow-hidden border-t border-border">
      <div className="absolute inset-0 z-0 opacity-15">
        <Image 
          src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop"
          alt="Beach Background"
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* Estate Protocol */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            <div className="space-y-8">
              <div className="w-20 h-2 bg-primary rounded-full" />
              <h2 className="text-6xl md:text-[8rem] font-serif font-black text-foreground leading-[0.8] tracking-tighter">
                Stay <br /><span className="text-gradient">Synced.</span>
              </h2>
              <p className="text-muted-foreground text-xl md:text-2xl font-sans font-light leading-relaxed max-w-sm">
                Guidelines built for harmony and high-energy relaxation.
              </p>
            </div>
            
            <div className="space-y-6 max-w-md">
              {RULES.map((rule) => (
                <motion.div 
                  key={rule.label} 
                  whileHover={{ scale: 1.05, x: 20 }}
                  className="flex items-center justify-between p-8 bg-white rounded-[2.5rem] shadow-xl shadow-foreground/5 border border-white group transition-all duration-500"
                >
                  <div className="flex items-center gap-6">
                    <div className={`p-4 ${rule.color} text-white rounded-2xl shadow-lg transform group-hover:rotate-12 transition-transform`}>
                      {rule.icon}
                    </div>
                    <span className="font-serif text-2xl font-black text-foreground">{rule.label}</span>
                  </div>
                  <span className="text-[10px] font-sans font-black tracking-[0.2em] text-accent uppercase">{rule.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Fees & Commitment */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, type: "spring" }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            <div className="space-y-8">
              <h3 className="text-accent font-sans text-[10px] font-black tracking-[0.5em] uppercase italic text-right">Commitment</h3>
              <h2 className="text-5xl md:text-8xl font-serif font-black text-foreground leading-[0.9] text-right">Pure <br /><span className="text-primary italic">Transparency.</span></h2>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {POLICIES.map((policy) => (
                <motion.div 
                  key={policy.name}
                  whileHover={{ y: -10 }}
                  className="flex justify-between items-end p-8 bg-secondary/30 rounded-[2.5rem] border-2 border-dashed border-primary/20 group hover:border-primary transition-all duration-500"
                >
                  <div className="space-y-2 text-white">
                    <h4 className="font-serif text-3xl font-black text-foreground">{policy.name}</h4>
                    <p className="text-[11px] font-sans font-bold tracking-[0.2em] text-muted-foreground uppercase">{policy.detail}</p>
                  </div>
                  <span className="text-5xl font-serif font-black text-accent drop-shadow-sm">{policy.price}</span>
                </motion.div>
              ))}
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="p-10 bg-gradient-to-br from-primary to-accent rounded-[3rem] flex gap-8 items-start group shadow-2xl shadow-primary/20"
            >
              <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl text-white">
                <HandHeart size={32} />
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-black tracking-[0.3em] uppercase text-white">Cancellation Charter</h4>
                <p className="text-base font-sans font-medium text-white/90 leading-relaxed">Full refund up to 14 days. 50% between 14-7 days. No refund within the final week. We value your commitment.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
