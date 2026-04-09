import { NextRequest, NextResponse } from "next/server";
import { getMockResponse } from "@/lib/mock-data";
import { classifyIntent, classifyRisk, runSafetyRules } from "@/lib/pipeline";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Simulate pipeline processing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Run classification pipeline
    const intentLabel = classifyIntent(message);
    const riskLabel = classifyRisk(message);
    const safetyFlags = runSafetyRules(message, []);

    // Get mock response (in production, this would call LLM + Qdrant)
    const mockResponse = getMockResponse(message);

    // Merge pipeline results with mock response
    const response = {
      ...mockResponse,
      intent_label: intentLabel,
      risk_label: riskLabel,
      safety_flags:
        safetyFlags.length > 0 ? safetyFlags : mockResponse.safety_flags,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
