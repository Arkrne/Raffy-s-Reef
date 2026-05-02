"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircleQuestion, Sparkles, HelpCircle, PhoneCall, Globe, Ship } from "lucide-react";
import Image from "next/image";

const FAQS = [
  {
    question: "The Arrival Timeline?",
    answer: "Kick off your stay at 14:00! Check-out is observed at 12:00. We are flexible for early arrivals if the sanctuary is ready and the vibes are right.",
  },
  {
    question: "Mindful Pet Protocol?",
    answer: "We love your four-legged inner circle! A tiny conservation contribution ensures we keep the reef pristine for everyone.",
  },
  {
    question: "Culinary Logistics?",
    answer: "No corkage on provisions! Bring your best catch. For professional bar setups, a minimal management fee applies.",
  },
  {
    question: "Luminosity Assurance?",
    answer: "Full-capacity silent power continuity. Your AC and entertainment never miss a beat, even in a storm.",
  },
  {
    question: "Guest Scale?",
    answer: "Optimized for 12, expandable to 15 with premium floor arrangements. We celebrate large-scale family bonding.",
  },
];

export function FAQs() {
  return (
    <section id="faqs" className="section-padding bg-background relative overflow-hidden border-t border-border">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=1920&auto=format&fit=crop"
          alt="Beach Background"
          fill
          className="object-cover object-center opacity-[0.08]"
        />
      </div>

      {/* Kinetic Blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4" />

      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          
          {/* Content Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring" } as any}
            className="lg:col-span-4 space-y-12"
          >
            <div className="space-y-8">
              <div className="p-6 bg-primary text-white rounded-[2.5rem] w-fit shadow-2xl shadow-primary/30 rotate-3 animate-float">
                <HelpCircle size={48} />
              </div>
              <h2 className="text-7xl md:text-9xl font-serif font-black text-foreground leading-[0.75] tracking-tighter">
                Smart <br /><span className="text-gradient drop-shadow-sm uppercase italic">Logic.</span>
              </h2>
              <p className="text-muted-foreground font-sans font-medium text-2xl leading-relaxed">
                Everything you need to make your Raffy's Reef escape flawless. No hidden fine print.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-10">
              <div className="p-8 bg-white rounded-[3rem] shadow-xl border border-white flex gap-6 items-center group cursor-pointer hover:bg-secondary transition-all">
                <div className="p-4 bg-accent/10 text-accent rounded-2xl group-hover:bg-accent group-hover:text-white transition-all"><PhoneCall /></div>
                <span className="font-sans font-black text-xs tracking-widest uppercase">Live Concierge</span>
              </div>
              <div className="p-8 bg-white rounded-[3rem] shadow-xl border border-white flex gap-6 items-center group cursor-pointer hover:bg-secondary transition-all">
                <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:bg-primary group-hover:text-white transition-all"><Ship /></div>
                <span className="font-sans font-black text-xs tracking-widest uppercase">Island Charters</span>
              </div>
            </div>
          </motion.div>

          {/* Accordion Core */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, type: "spring", delay: 0.2 }}
            className="lg:col-span-8 w-full"
          >
            <Accordion className="w-full space-y-6">
              {FAQS.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-white/90 backdrop-blur-xl border border-white rounded-[3.5rem] px-12 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] overflow-hidden group transition-all hover:bg-white data-[state=open]:shadow-primary/20"
                >
                  <AccordionTrigger className="text-left font-serif text-3xl md:text-5xl font-black text-foreground hover:no-underline py-12 group-hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-sans font-light text-2xl pb-12 leading-relaxed border-t border-border pt-10">
                    {faq.answer}
                    <div className="mt-10 flex gap-4">
                      <div className="h-1 w-20 bg-accent rounded-full" />
                      <div className="h-1 w-10 bg-primary rounded-full opacity-30" />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>

        {/* High-Energy Action Strip */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-32 p-12 bg-foreground rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-12 shadow-[0_40px_100px_rgba(0,0,0,0.3)] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_20%,rgba(249,115,22,0.15),transparent_50%)]" />
          
          <div className="flex gap-8 items-center relative z-10">
            <div className="w-20 h-20 bg-accent rounded-[2rem] flex items-center justify-center text-white shadow-2xl animate-float">
              <Sparkles size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl md:text-5xl font-serif font-black">Still Curious?</h3>
              <p className="text-white/60 text-lg font-light">Our elite concierge is standing by live on WhatsApp.</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 relative z-10 w-full md:w-auto">
            <button className="h-20 bg-accent text-white px-16 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(249,115,22,0.4)] border-b-4 border-black/20">
              WhatsApp Now
            </button>
            <button className="h-20 border-2 border-white/20 text-white px-12 rounded-full font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
              Direct Inquire
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
