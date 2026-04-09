"use client";

import { motion } from "framer-motion";
import { Plus, MessageSquare, Clock, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { ChatSession } from "@/lib/types";
import { DEMO_CHAT_SESSIONS } from "@/lib/mock-data";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatSidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (id: string) => void;
  isOpen: boolean;
}

export function ChatSidebar({
  sessions,
  activeSessionId,
  onNewChat,
  onSelectSession,
  isOpen,
}: ChatSidebarProps) {
  const allSessions = [...sessions, ...DEMO_CHAT_SESSIONS];

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 280 : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col overflow-hidden border-r border-gray-100 bg-gray-50/50"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 p-4">
        <Logo size="sm" showText={false} />
        <Button onClick={onNewChat} size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          New Chat
        </Button>
      </div>

      {/* Chat History */}
      <ScrollArea className="flex-1">
        <div className="p-2">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            Chat History
          </p>
          <div className="space-y-0.5">
            {allSessions.map((session) => (
              <button
                key={session.id}
                onClick={() => onSelectSession(session.id)}
                className={`group flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                  activeSessionId === session.id
                    ? "bg-brand-50 text-brand-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{session.title}</p>
                  <div className="mt-0.5 flex items-center gap-1">
                    <Clock className="h-3 w-3 opacity-40" />
                    <span className="text-[10px] opacity-50">
                      {formatDate(session.updated_at)}
                    </span>
                  </div>
                </div>
                <Trash2 className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-40 hover:!opacity-100" />
              </button>
            ))}
          </div>
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="border-t border-gray-100 p-3">
        <div className="rounded-lg bg-brand-50 p-3">
          <p className="text-xs font-semibold text-brand-700">Demo Mode</p>
          <p className="mt-0.5 text-[10px] text-brand-600">
            Using mock data. Connect API keys for live responses.
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
