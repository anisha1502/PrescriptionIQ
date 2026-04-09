"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PanelLeftClose,
  PanelLeft,
  Shield,
  MoreVertical,
  Settings,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ChatInput } from "@/components/chat/chat-input";
import { MessageBubble } from "@/components/chat/message-bubble";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { WelcomeSection } from "@/components/chat/welcome-section";
import { PipelinePanel } from "@/components/chat/pipeline-panel";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useChat } from "@/hooks/use-chat";
import { useToast } from "@/components/ui/toast";
import Link from "next/link";

export default function ChatPage() {
  const {
    messages,
    isLoading,
    sessions,
    activeSessionId,
    sendMessage,
    createNewSession,
    setActiveSessionId,
  } = useChat();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [pipelineOpen, setPipelineOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addToast } = useToast();

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (message: string) => {
    try {
      await sendMessage(message);
    } catch {
      addToast({
        title: "Error",
        description: "Failed to process your query. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Get latest assistant message for pipeline panel
  const lastAssistantMessage = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* Top Navbar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="h-8 w-8"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeft className="h-4 w-4" />
            )}
          </Button>
          <Link href="/">
            <Logo size="sm" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 sm:flex">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-700">
              Demo Mode
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPipelineOpen(!pipelineOpen)}
            className="h-8 w-8"
            title="Toggle Pipeline Panel"
          >
            <Info className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <ChatSidebar
          sessions={sessions}
          activeSessionId={activeSessionId}
          onNewChat={createNewSession}
          onSelectSession={setActiveSessionId}
          isOpen={sidebarOpen}
        />

        {/* Chat Area */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {messages.length === 0 ? (
            <WelcomeSection onPromptClick={handleSend} />
          ) : (
            <ScrollArea className="flex-1">
              <div className="mx-auto max-w-3xl space-y-6 py-6">
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                <AnimatePresence>
                  {isLoading && <TypingIndicator />}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          )}

          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </main>

        {/* Pipeline Panel */}
        <AnimatePresence>
          {pipelineOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden overflow-hidden border-l border-gray-100 bg-gray-50/50 lg:block"
            >
              <div className="h-full overflow-y-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Dashboard
                  </h2>
                  <Shield className="h-4 w-4 text-gray-300" />
                </div>
                <PipelinePanel
                  pipelineStatus={lastAssistantMessage?.pipeline_status}
                  intentLabel={lastAssistantMessage?.intent_label}
                  riskLabel={lastAssistantMessage?.risk_label}
                  sourceCount={lastAssistantMessage?.retrieved_source_count}
                  isActive={messages.length > 0}
                />

                {!lastAssistantMessage && (
                  <div className="mt-8 rounded-xl border border-dashed border-gray-200 p-4 text-center">
                    <Shield className="mx-auto h-8 w-8 text-gray-200" />
                    <p className="mt-2 text-xs text-gray-400">
                      Send a message to see pipeline analysis
                    </p>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}