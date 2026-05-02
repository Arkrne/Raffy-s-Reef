"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-80 bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden"
          >
            <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
              <div>
                <h4 className="font-bold">Lian Concierge</h4>
                <p className="text-xs text-blue-100">Typically replies in minutes</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="h-64 p-6 bg-gray-50 flex flex-col justify-end gap-4 overflow-y-auto">
              <div className="bg-white p-3 rounded-2xl rounded-bl-none text-sm text-gray-700 shadow-sm border border-gray-100 self-start max-w-[80%]">
                Hello! 🌊 How can I help you plan your stay at Lian Beach House today?
              </div>
            </div>
            <div className="p-4 border-t bg-white flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-grow text-sm focus:outline-none px-2"
              />
              <Button size="icon" className="h-8 w-8 bg-blue-600 rounded-full">
                <Send size={14} />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-colors"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
}
