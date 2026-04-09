"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-start gap-3 px-4 py-3"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-medical-teal">
        <Shield className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-gray-100 px-4 py-3">
        <div className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
        <div className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
        <div className="typing-dot h-2 w-2 rounded-full bg-gray-400" />
      </div>
      <div className="mt-2 flex items-center gap-1.5">
        <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
        <span className="text-xs text-gray-400">Analyzing query...</span>
      </div>
    </motion.div>
  );
}
