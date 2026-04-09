"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Phone, ShieldAlert, Info } from "lucide-react";
import { SafetyFlag } from "@/lib/types";

interface SafetyAlertProps {
  flags: SafetyFlag[];
}

export function SafetyAlert({ flags }: SafetyAlertProps) {
  if (flags.length === 0) return null;

  const hasDanger = flags.some((f) => f.type === "danger");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="px-4"
    >
      <div
        className={`rounded-xl border-2 p-4 ${
          hasDanger
            ? "border-red-300 bg-gradient-to-r from-red-50 to-orange-50"
            : "border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50"
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 rounded-full p-1.5 ${
              hasDanger ? "bg-red-100" : "bg-amber-100"
            }`}
          >
            {hasDanger ? (
              <ShieldAlert className="h-5 w-5 text-red-600" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            )}
          </div>
          <div className="flex-1 space-y-2">
            <p
              className={`text-sm font-bold ${
                hasDanger ? "text-red-800" : "text-amber-800"
              }`}
            >
              {hasDanger ? "Safety Alert" : "Safety Notice"}
            </p>
            {flags.map((flag, i) => (
              <div key={i} className="flex items-start gap-2">
                {flag.type === "danger" ? (
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" />
                ) : flag.type === "warning" ? (
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                ) : (
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
                )}
                <p
                  className={`text-sm ${
                    flag.type === "danger"
                      ? "text-red-700"
                      : flag.type === "warning"
                      ? "text-amber-700"
                      : "text-blue-700"
                  }`}
                >
                  {flag.message}
                </p>
              </div>
            ))}
            {hasDanger && (
              <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2">
                <Phone className="h-4 w-4 text-red-600" />
                <span className="text-xs font-semibold text-red-700">
                  Emergency: 911 | Poison Control: 1-800-222-1222
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
