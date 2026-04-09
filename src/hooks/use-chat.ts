"use client";

import { useState, useCallback, useRef } from "react";
import { ChatMessage, ChatSession, ChatApiResponse } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { getMockResponse } from "@/lib/mock-data";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: generateId(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Try API first, fall back to mock
      let response: ChatApiResponse;

      try {
        abortControllerRef.current = new AbortController();
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: content.trim() }),
          signal: abortControllerRef.current.signal,
        });

        if (!res.ok) throw new Error("API error");
        response = await res.json();
      } catch {
        // Fall back to mock data
        await new Promise((resolve) => setTimeout(resolve, 1500));
        response = getMockResponse(content.trim());
      }

      const assistantMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: response.answer,
        timestamp: new Date(),
        citations: response.citations,
        intent_label: response.intent_label,
        risk_label: response.risk_label,
        safety_flags: response.safety_flags,
        retrieved_source_count: response.retrieved_sources.length,
        pipeline_status: response.pipeline_status,
        badges: response.badges,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content:
          "I apologize, but I encountered an error processing your request. Please try again or consult a healthcare professional for immediate assistance.",
        timestamp: new Date(),
        safety_flags: [
          {
            type: "warning",
            message: "An error occurred. If this is urgent, please contact your healthcare provider directly.",
          },
        ],
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const createNewSession = useCallback(() => {
    const session: ChatSession = {
      id: generateId(),
      title: "New Conversation",
      messages: [],
      created_at: new Date(),
      updated_at: new Date(),
    };
    setSessions((prev) => [session, ...prev]);
    setActiveSessionId(session.id);
    setMessages([]);
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    sessions,
    activeSessionId,
    sendMessage,
    createNewSession,
    clearMessages,
    setActiveSessionId,
  };
}
