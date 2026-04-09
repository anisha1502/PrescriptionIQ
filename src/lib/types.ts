export type RiskLevel = "low" | "medium" | "high" | "critical";

export type IntentLabel =
  | "dosage_inquiry"
  | "side_effects"
  | "drug_interaction"
  | "overdose_concern"
  | "general_safety"
  | "contraindication"
  | "emergency"
  | "out_of_scope";

export interface Citation {
  title: string;
  source: string;
  url: string;
  snippet: string;
}

export interface SafetyFlag {
  type: "warning" | "danger" | "info";
  message: string;
}

export interface PipelineStatus {
  intent_classification: "complete" | "running" | "pending";
  risk_assessment: "complete" | "running" | "pending";
  document_retrieval: "complete" | "running" | "pending";
  safety_check: "complete" | "running" | "pending";
  response_generation: "complete" | "running" | "pending";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  citations?: Citation[];
  intent_label?: IntentLabel;
  risk_label?: RiskLevel;
  safety_flags?: SafetyFlag[];
  retrieved_source_count?: number;
  pipeline_status?: PipelineStatus;
  badges?: string[];
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  created_at: Date;
  updated_at: Date;
}

export interface ChatApiResponse {
  answer: string;
  citations: Citation[];
  intent_label: IntentLabel;
  risk_label: RiskLevel;
  safety_flags: SafetyFlag[];
  retrieved_sources: Citation[];
  pipeline_status: PipelineStatus;
  badges: string[];
}
