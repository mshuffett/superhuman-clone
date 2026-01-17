"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, getInitials } from "@/lib/utils";
import type { Email } from "@/types/email";

interface CollapsibleEmailProps {
  email: Email;
  isLatest: boolean;
  defaultExpanded?: boolean;
}

export function CollapsibleEmail({
  email,
  isLatest,
  defaultExpanded = false,
}: CollapsibleEmailProps) {
  const [isExpanded, setIsExpanded] = useState(isLatest || defaultExpanded);

  return (
    <div className="border-b border-border/30 last:border-b-0">
      {/* Collapsed header - clickable */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "w-full flex items-start gap-3 px-4 py-3 text-left transition-colors",
          !isExpanded && "hover:bg-white/5"
        )}
      >
        <div className="flex-shrink-0 mt-0.5">
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-white/40" />
          ) : (
            <ChevronRight className="w-4 h-4 text-white/40" />
          )}
        </div>

        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-medium flex-shrink-0">
          {getInitials(email.from.name)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-white text-sm">{email.from.name}</span>
            <span className="text-xs text-white/40">{formatDate(email.date)}</span>
          </div>
          {!isExpanded && (
            <p className="text-xs text-white/50 truncate mt-0.5">{email.snippet}</p>
          )}
        </div>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div className="px-4 pb-4 pl-16 animate-fade-in">
          <div className="text-xs text-white/40 mb-3">
            to {email.to.map((t) => t.name).join(", ")}
          </div>
          <div
            className="text-sm text-white/80 leading-relaxed"
            style={{ whiteSpace: "pre-wrap" }}
          >
            {email.body}
          </div>
        </div>
      )}
    </div>
  );
}
