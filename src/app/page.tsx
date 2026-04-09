"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield,
  Brain,
  Search,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Cpu,
  Lock,
  Zap,
  BookOpen,
  Activity,
  ChevronRight,
} from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/50 via-white to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-brand-100 opacity-20 blur-3xl" />
          <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-medical-teal opacity-10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm text-brand-700">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Medication Safety</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Smarter Medication
              <br />
              <span className="gradient-text">Safety Decisions</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              PrescriptionIQ combines BERT-based NLP classification, vector-powered
              retrieval from FDA and PubMed sources, and LLM generation to deliver
              grounded, safety-checked medication guidance.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/chat">
                <Button size="lg" className="gap-2 text-base shadow-lg shadow-brand-500/20">
                  Launch Assistant
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="gap-2 text-base">
                <BookOpen className="h-4 w-4" />
                View Documentation
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
              {[
                { icon: CheckCircle2, label: "FDA Data Sources" },
                { icon: Lock, label: "Privacy First" },
                { icon: Activity, label: "Real-time Analysis" },
                { icon: Shield, label: "Safety Prioritized" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-brand-500" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="border-t border-gray-100 bg-gray-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl font-bold text-gray-900">
                How It Works
              </h2>
              <p className="mt-3 text-gray-500">
                A multi-stage RAG pipeline ensuring accurate, safe responses
              </p>
            </motion.div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Brain,
                  title: "BERT Classification",
                  description:
                    "Intent and risk classification using fine-tuned BERT models to understand query type and assess potential danger level.",
                  color: "from-blue-500 to-blue-600",
                  step: "01",
                },
                {
                  icon: Search,
                  title: "Qdrant Retrieval",
                  description:
                    "Semantic vector search across OpenFDA adverse events, drug labels, and PubMed abstracts for relevant medical context.",
                  color: "from-brand-500 to-brand-600",
                  step: "02",
                },
                {
                  icon: AlertTriangle,
                  title: "Safety Engine",
                  description:
                    "Rule-based safety checks detect red-flag phrases, overdose patterns, dangerous interactions, and emergency keywords.",
                  color: "from-amber-500 to-orange-500",
                  step: "03",
                },
                {
                  icon: Sparkles,
                  title: "LLM Generation",
                  description:
                    "Grounded response generation using retrieved context with citations, safety disclaimers, and escalation guidance.",
                  color: "from-medical-teal to-emerald-500",
                  step: "04",
                },
              ].map(({ icon: Icon, title, description, color, step }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group relative rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-all hover:shadow-lg hover:border-brand-200"
                >
                  <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-400">
                    {step}
                  </div>
                  <div className={`inline-flex rounded-xl bg-gradient-to-br ${color} p-2.5`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-gray-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {description}
                  </p>
                  {i < 3 && (
                    <ChevronRight className="absolute -right-3 top-1/2 hidden h-5 w-5 text-gray-300 lg:block" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center">
              <h2 className="text-3xl font-bold text-gray-900">
                Built for Safety
              </h2>
              <p className="mt-3 text-gray-500">
                Every feature designed with patient safety as the top priority
              </p>
            </motion.div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Shield,
                  title: "Drug Interaction Checks",
                  description:
                    "Cross-reference medications against FDA adverse event databases to identify potentially dangerous combinations.",
                },
                {
                  icon: AlertTriangle,
                  title: "Risk Classification",
                  description:
                    "BERT-based risk assessment categorizes queries as low, medium, high, or critical with appropriate safety responses.",
                },
                {
                  icon: Database,
                  title: "Grounded Responses",
                  description:
                    "Every answer is grounded in retrieved evidence from OpenFDA and PubMed, with inline citations for verification.",
                },
                {
                  icon: Zap,
                  title: "Real-time Safety Alerts",
                  description:
                    "Immediate safety alerts for overdose concerns, emergency symptoms, and dangerous self-medication patterns.",
                },
                {
                  icon: Cpu,
                  title: "Multi-model Pipeline",
                  description:
                    "Combines BERT classifiers, vector search, rule engines, and LLMs in a modular, auditable processing pipeline.",
                },
                {
                  icon: Lock,
                  title: "Clear Disclaimers",
                  description:
                    "Never presents as a doctor. Includes safety disclaimers and recommends professional consultation for serious concerns.",
                },
              ].map(({ icon: Icon, title, description }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:shadow-lg hover:border-brand-100"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                    <Icon className="h-5 w-5 text-brand-600" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-gray-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-brand-50/30 to-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900">
              Try PrescriptionIQ Now
            </h2>
            <p className="mt-4 text-gray-500">
              Experience AI-powered medication safety analysis. Ask about drug
              interactions, side effects, and dosage guidance.
            </p>
            <Link href="/chat" className="mt-8 inline-block">
              <Button size="lg" className="gap-2 text-base shadow-lg shadow-brand-500/20">
                Start a Conversation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
