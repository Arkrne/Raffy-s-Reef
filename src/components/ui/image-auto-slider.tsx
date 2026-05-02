'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export const ImageAutoSlider = () => {
  const images = [
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540541338287-41700207def5?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506929199175-6ce80ff1c500?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=1920&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=2070&auto=format&fit=crop"
  ];

  const duplicatedImages = [...images, ...images];

  return (
    <div className="w-full bg-transparent relative overflow-hidden py-20">
      <style>{`
        @keyframes scroll-left-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .infinite-scroll-fast {
          animation: scroll-left-fast 35s linear infinite;
        }
        .scroll-container-vibrant {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
      
      <div className="scroll-container-vibrant w-full overflow-hidden">
        <div className="infinite-scroll-fast flex gap-12 w-max px-20">
          {duplicatedImages.map((image, index) => (
            <motion.div
              key={index}
              whileHover={{ 
                scale: 1.15, 
                rotate: index % 2 === 0 ? 5 : -5,
                y: -60,
                zIndex: 100,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              className="relative flex-shrink-0 w-[400px] h-[550px] md:w-[600px] md:h-[800px] rounded-[5rem] overflow-hidden border-[16px] border-white shadow-[0_60px_120px_-20px_rgba(0,0,0,0.2)] cursor-pointer bg-secondary"
            >
              <Image
                src={image}
                alt={`Vibrant Sanctuary view ${(index % images.length) + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 400px, 600px"
                priority={index < 3}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
