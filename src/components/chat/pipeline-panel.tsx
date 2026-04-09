"use client";

import { motion } from "framer-motion";
import {
  Brain,
  ShieldCheck,
  Search,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Loader2,
  Circle,
  FileText,
} from "lucide-react";
import { PipelineStatus, IntentLabel, RiskLevel } from "@/lib/types";
import { getIntentDisplay, getRiskColor } from "@/lib/utils";

interface PipelinePanelProps {
  pipelineStatus?: PipelineStatus;
  intentLabel?: IntentLabel;
  riskLabel?: RiskLevel;
  sourceCount?: number;
  isActive: boolean;
}

const pipelineSteps = [
  { key: "intent_classification", label: "Intent Classification", icon: Brain, desc: "BERT Model" },
  { key: "risk_assessment", label: "Risk Assessment", icon: ShieldCheck, desc: "BERT Model" },
  { key: "document_retrieval", label: "Document Retrieval", icon: Search, desc: "Qdrant Vector DB" },
  { key: "safety_check", label: "Safety Check", icon: AlertTriangle, desc: "Rule Engine" },
  { key: "response_generation", label: "Response Generation", icon: Sparkles, desc: "LLM (GPT)" },
] as const;

function StatusIcon({ status }: { status: string }) {
  if (status === "complete") return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />;
  if (status === "running") return <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-500" />;
  return <Circle className="h-3.5 w-3.5 text-gray-300" />;
}

export function PipelinePanel({
  pipelineStatus,
  intentLabel,
  riskLabel,
  sourceCount,
  isActive,
}: PipelinePanelProps) {
  return (
    <div className="space-y-4">
      {/* Pipeline Steps */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
          <Sparkles className="h-3.5 w-3.5" />
          Pipeline Status
        </h3>
        <div className="space-y-1.5">
          {pipelineSteps.map((step) => {
            const status = pipelineStatus?.[step.key as keyof PipelineStatus] || "pending";
            return (
              <motion.div
                key={step.key}
                initial={false}
                animate={{
                  backgroundColor: status === "complete" ? "rgb(240 253 244)" : status === "running" ? "rgb(240 249 255)" : "transparent",
                }}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors"
              >
                <StatusIcon status={isActive ? status : "pending"} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-700 truncate">{step.label}</p>
                  <p className="text-[10px] text-gray-400">{step.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Analysis Results */}
      {(intentLabel || riskLabel) && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <FileText className="h-3.5 w-3.5" />
            Analysis
          </h3>
          <div className="space-y-2">
            {intentLabel && (
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Detected Intent
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-700">
                  {getIntentDisplay(intentLabel)}
                </p>
              </div>
            )}
            {riskLabel && (
              <div className={`rounded-lg border p-2.5 ${getRiskColor(riskLabel)}`}>
                <p className="text-[10px] font-medium uppercase tracking-wider opacity-70">
                  Risk Level
                </p>
                <p className="mt-0.5 text-sm font-bold uppercase">
                  {riskLabel}
                </p>
              </div>
            )}
            {sourceCount !== undefined && (
              <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
                <p className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                  Retrieved Sources
                </p>
                <p className="mt-0.5 text-sm font-semibold text-gray-700">
                  {sourceCount} documents
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
