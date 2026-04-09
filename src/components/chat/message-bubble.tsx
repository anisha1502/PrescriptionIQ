"use client";

import { motion } from "framer-motion";
import {
  Shield,
  User,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { ChatMessage } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { SafetyAlert } from "./safety-alert";
import { formatTimestamp, getRiskBadgeColor, getIntentDisplay } from "@/lib/utils";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}
    >
      {/* Safety Alert (before assistant message if high risk) */}
      {!isUser &&
        message.safety_flags &&
        message.safety_flags.some((f) => f.type === "danger") && (
          <SafetyAlert flags={message.safety_flags} />
        )}

      <div
        className={`flex items-start gap-3 px-4 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
            isUser
              ? "bg-gray-200"
              : "bg-gradient-to-br from-brand-500 to-medical-teal"
          }`}
        >
          {isUser ? (
            <User className="h-4 w-4 text-gray-600" />
          ) : (
            <Shield className="h-4 w-4 text-white" />
          )}
        </div>

        {/* Message Content */}
        <div className={`max-w-[75%] space-y-2 ${isUser ? "items-end" : "items-start"}`}>
          <div
            className={`rounded-2xl px-4 py-3 ${
              isUser
                ? "rounded-tr-md bg-brand-600 text-white"
                : "rounded-tl-md bg-gray-100 text-gray-800"
            }`}
          >
            <div
              className="chat-content text-sm leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: message.content
                  .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                  .replace(/\n/g, "<br />")
                  .replace(
                    /^- (.*?)$/gm,
                    '<div class="flex items-start gap-1.5 ml-1"><span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-40"></span><span>$1</span></div>'
                  )
                  .replace(
                    /^(\d+)\. (.*?)$/gm,
                    '<div class="flex items-start gap-1.5 ml-1"><span class="font-semibold opacity-60">$1.</span><span>$2</span></div>'
                  ),
              }}
            />
          </div>

          {/* Badges */}
          {!isUser && message.badges && message.badges.length > 0 && (
            <div className="flex flex-wrap gap-1.5 px-1">
              {message.badges.map((badge, i) => (
                <Badge
                  key={i}
                  variant={
                    badge === "High Risk Query"
                      ? "destructive"
                      : badge === "Safety Checked"
                      ? "success"
                      : "default"
                  }
                  className="text-[10px]"
                >
                  {badge === "Safety Checked" && (
                    <CheckCircle2 className="mr-1 h-3 w-3" />
                  )}
                  {badge === "High Risk Query" && (
                    <AlertTriangle className="mr-1 h-3 w-3" />
                  )}
                  {badge}
                </Badge>
              ))}
              {message.intent_label && (
                <Badge variant="outline" className="text-[10px]">
                  {getIntentDisplay(message.intent_label)}
                </Badge>
              )}
              {message.risk_label && (
                <Badge
                  className={`text-[10px] border ${getRiskBadgeColor(
                    message.risk_label
                  )}`}
                >
                  Risk: {message.risk_label.toUpperCase()}
                </Badge>
              )}
            </div>
          )}

          {/* Citations */}
          {!isUser && message.citations && message.citations.length > 0 && (
            <div className="space-y-1 px-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                Sources
              </p>
              <div className="flex flex-col gap-1">
                {message.citations.map((citation, i) => (
                  <a
                    key={i}
                    href={citation.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-2 rounded-lg border border-gray-100 bg-white p-2 transition-all hover:border-brand-200 hover:shadow-sm"
                  >
                    <div className="mt-0.5 rounded bg-brand-50 p-1">
                      <ExternalLink className="h-3 w-3 text-brand-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate text-xs font-medium text-gray-700 group-hover:text-brand-700">
                        {citation.title}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {citation.source}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Timestamp */}
          <div className={`flex items-center gap-1 px-1 ${isUser ? "justify-end" : ""}`}>
            <Clock className="h-3 w-3 text-gray-300" />
            <span className="text-[10px] text-gray-400">
              {formatTimestamp(message.timestamp)}
            </span>
          </div>
        </div>
      </div>

      {/* Non-danger safety flags shown after message */}
      {!isUser &&
        message.safety_flags &&
        !message.safety_flags.some((f) => f.type === "danger") &&
        message.safety_flags.length > 0 && (
          <SafetyAlert flags={message.safety_flags} />
        )}
    </motion.div>
  );
}
