import { ChatApiResponse, ChatMessage, ChatSession } from "./types";

// Mock responses keyed by pattern matching
const MOCK_RESPONSES: Record<string, ChatApiResponse> = {
  "ibuprofen.*warfarin|warfarin.*ibuprofen": {
    answer:
      "**⚠️ Important Drug Interaction Warning**\n\nCombining ibuprofen with warfarin significantly increases the risk of bleeding complications. Here's what you need to know:\n\n**Mechanism of Interaction:**\nIbuprofen (an NSAID) inhibits platelet aggregation and can irritate the gastrointestinal lining, while warfarin is an anticoagulant that reduces blood clotting. Together, they create a compounded bleeding risk.\n\n**Key Risks:**\n- Increased risk of gastrointestinal bleeding (2-3x higher)\n- Elevated INR levels, potentially leading to hemorrhage\n- Risk of intracranial bleeding in severe cases\n\n**Recommendations:**\n- **Do not** take ibuprofen without consulting your prescribing physician\n- Consider acetaminophen (Tylenol) as a safer alternative for pain relief\n- If you must use an NSAID, your doctor may recommend the lowest effective dose for the shortest duration\n- Monitor for signs of bleeding: unusual bruising, dark stools, blood in urine\n\n**When to seek immediate help:** If you experience severe stomach pain, vomiting blood, or significant unexplained bleeding, seek emergency medical attention immediately.",
    citations: [
      {
        title: "Drug Interactions between ibuprofen and warfarin",
        source: "OpenFDA Adverse Event Reports",
        url: "https://api.fda.gov/drug/event.json",
        snippet:
          "Co-administration of NSAIDs with anticoagulants increases the risk of serious gastrointestinal bleeding compared to use of either drug alone.",
      },
      {
        title: "NSAID-Warfarin Interaction: A Systematic Review",
        source: "PubMed – Journal of Clinical Pharmacology",
        url: "https://pubmed.ncbi.nlm.nih.gov/example1",
        snippet:
          "Meta-analysis of 14 studies confirms a 2.4-fold increase in GI bleeding risk when NSAIDs are combined with warfarin therapy.",
      },
      {
        title: "FDA Drug Safety Communication",
        source: "FDA MedWatch",
        url: "https://www.fda.gov/drugs/drug-safety",
        snippet:
          "Healthcare professionals should be aware of the increased bleeding risk when prescribing NSAIDs to patients on anticoagulant therapy.",
      },
    ],
    intent_label: "drug_interaction",
    risk_label: "high",
    safety_flags: [
      {
        type: "danger",
        message:
          "High-risk drug interaction detected. This combination significantly increases bleeding risk. Consult your healthcare provider before combining these medications.",
      },
      {
        type: "warning",
        message:
          "If you are currently taking both medications, do not stop warfarin without medical supervision.",
      },
    ],
    retrieved_sources: [
      {
        title: "Drug Interactions between ibuprofen and warfarin",
        source: "OpenFDA",
        url: "https://api.fda.gov/drug/event.json",
        snippet: "Adverse event reports for ibuprofen-warfarin co-administration.",
      },
      {
        title: "NSAID-Warfarin Interaction Study",
        source: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/example1",
        snippet: "Systematic review of NSAID-anticoagulant interactions.",
      },
      {
        title: "FDA Drug Safety Communication",
        source: "FDA",
        url: "https://www.fda.gov/drugs/drug-safety",
        snippet: "Official FDA guidance on drug interactions.",
      },
    ],
    pipeline_status: {
      intent_classification: "complete",
      risk_assessment: "complete",
      document_retrieval: "complete",
      safety_check: "complete",
      response_generation: "complete",
    },
    badges: ["Grounded Answer", "Safety Checked", "High Risk Query"],
  },
  "side effects.*metformin|metformin.*side effects": {
    answer:
      "**Metformin Side Effects Overview**\n\nMetformin (brand names: Glucophage, Fortamet) is a first-line medication for type 2 diabetes. While generally well-tolerated, it can cause several side effects:\n\n**Common Side Effects (affect >10% of users):**\n- Nausea and vomiting, especially when starting treatment\n- Diarrhea and stomach discomfort\n- Reduced appetite\n- Metallic taste in the mouth\n\n**Less Common Side Effects (1-10%):**\n- Headache and dizziness\n- Bloating and gas\n- Weakness or fatigue\n\n**Rare but Serious Side Effects (<1%):**\n- **Lactic acidosis** – a rare but potentially life-threatening condition. Symptoms include unusual muscle pain, difficulty breathing, stomach pain, and feeling cold or dizzy\n- Vitamin B12 deficiency with long-term use\n- Hypoglycemia (low blood sugar), especially when combined with other diabetes medications\n\n**Tips to Minimize Side Effects:**\n- Take metformin with meals to reduce GI symptoms\n- Start with a low dose and increase gradually\n- Consider extended-release (ER) formulation if GI issues persist\n- Have B12 levels checked annually with long-term use\n\nMost gastrointestinal side effects improve within the first few weeks of treatment.",
    citations: [
      {
        title: "Metformin Hydrochloride – Drug Label Information",
        source: "OpenFDA Drug Labels",
        url: "https://api.fda.gov/drug/label.json",
        snippet:
          "The most common adverse reactions include diarrhea, nausea/vomiting, flatulence, and abdominal discomfort.",
      },
      {
        title: "Long-term Safety of Metformin: A Review",
        source: "PubMed – Diabetes Care",
        url: "https://pubmed.ncbi.nlm.nih.gov/example2",
        snippet:
          "Metformin has a favorable safety profile. GI adverse effects are the most common reason for discontinuation.",
      },
    ],
    intent_label: "side_effects",
    risk_label: "low",
    safety_flags: [
      {
        type: "info",
        message:
          "This is general information about metformin side effects. Your experience may differ based on dosage, health conditions, and other medications.",
      },
    ],
    retrieved_sources: [
      {
        title: "Metformin Drug Label",
        source: "OpenFDA",
        url: "https://api.fda.gov/drug/label.json",
        snippet: "Official FDA-approved drug label for metformin.",
      },
      {
        title: "Metformin Safety Review",
        source: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/example2",
        snippet: "Comprehensive review of metformin safety data.",
      },
    ],
    pipeline_status: {
      intent_classification: "complete",
      risk_assessment: "complete",
      document_retrieval: "complete",
      safety_check: "complete",
      response_generation: "complete",
    },
    badges: ["Grounded Answer", "Safety Checked"],
  },
  "double.*dose|took.*twice|accidentally.*took|overdose": {
    answer:
      "**🚨 Overdose / Double Dose Concern**\n\nI understand you're concerned about taking a double dose of medication. This is a situation that requires careful attention. Here's general guidance:\n\n**Immediate Steps:**\n1. **Don't panic** – A single double dose of most medications is unlikely to cause severe harm, but it depends on the specific medication\n2. **Do NOT take another dose** to \"make up\" for the next scheduled one\n3. **Note the time** you took the extra dose and which medication it was\n\n**When to Seek Immediate Medical Help:**\n- If the medication has a **narrow therapeutic index** (e.g., warfarin, digoxin, lithium, phenytoin)\n- If you experience unusual symptoms: severe dizziness, difficulty breathing, chest pain, seizures, or loss of consciousness\n- If the medication is **insulin** or another blood-sugar-lowering drug\n- If the person affected is a **child, elderly, or pregnant**\n\n**Contact Resources:**\n- **Poison Control Center:** 1-800-222-1222 (US)\n- **Emergency Services:** 911\n- Your prescribing physician or pharmacist\n\n**Important:** The severity depends entirely on *which* medication and *how much* was taken. Please provide the specific medication name and dosage for more targeted guidance.\n\n⚠️ **This is not a substitute for professional medical advice. If you are experiencing symptoms, please contact your healthcare provider or emergency services immediately.**",
    citations: [
      {
        title: "What to Do If You Take Too Much Medicine",
        source: "FDA Consumer Safety",
        url: "https://www.fda.gov/consumers",
        snippet:
          "If you accidentally take more than the recommended dose, contact your healthcare provider or Poison Control immediately.",
      },
      {
        title: "Drug Overdose: First Aid and Emergency Response",
        source: "PubMed – Emergency Medicine",
        url: "https://pubmed.ncbi.nlm.nih.gov/example3",
        snippet:
          "Early intervention in accidental overdose cases significantly improves patient outcomes.",
      },
    ],
    intent_label: "overdose_concern",
    risk_label: "critical",
    safety_flags: [
      {
        type: "danger",
        message:
          "POTENTIAL OVERDOSE DETECTED. If you are experiencing symptoms such as difficulty breathing, chest pain, severe dizziness, or confusion, call 911 or your local emergency number immediately.",
      },
      {
        type: "danger",
        message:
          "Contact Poison Control at 1-800-222-1222 (US) for immediate guidance specific to your medication.",
      },
      {
        type: "warning",
        message:
          "Do not induce vomiting unless specifically instructed by a medical professional or Poison Control.",
      },
    ],
    retrieved_sources: [
      {
        title: "FDA Consumer Safety – Overdose Guidance",
        source: "FDA",
        url: "https://www.fda.gov/consumers",
        snippet: "Official FDA guidance on accidental overdose.",
      },
      {
        title: "Emergency Overdose Response",
        source: "PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/example3",
        snippet: "Clinical guidelines for overdose management.",
      },
    ],
    pipeline_status: {
      intent_classification: "complete",
      risk_assessment: "complete",
      document_retrieval: "complete",
      safety_check: "complete",
      response_generation: "complete",
    },
    badges: ["Grounded Answer", "Safety Checked", "High Risk Query"],
  },
};

