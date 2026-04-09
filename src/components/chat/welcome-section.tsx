"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, Search, Brain, AlertTriangle } from "lucide-react";
import { SAMPLE_PROMPTS } from "@/lib/mock-data";

interface WelcomeSectionProps {
  onPromptClick: (prompt: string) => void;
}

export function WelcomeSection({ onPromptClick }: WelcomeSectionProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl text-center"
      >
        {/* Logo & Title */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-400 to-medical-teal blur-xl opacity-30" />
            <div className="relative rounded-2xl bg-gradient-to-br from-brand-500 to-medical-teal p-4">
              <Shield className="h-10 w-10 text-white" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to Prescription<span className="text-brand-600">IQ</span>
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          AI-powered medication safety assistant. Ask about drug interactions,
          side effects, dosage guidance, and more.
        </p>

        {/* Feature Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            { icon: Brain, label: "BERT Classification" },
            { icon: Search, label: "Qdrant Retrieval" },
            { icon: Sparkles, label: "LLM Generation" },
            { icon: AlertTriangle, label: "Safety Checks" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600 shadow-sm"
            >
              <Icon className="h-3.5 w-3.5 text-brand-500" />
              {label}
            </div>
          ))}
        </div>

        {/* Sample Prompts */}
        <div className="mt-8 grid gap-2 sm:grid-cols-2">
          {SAMPLE_PROMPTS.map((prompt, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.3 }}
              onClick={() => onPromptClick(prompt.text)}
              className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-brand-200 hover:shadow-md"
            >
              <span className="text-xl">{prompt.icon}</span>
              <div>
                <p className="text-xs font-medium text-brand-600">
                  {prompt.category}
                </p>
                <p className="mt-0.5 text-sm text-gray-700 group-hover:text-gray-900">
                  {prompt.text}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-[11px] leading-relaxed text-gray-400">
          This tool provides informational support only and is not a substitute
          for professional medical advice, diagnosis, or treatment. Always
          consult a licensed healthcare provider.
        </p>
      </motion.div>
    </div>
  );
}
