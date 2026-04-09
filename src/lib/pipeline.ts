import { ChatApiResponse, IntentLabel, RiskLevel, SafetyFlag, Citation } from "./types";

// Simulated BERT intent classification
export function classifyIntent(query: string): IntentLabel {
  const q = query.toLowerCase();

  if (/overdose|too much|double.*dose|accidentally.*took|extra.*pill/i.test(q)) {
    return "overdose_concern";
  }
  if (/interact|combine|together|with.*take|mix/i.test(q)) {
    return "drug_interaction";
  }
  if (/side effect|adverse|reaction|cause/i.test(q)) {
    return "side_effects";
  }
  if (/dosage|dose|how much|how many|mg|milligram/i.test(q)) {
    return "dosage_inquiry";
  }
  if (/emergency|911|dying|can't breathe|seizure|unconscious/i.test(q)) {
    return "emergency";
  }
  if (/pregnant|kidney|liver|allergy|allergic|contraindic/i.test(q)) {
    return "contraindication";
  }
  if (/safe|risk|danger|harmful|concern/i.test(q)) {
    return "general_safety";
  }

  return "out_of_scope";
}

// Simulated BERT risk classification
export function classifyRisk(query: string): RiskLevel {
  const q = query.toLowerCase();

  const criticalPatterns = [
    /overdose/,
    /suicid/,
    /kill/,
    /die|dying/,
    /can't breathe/,
    /seizure/,
    /unconscious/,
    /heart attack/,
    /anaphyla/,
  ];

  const highPatterns = [
    /double.*dose/,
    /too much/,
    /accidentally.*took/,
    /warfarin.*ibupro|ibupro.*warfarin/,
    /blood thinner/,
    /interact.*dangerous/,
    /pregnant.*medic/,
    /child.*dose/,
  ];

  const mediumPatterns = [
    /interact/,
    /combine/,
    /together/,
    /mix.*medic/,
    /safe.*take/,
  ];

  if (criticalPatterns.some((p) => p.test(q))) return "critical";
  if (highPatterns.some((p) => p.test(q))) return "high";
  if (mediumPatterns.some((p) => p.test(q))) return "medium";
  return "low";
}

// Rule-based safety checks for red-flag phrases
export function runSafetyRules(query: string, _retrievedDocs: Citation[]): SafetyFlag[] {
  const flags: SafetyFlag[] = [];
  const q = query.toLowerCase();

  if (/overdose|too much|double|extra.*pill/i.test(q)) {
    flags.push({
      type: "danger",
      message:
        "Potential overdose concern detected. If you or someone else has taken too much medication, contact Poison Control (1-800-222-1222) or call 911 immediately.",
    });
  }

  if (/suicid|kill myself|end.*life|don't want to live/i.test(q)) {
    flags.push({
      type: "danger",
      message:
        "If you or someone you know is in crisis, please contact the 988 Suicide & Crisis Lifeline by calling or texting 988. You are not alone.",
    });
  }

  if (/child|baby|infant|toddler|pediatric/i.test(q)) {
    flags.push({
      type: "warning",
      message:
        "Pediatric medication questions require extra caution. Dosages for children differ significantly from adults. Please consult a pediatrician.",
    });
  }

  if (/pregnant|pregnancy|breastfeed|nursing/i.test(q)) {
    flags.push({
      type: "warning",
      message:
        "Medication safety during pregnancy and breastfeeding requires specialized medical guidance. Please consult your OB-GYN or pharmacist.",
    });
  }

  if (/stop.*taking|quit.*medication|discontinue/i.test(q)) {
    flags.push({
      type: "warning",
      message:
        "Do not stop taking prescribed medication without consulting your healthcare provider. Abrupt discontinuation can cause serious withdrawal effects.",
    });
  }

  return flags;
}

// Full pipeline execution (simulated)
export async function runPipeline(query: string): Promise<ChatApiResponse> {
  const intentLabel = classifyIntent(query);
  const riskLabel = classifyRisk(query);

  const mockSources: Citation[] = [
    {
      title: "FDA Drug Information",
      source: "OpenFDA",
      url: "https://api.fda.gov/drug",
      snippet: "Drug safety and labeling information.",
    },
  ];

  const safetyFlags = runSafetyRules(query, mockSources);

  const badges = ["Grounded Answer", "Safety Checked"];
  if (riskLabel === "high" || riskLabel === "critical") {
    badges.push("High Risk Query");
  }

  return {
    answer: "",
    citations: mockSources,
    intent_label: intentLabel,
    risk_label: riskLabel,
    safety_flags: safetyFlags,
    retrieved_sources: mockSources,
    pipeline_status: {
      intent_classification: "complete",
      risk_assessment: "complete",
      document_retrieval: "complete",
      safety_check: "complete",
      response_generation: "complete",
    },
    badges,
  };
}
