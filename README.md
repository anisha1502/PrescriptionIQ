# PrescriptionIQ – AI Medication Safety Assistant

A production-style full-stack web application that provides AI-powered medication safety guidance through a modern chatbot interface. Built with Next.js 14, TypeScript, and a modular RAG pipeline.

## Features

- **Drug Interaction Checks** – Cross-reference medications against FDA adverse event data
- **Side Effect Information** – Comprehensive side effect profiles from drug labels
- **Dosage Guidance** – Evidence-based dosage information with safety bounds
- **Risk Classification** – BERT-based query risk assessment (low/medium/high/critical)
- **Intent Classification** – Automatic query categorization (dosage, interactions, side effects, etc.)
- **Safety Alerts** – Prominent warnings for overdose concerns and emergency symptoms
- **Grounded Responses** – Every answer includes cited sources from OpenFDA and PubMed
- **Pipeline Dashboard** – Real-time visibility into the processing pipeline stages

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| UI Components | shadcn/ui, Radix UI primitives |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Next.js API Routes |
| Vector Search | Qdrant (planned) |
| LLM | OpenAI GPT / compatible API (planned) |
| NLP Models | HuggingFace BERT (planned) |
| Data Sources | OpenFDA, PubMed (planned) |

## Architecture

```
User Query
    │
    ▼
┌──────────────────┐
│ Intent Classifier │ ← BERT model
│ (classify_intent) │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Risk Classifier   │ ← BERT model
│ (classify_risk)   │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Document Retrieval│ ← Qdrant vector search
│ (retrieve_docs)   │   OpenFDA + PubMed
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Safety Engine     │ ← Rule-based checks
│ (run_safety_rules)│
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│ Response Generator│ ← LLM with grounding
│ (generate_response│
└──────────────────┘
         │
         ▼
    Structured JSON Response
    (answer, citations, risk, flags)
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd prescriptioniq

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page, then navigate to `/chat` to use the assistant.

### Demo Mode

The app runs in demo mode by default with mock data for three sample queries:

1. **"Can I take ibuprofen with warfarin?"** – Demonstrates drug interaction detection (high risk)
2. **"What are the side effects of metformin?"** – Demonstrates side effect information (low risk)
3. **"I accidentally took double my dose"** – Demonstrates overdose concern handling (critical risk)

## Project Structure

```
prescriptioniq/
├── public/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles
│   │   ├── chat/
│   │   │   └── page.tsx        # Chat interface
│   │   └── api/
│   │       └── chat/
│   │           └── route.ts    # Chat API endpoint
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── input.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   └── toast.tsx
│   │   ├── shared/             # Shared components
│   │   │   ├── logo.tsx
│   │   │   ├── navbar.tsx
│   │   │   └── footer.tsx
│   │   └── chat/               # Chat-specific components
│   │       ├── chat-input.tsx
│   │       ├── chat-sidebar.tsx
│   │       ├── message-bubble.tsx
│   │       ├── pipeline-panel.tsx
│   │       ├── safety-alert.tsx
│   │       ├── typing-indicator.tsx
│   │       └── welcome-section.tsx
│   ├── hooks/
│   │   └── use-chat.ts         # Chat state management
│   └── lib/
│       ├── types.ts            # TypeScript type definitions
│       ├── utils.ts            # Utility functions
│       ├── mock-data.ts        # Demo mock responses
│       └── pipeline.ts         # Classification pipeline
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## API Reference

### POST /api/chat

Send a medication-related query and receive a structured response.

**Request:**
```json
{
  "message": "Can I take ibuprofen with warfarin?"
}
```

**Response:**
```json
{
  "answer": "...",
  "citations": [...],
  "intent_label": "drug_interaction",
  "risk_label": "high",
  "safety_flags": [...],
  "retrieved_sources": [...],
  "pipeline_status": {
    "intent_classification": "complete",
    "risk_assessment": "complete",
    "document_retrieval": "complete",
    "safety_check": "complete",
    "response_generation": "complete"
  },
  "badges": ["Grounded Answer", "Safety Checked", "High Risk Query"]
}
```

## Connecting Live Services

To move beyond demo mode, configure the following in `.env.local`:

1. **OpenAI API** – Set `OPENAI_API_KEY` for LLM-powered response generation
2. **Qdrant** – Set `QDRANT_URL` and `QDRANT_API_KEY` for vector search
3. **HuggingFace** – Set `HUGGINGFACE_API_KEY` for BERT model inference
4. **OpenFDA** – Set `OPENFDA_API_KEY` for drug data access

## Disclaimer

PrescriptionIQ is an AI-powered informational tool and is **not a substitute for professional medical advice, diagnosis, or treatment**. Always seek the advice of your physician, pharmacist, or other qualified health provider with any questions regarding medications or medical conditions.

## License

MIT
