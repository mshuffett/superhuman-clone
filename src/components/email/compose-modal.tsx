"use client";

import { useState, useEffect, useRef } from "react";
import { X, Paperclip, Trash2, Minimize2, Maximize2, Send, Clock, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";
import { Button } from "@/components/ui/button";
import { ScheduleSend } from "./schedule-send";
import { toast } from "@/components/ui/toast";

export function ComposeModal() {
  const {
    isComposing,
    setComposing,
    replyingTo,
    forwardingEmail,
    setReplyingTo,
    setForwardingEmail,
    snippets,
  } = useEmailStore();

  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [showCc, setShowCc] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendCountdown, setSendCountdown] = useState(0);
  const sendTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const bodyRef = useRef<HTMLTextAreaElement>(null);

  // Initialize form based on reply/forward
  useEffect(() => {
    if (replyingTo) {
      setTo(replyingTo.from.email);
      setSubject(
        replyingTo.subject.startsWith("Re:")
          ? replyingTo.subject
          : `Re: ${replyingTo.subject}`
      );
      setBody(`\n\n\nOn ${replyingTo.date.toLocaleDateString()}, ${replyingTo.from.name} wrote:\n> ${replyingTo.body.split("\n").join("\n> ")}`);
    } else if (forwardingEmail) {
      setTo("");
      setSubject(
        forwardingEmail.subject.startsWith("Fwd:")
          ? forwardingEmail.subject
          : `Fwd: ${forwardingEmail.subject}`
      );
      setBody(`\n\n\n---------- Forwarded message ---------\nFrom: ${forwardingEmail.from.name} <${forwardingEmail.from.email}>\nDate: ${forwardingEmail.date.toLocaleDateString()}\nSubject: ${forwardingEmail.subject}\nTo: ${forwardingEmail.to.map((t) => t.email).join(", ")}\n\n${forwardingEmail.body}`);
    } else {
      setTo("");
      setCc("");
      setSubject("");
      setBody("");
    }
  }, [replyingTo, forwardingEmail]);

  // Focus body on open
  useEffect(() => {
    if (isComposing && bodyRef.current) {
      bodyRef.current.focus();
      bodyRef.current.setSelectionRange(0, 0);
    }
  }, [isComposing]);

  // Handle snippet expansion
  const handleBodyChange = (value: string) => {
    // Check for snippet shortcuts (e.g., ";meet" expands to meeting template)
    const words = value.split(/\s/);
    const lastWord = words[words.length - 1];

    if (lastWord.startsWith(";")) {
      const shortcut = lastWord.slice(1);
      const snippet = snippets.find((s) => s.shortcut === shortcut);
      if (snippet) {
        const newValue = value.slice(0, -lastWord.length) + snippet.content;
        setBody(newValue);
        return;
      }
    }

    setBody(value);
  };

  const handleClose = () => {
    setComposing(false);
    setReplyingTo(null);
    setForwardingEmail(null);
    setTo("");
    setCc("");
    setSubject("");
    setBody("");
    setShowCc(false);
  };

  const handleSend = () => {
    // Start undo send countdown
    setIsSending(true);
    setSendCountdown(5);

    const countdownInterval = setInterval(() => {
      setSendCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownInterval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    sendTimeoutRef.current = setTimeout(() => {
      // Actually send the email
      console.log("Sending email:", { to, cc, subject, body });
      clearInterval(countdownInterval);
      setIsSending(false);
      toast.success("Email sent");
      handleClose();
    }, 5000);
  };

  const handleUndoSend = () => {
    if (sendTimeoutRef.current) {
      clearTimeout(sendTimeoutRef.current);
      sendTimeoutRef.current = null;
    }
    setIsSending(false);
    setSendCountdown(0);
    toast.success("Send cancelled");
  };

  const handleScheduleSend = (date: Date) => {
    console.log("Scheduling email for:", date, { to, cc, subject, body });
    toast.success(`Email scheduled for ${date.toLocaleDateString()} at ${date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`);
    handleClose();
  };

  if (!isComposing) return null;

  return (
    <div
      className={cn(
        "fixed z-50 bg-[#1a1a1a] border border-border rounded-lg shadow-2xl flex flex-col transition-all duration-200",
        isMinimized
          ? "bottom-0 right-4 w-80 h-12"
          : "bottom-4 right-4 w-[600px] h-[500px]"
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center justify-between px-4 py-2 border-b border-border bg-black/30 rounded-t-lg cursor-pointer",
          isMinimized && "rounded-b-lg"
        )}
        onClick={() => isMinimized && setIsMinimized(false)}
      >
        <span className="text-sm font-medium text-white/80">
          {replyingTo
            ? `Reply to ${replyingTo.from.name}`
            : forwardingEmail
            ? "Forward"
            : "New Message"}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7"
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(!isMinimized);
            }}
          >
            {isMinimized ? (
              <Maximize2 className="w-3.5 h-3.5" />
            ) : (
              <Minimize2 className="w-3.5 h-3.5" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7"
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
          >
            <X className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Form */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* To field */}
            <div className="flex items-center border-b border-border/50 px-4">
              <span className="text-sm text-white/50 w-12">To</span>
              <input
                type="text"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="flex-1 bg-transparent py-2 text-sm text-white outline-none"
                placeholder="Recipients"
              />
              {!showCc && (
                <button
                  onClick={() => setShowCc(true)}
                  className="text-xs text-white/50 hover:text-white"
                >
                  Cc
                </button>
              )}
            </div>

            {/* Cc field */}
            {showCc && (
              <div className="flex items-center border-b border-border/50 px-4">
                <span className="text-sm text-white/50 w-12">Cc</span>
                <input
                  type="text"
                  value={cc}
                  onChange={(e) => setCc(e.target.value)}
                  className="flex-1 bg-transparent py-2 text-sm text-white outline-none"
                  placeholder="Cc recipients"
                />
              </div>
            )}

            {/* Subject field */}
            <div className="flex items-center border-b border-border/50 px-4">
              <span className="text-sm text-white/50 w-12">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 bg-transparent py-2 text-sm text-white outline-none"
              />
            </div>

            {/* Body */}
            <div className="flex-1 p-4 overflow-hidden">
              <textarea
                ref={bodyRef}
                value={body}
                onChange={(e) => handleBodyChange(e.target.value)}
                className="w-full h-full bg-transparent text-sm text-white/90 outline-none resize-none leading-relaxed"
                placeholder="Write your message..."
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-black/20 rounded-b-lg">
            {isSending ? (
              // Undo send UI
              <div className="flex-1 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center">
                    <span className="text-sm font-medium">{sendCountdown}</span>
                  </div>
                  <span className="text-sm text-white/70">Sending...</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUndoSend}
                  className="gap-2"
                >
                  Undo
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-2 relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8 text-white/50 hover:text-white"
                    onClick={handleClose}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                  {/* Schedule send dropdown */}
                  {showSchedule && (
                    <ScheduleSend
                      isOpen={showSchedule}
                      onClose={() => setShowSchedule(false)}
                      onSchedule={handleScheduleSend}
                    />
                  )}

                  <div className="flex items-center">
                    <Button
                      onClick={handleSend}
                      className="gap-2 rounded-r-none"
                      disabled={!to.trim() || !subject.trim()}
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </Button>
                    <Button
                      variant="default"
                      size="icon"
                      className="rounded-l-none border-l border-white/20 w-8"
                      onClick={() => setShowSchedule(!showSchedule)}
                      disabled={!to.trim() || !subject.trim()}
                    >
                      <ChevronUp className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