const DEFAULT_RESPONSE: ChatApiResponse = {
  answer:
    "Thank you for your question. Based on the available evidence in our medication database, I can provide the following information:\n\nI was unable to find highly specific information for your exact query in our current knowledge base. However, here are some general recommendations:\n\n- **Consult your pharmacist** for medication-specific questions\n- **Contact your prescribing physician** for dosage adjustments or concerns\n- **Review the medication guide** that comes with your prescription\n\nFor the most accurate and personalized medical advice, please consult with a licensed healthcare professional who has access to your complete medical history.\n\n*This response is based on limited retrieved context. The confidence level for this answer is moderate.*",
  citations: [
    {
      title: "FDA Drug Information Database",
      source: "OpenFDA",
      url: "https://api.fda.gov/drug",
      snippet: "Comprehensive drug information from FDA-approved labels.",
    },
  ],
  intent_label: "general_safety",
  risk_label: "low",
  safety_flags: [
    {
      type: "info",
      message:
        "Limited context was retrieved for this query. The response is based on general medication safety guidelines. For specific advice, consult a healthcare professional.",
    },
  ],
  retrieved_sources: [
    {
      title: "FDA Drug Database",
      source: "OpenFDA",
      url: "https://api.fda.gov/drug",
      snippet: "General drug information resource.",
    },
  ],
  pipeline_status: {
    intent_classification: "complete",
    risk_assessment: "complete",
    document_retrieval: "complete",
    safety_check: "complete",
    response_generation: "complete",
  },
  badges: ["Grounded Answer", "Safety Checked"],
};

