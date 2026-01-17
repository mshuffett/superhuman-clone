"use client";

import { cn } from "@/lib/utils";

interface SplitInboxTabsProps {
  activeTab: "important" | "other" | "all";
  onTabChange: (tab: "important" | "other" | "all") => void;
  importantCount: number;
  otherCount: number;
}

export function SplitInboxTabs({
  activeTab,
  onTabChange,
  importantCount,
  otherCount,
}: SplitInboxTabsProps) {
  const tabs = [
    { id: "important" as const, label: "Important", count: importantCount },
    { id: "other" as const, label: "Other", count: otherCount },
    { id: "all" as const, label: "All", count: importantCount + otherCount },
  ];

  return (
    <div className="flex items-center gap-1 px-4 py-2 border-b border-border/50 bg-black/20">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "px-3 py-1.5 rounded-md text-sm transition-colors relative",
            activeTab === tab.id
              ? "bg-white/10 text-white font-medium"
              : "text-white/50 hover:text-white hover:bg-white/5"
          )}
        >
          {tab.label}
          {tab.count > 0 && (
            <span
              className={cn(
                "ml-1.5 text-xs",
                activeTab === tab.id ? "text-white/70" : "text-white/40"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
