"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  FaUtensils, FaWifi, FaSnowflake, FaSwimmingPool, FaParking, FaTv, FaCoffee, FaShieldAlt
} from "react-icons/fa";
import { GiBarbecue, GiMicrophone, GiWashingMachine, GiElectric } from "react-icons/gi";
import { MdOutlineHotTub, MdOutlineBeachAccess, MdOutlineOutdoorGrill } from "react-icons/md";
import Image from "next/image";
import { Sparkles, Heart } from "lucide-react";

const AMENITY_GROUPS = [
  {
    title: "Culinary Art",
    icon: <FaUtensils size={44} />,
    items: ["Gourmet Kitchen", "Gas Stove & Oven", "Outdoor BBQ Area", "Water Purification", "Dining Suite"],
    color: "from-orange-400 to-rose-500",
    bgIcon: <MdOutlineOutdoorGrill size={120} />
  },
  {
    title: "Digital Flow",
    icon: <FaWifi size={44} />,
    items: ["Starlink Internet", "Smart Entertainment", "Platinum Karaoke", "Bluetooth Audio", "Work Sanctuaries"],
    color: "from-cyan-400 to-blue-600",
    bgIcon: <GiMicrophone size={120} />
  },
  {
    title: "Atmosphere",
    icon: <FaSnowflake size={44} />,
    items: ["Full Air Conditioning", "Heated Showers", "Pure Cotton Linens", "Daily Housekeeping", "Silent Backup Power"],
    color: "from-blue-400 to-indigo-600",
    bgIcon: <GiElectric size={120} />
  },
  {
    title: "The Reef",
    icon: <FaSwimmingPool size={44} />,
    items: ["Private Infinity Pool", "Shoreline Access", "Sun Deck", "Outdoor Rain Shower", "Secure Estate Parking"],
    color: "from-emerald-400 to-teal-600",
    bgIcon: <MdOutlineBeachAccess size={120} />
  },
];

export function Amenities() {
  return (
    <section id="amenities" className="section-padding bg-background relative overflow-hidden">
      {/* Immersive Stacked Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop"
          alt="Beach Background"
          fill
          className="object-cover object-center opacity-10 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      {/* Kinetic Animated Blobs */}
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full animate-pulse -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/10 blur-[150px] rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-32 space-y-10"
        >
          <div className="inline-flex items-center gap-4 px-10 py-4 bg-white shadow-2xl rounded-full border-b-8 border-primary transform -rotate-2">
            <Sparkles className="text-primary animate-spin-slow" size={24} />
            <span className="text-sm font-black uppercase tracking-[0.5em] text-foreground">Premium Living</span>
          </div>
          <h2 className="text-7xl md:text-[12rem] font-serif font-black text-foreground leading-[0.7] tracking-tighter">
            Epic <br /><span className="text-gradient italic">Essentials.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {AMENITY_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, type: "spring", bounce: 0.4 } as any}
              viewport={{ once: true }}
              whileHover={{ y: -30, scale: 1.05 }}
              className="bg-white/80 backdrop-blur-3xl p-14 rounded-[5rem] shadow-2xl border-4 border-white group relative overflow-hidden flex flex-col items-center text-center"
            >
              {/* Massive Ghost Icon */}
              <div className="absolute -top-10 -right-10 text-foreground/5 group-hover:text-primary/10 transition-colors duration-1000 rotate-12 group-hover:rotate-0 transform scale-150">
                {group.bgIcon}
              </div>

              <div className={`mb-12 p-10 bg-gradient-to-tr ${group.color} rounded-[3rem] text-white shadow-2xl shadow-primary/20 transform group-hover:rotate-[360deg] transition-transform duration-1000`}>
                {group.icon}
              </div>

              <h3 className="text-4xl font-serif font-black mb-10 text-foreground tracking-tight">{group.title}</h3>
              
              <ul className="space-y-6 w-full">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center justify-center gap-4 text-muted-foreground font-sans font-bold text-lg group-hover:text-foreground transition-all group-hover:translate-x-2">
                    <div className="w-3 h-3 rounded-full bg-accent shadow-[0_0_15px_rgba(249,115,22,1)]" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <Heart size={32} className="text-accent fill-accent animate-bounce" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* High-Energy Interaction Strip */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 2 }}
          viewport={{ once: true }}
          className="mt-40 flex flex-wrap justify-center gap-16 md:gap-32"
        >
          {[FaTv, FaCoffee, FaShieldAlt, FaParking, GiWashingMachine, MdOutlineHotTub].map((Icon, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.5, color: "var(--color-accent)", rotate: 20 }}
              className="text-foreground/30 cursor-pointer transition-all duration-300 flex justify-center p-6 bg-white/20 rounded-full border border-transparent hover:border-white hover:shadow-2xl"
            >
              <Icon size={56} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