export function getMockResponse(query: string): ChatApiResponse {
  const lowerQuery = query.toLowerCase();

  for (const [pattern, response] of Object.entries(MOCK_RESPONSES)) {
    const regex = new RegExp(pattern, "i");
    if (regex.test(lowerQuery)) {
      return response;
    }
  }

  return DEFAULT_RESPONSE;
}

export const SAMPLE_PROMPTS = [
  {
    text: "Can I take ibuprofen with warfarin?",
    icon: "💊",
    category: "Drug Interaction",
  },
  {
    text: "What are the side effects of metformin?",
    icon: "📋",
    category: "Side Effects",
  },
  {
    text: "I accidentally took double my dose, what should I do?",
    icon: "🚨",
    category: "Safety Concern",
  },
  {
    text: "Is it safe to take aspirin daily for heart health?",
    icon: "❤️",
    category: "General Safety",
  },
];

export const DEMO_CHAT_SESSIONS: ChatSession[] = [
  {
    id: "demo-1",
    title: "Ibuprofen & Warfarin Interaction",
    messages: [],
    created_at: new Date(Date.now() - 86400000),
    updated_at: new Date(Date.now() - 86400000),
  },
  {
    id: "demo-2",
    title: "Metformin Side Effects",
    messages: [],
    created_at: new Date(Date.now() - 172800000),
    updated_at: new Date(Date.now() - 172800000),
  },
  {
    id: "demo-3",
    title: "Aspirin Daily Use Safety",
    messages: [],
    created_at: new Date(Date.now() - 259200000),
    updated_at: new Date(Date.now() - 259200000),
  },
];
