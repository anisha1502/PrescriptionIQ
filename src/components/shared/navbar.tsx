"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Logo size="sm" />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Home
          </Link>
          <Link href="/chat" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Chat
          </Link>
          <span className="text-sm font-medium text-gray-400 cursor-default">Docs</span>
          <span className="text-sm font-medium text-gray-400 cursor-default">API</span>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm">Sign In</Button>
          <Link href="/chat">
            <Button size="sm">Launch App</Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-gray-100 bg-white md:hidden"
          >
            <div className="flex flex-col gap-2 p-4">
              <Link href="/" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">
                Home
              </Link>
              <Link href="/chat" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50">
                Chat
              </Link>
              <div className="mt-2 flex flex-col gap-2">
                <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                <Link href="/chat">
                  <Button size="sm" className="w-full">Launch App</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
