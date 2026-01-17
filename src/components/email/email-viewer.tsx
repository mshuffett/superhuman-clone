"use client";

import { useMemo } from "react";
import {
  Reply,
  Forward,
  Archive,
  Trash2,
  Star,
  MoreHorizontal,
  Paperclip,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate, getInitials } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";
import { AttachmentList } from "./attachment-list";
import { ReadReceipt } from "./read-receipt";
import type { Email, Thread } from "@/types/email";

interface EmailMessageProps {
  email: Email;
  isLatest: boolean;
}

function EmailMessage({ email, isLatest }: EmailMessageProps) {
  const { setReplyingTo, setForwardingEmail } = useEmailStore();

  return (
    <div
      className={cn(
        "border-b border-border/30 last:border-b-0",
        isLatest ? "pb-6" : "pb-4"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-medium">
            {getInitials(email.from.name)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-medium text-white">{email.from.name}</span>
              <span className="text-sm text-white/40">&lt;{email.from.email}&gt;</span>
            </div>
            <div className="text-sm text-white/50 mt-0.5">
              to {email.to.map((t) => t.name).join(", ")}
              {email.cc && email.cc.length > 0 && (
                <span>, cc: {email.cc.map((c) => c.name).join(", ")}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-white/40">
            {email.date.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
          {email.attachments.length > 0 && (
            <Paperclip className="w-4 h-4 text-white/40" />
          )}
        </div>
      </div>

      {/* Body */}
      <div
        className="prose prose-invert prose-sm max-w-none text-white/80 leading-relaxed"
        style={{ whiteSpace: "pre-wrap" }}
      >
        {email.body}
      </div>

      {/* Attachments */}
      {email.attachments.length > 0 && (
        <div className="mt-4">
          <AttachmentList attachments={email.attachments} layout="inline" />
        </div>
      )}

      {/* Read receipt for sent emails */}
      {email.isSent && email.tracking && (
        <div className="mt-4">
          <ReadReceipt
            status={email.tracking.opens > 0 ? "opened" : email.tracking.delivered ? "delivered" : "sent"}
            openedAt={email.tracking.firstOpenedAt}
            openCount={email.tracking.opens}
          />
        </div>
      )}

      {/* Actions for latest email */}
      {isLatest && (
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-border/30">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={() => setReplyingTo(email)}
          >
            <Reply className="w-4 h-4" />
            Reply
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={() => setForwardingEmail(email)}
          >
            <Forward className="w-4 h-4" />
            Forward
          </Button>
        </div>
      )}
    </div>
  );
}

export function EmailViewer() {
  const {
    threads,
    selectedThreadId,
    toggleStar,
    archiveThread,
    trashThread,
    setReplyingTo,
  } = useEmailStore();

  const thread = useMemo(
    () => threads.find((t) => t.id === selectedThreadId),
    [threads, selectedThreadId]
  );

  if (!thread) {
    return (
      <div className="flex-1 flex items-center justify-center text-white/40">
        <div className="text-center">
          <p className="text-lg mb-2">Select an email to read</p>
          <p className="text-sm">Use j/k to navigate, Enter to open</p>
        </div>
      </div>
    );
  }

  const latestEmail = thread.emails[thread.emails.length - 1];

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 border-b border-border px-6 py-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-semibold text-white truncate">
              {thread.subject}
            </h1>
            <p className="text-sm text-white/50 mt-1">
              {thread.emails.length} message{thread.emails.length !== 1 && "s"} in thread
            </p>
          </div>

          <div className="flex items-center gap-1 ml-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => toggleStar(thread.id)}
                  className={cn(
                    thread.starred && "text-yellow-500 hover:text-yellow-400"
                  )}
                >
                  <Star
                    className={cn("w-4 h-4", thread.starred && "fill-current")}
                  />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Star (s)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const undo = archiveThread(thread.id);
                    toast.undo("Conversation archived", undo);
                  }}
                >
                  <Archive className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Archive (e)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    const undo = trashThread(thread.id);
                    toast.undo("Conversation deleted", undo);
                  }}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Delete (#)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Clock className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Snooze (h)</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>More</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div className="px-6 py-4 space-y-6">
          {thread.emails.map((email, index) => (
            <EmailMessage
              key={email.id}
              email={email}
              isLatest={index === thread.emails.length - 1}
            />
          ))}
        </div>
      </ScrollArea>

      {/* Quick Reply Bar */}
      <div className="flex-shrink-0 border-t border-border px-6 py-3">
        <button
          onClick={() => setReplyingTo(latestEmail)}
          className="w-full text-left px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white/50 text-sm"
        >
          Reply to {latestEmail.from.name}...
        </button>
      </div>
    </div>
  );
}
