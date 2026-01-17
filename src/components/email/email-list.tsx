"use client";

import { useEffect, useRef } from "react";
import { Star, Paperclip, Sparkles, Archive, Trash2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, getInitials } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "@/components/ui/toast";
import type { Thread } from "@/types/email";

interface EmailListItemProps {
  thread: Thread;
  isSelected: boolean;
  onSelect: () => void;
}

function EmailListItem({ thread, isSelected, onSelect }: EmailListItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { toggleStar, archiveThread, trashThread } = useEmailStore();
  const latestEmail = thread.emails[thread.emails.length - 1];
  const sender = latestEmail.from;
  const hasAttachments = thread.emails.some((e) => e.attachments.length > 0);

  const handleArchive = (e: React.MouseEvent) => {
    e.stopPropagation();
    const undo = archiveThread(thread.id);
    toast.undo("Archived", undo);
  };

  const handleTrash = (e: React.MouseEvent) => {
    e.stopPropagation();
    const undo = trashThread(thread.id);
    toast.undo("Deleted", undo);
  };

  const handleStar = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleStar(thread.id);
  };

  useEffect(() => {
    if (isSelected && ref.current) {
      ref.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [isSelected]);

  return (
    <div
      ref={ref}
      onClick={onSelect}
      className={cn(
        "group flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors border-b border-border/50",
        isSelected
          ? "bg-white/[0.08] border-l-2 border-l-white"
          : "hover:bg-white/[0.03] border-l-2 border-l-transparent",
        thread.unreadCount > 0 && "bg-white/[0.02]"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium",
          isSelected ? "bg-white text-black" : "bg-white/10 text-white/80"
        )}
      >
        {getInitials(sender.name)}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "text-sm truncate",
              thread.unreadCount > 0 ? "font-semibold text-white" : "text-white/80"
            )}
          >
            {sender.name}
            {thread.participants.length > 2 && (
              <span className="text-white/50 ml-1">+{thread.participants.length - 2}</span>
            )}
          </span>
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Quick actions - show on hover */}
            <div className="hidden group-hover:flex items-center gap-0.5 mr-1">
              <button
                onClick={handleArchive}
                className="p-1 rounded hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                title="Archive (e)"
              >
                <Archive className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleTrash}
                className="p-1 rounded hover:bg-white/10 text-white/40 hover:text-white transition-colors"
                title="Delete (#)"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleStar}
                className={cn(
                  "p-1 rounded hover:bg-white/10 transition-colors",
                  thread.starred ? "text-yellow-500" : "text-white/40 hover:text-white"
                )}
                title="Star (s)"
              >
                <Star className={cn("w-3.5 h-3.5", thread.starred && "fill-current")} />
              </button>
            </div>
            {hasAttachments && <Paperclip className="w-3.5 h-3.5 text-white/40 group-hover:hidden" />}
            <span className="text-xs text-white/50 group-hover:hidden">
              {formatDate(thread.lastMessageDate)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={cn(
              "text-sm truncate",
              thread.unreadCount > 0 ? "font-medium text-white/90" : "text-white/70"
            )}
          >
            {thread.subject}
          </span>
          {thread.starred && (
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 flex-shrink-0" />
          )}
        </div>

        <p className="text-xs text-white/40 truncate mt-0.5">
          {latestEmail.snippet}
        </p>
      </div>

      {/* Unread indicator */}
      {thread.unreadCount > 0 && (
        <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-2" />
      )}
    </div>
  );
}

export function EmailList() {
  const {
    selectedThreadId,
    selectThread,
    getFilteredThreads,
    currentFolder,
    splitInboxTab,
    setSplitInboxTab,
    threads: allThreads,
  } = useEmailStore();
  const threads = getFilteredThreads();

  // Calculate counts for split inbox tabs
  const inboxThreads = allThreads.filter(
    (t) => !t.archived && !t.emails.some((e) => e.trashed)
  );
  const importantCount = inboxThreads.filter(
    (t) => t.starred || t.labels.includes("important") || t.unreadCount > 0
  ).length;
  const otherCount = inboxThreads.length - importantCount;

  return (
    <div className="h-full flex flex-col">
      {/* Split inbox tabs - only show in inbox */}
      {currentFolder === "inbox" && (
        <div className="flex items-center gap-1 px-4 py-2 border-b border-border/50 bg-black/20 flex-shrink-0">
          {[
            { id: "important" as const, label: "Important", count: importantCount },
            { id: "other" as const, label: "Other", count: otherCount },
            { id: "all" as const, label: "All", count: inboxThreads.length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSplitInboxTab(tab.id)}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm transition-colors",
                splitInboxTab === tab.id
                  ? "bg-white/10 text-white font-medium"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "ml-1.5 text-xs",
                  splitInboxTab === tab.id ? "text-white/70" : "text-white/40"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className="divide-y divide-border/30">
          {threads.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center px-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-white/40" />
              </div>
              <p className="text-lg font-medium text-white/60 mb-1">You&apos;re all caught up!</p>
              <p className="text-sm text-white/40">No emails in this folder</p>
            </div>
          ) : (
            threads.map((thread) => (
              <EmailListItem
                key={thread.id}
                thread={thread}
                isSelected={selectedThreadId === thread.id}
                onSelect={() => selectThread(thread.id)}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
