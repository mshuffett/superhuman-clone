"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Command,
  Search,
  Archive,
  Trash2,
  Star,
  Reply,
  Forward,
  Mail,
  Inbox,
  Send,
  FileText,
  Clock,
  Tag,
  Eye,
  EyeOff,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";

interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon: typeof Command;
  shortcut?: string;
  action: () => void;
  category: "actions" | "navigation" | "view";
}

export function CommandPalette() {
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    selectedThreadId,
    toggleStar,
    archiveThread,
    trashThread,
    setReplyingTo,
    setForwardingEmail,
    setFolder,
    setComposing,
    setSearching,
    threads,
    markAsRead,
    markAsUnread,
  } = useEmailStore();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedThread = threads.find((t) => t.id === selectedThreadId);
  const latestEmail = selectedThread?.emails[selectedThread.emails.length - 1];

  const commands: CommandItem[] = useMemo(
    () => [
      // Actions
      {
        id: "compose",
        label: "Compose new email",
        icon: Mail,
        shortcut: "c",
        category: "actions",
        action: () => {
          setComposing(true);
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "search",
        label: "Search emails",
        icon: Search,
        shortcut: "/",
        category: "actions",
        action: () => {
          setSearching(true);
          setCommandPaletteOpen(false);
        },
      },
      ...(selectedThreadId
        ? [
            {
              id: "reply",
              label: "Reply",
              icon: Reply,
              shortcut: "r",
              category: "actions" as const,
              action: () => {
                if (latestEmail) setReplyingTo(latestEmail);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "forward",
              label: "Forward",
              icon: Forward,
              shortcut: "f",
              category: "actions" as const,
              action: () => {
                if (latestEmail) setForwardingEmail(latestEmail);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "archive",
              label: "Archive",
              icon: Archive,
              shortcut: "e",
              category: "actions" as const,
              action: () => {
                archiveThread(selectedThreadId);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "delete",
              label: "Delete",
              icon: Trash2,
              shortcut: "#",
              category: "actions" as const,
              action: () => {
                trashThread(selectedThreadId);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "star",
              label: selectedThread?.starred ? "Unstar" : "Star",
              icon: Star,
              shortcut: "s",
              category: "actions" as const,
              action: () => {
                toggleStar(selectedThreadId);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "snooze",
              label: "Snooze",
              icon: Clock,
              shortcut: "h",
              category: "actions" as const,
              action: () => {
                // Snooze functionality would go here
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "mark-read",
              label: "Mark as read",
              icon: Eye,
              shortcut: "Shift+I",
              category: "actions" as const,
              action: () => {
                if (latestEmail) markAsRead(latestEmail.id);
                setCommandPaletteOpen(false);
              },
            },
            {
              id: "mark-unread",
              label: "Mark as unread",
              icon: EyeOff,
              shortcut: "Shift+U",
              category: "actions" as const,
              action: () => {
                if (latestEmail) markAsUnread(latestEmail.id);
                setCommandPaletteOpen(false);
              },
            },
          ]
        : []),

      // Navigation
      {
        id: "go-inbox",
        label: "Go to Inbox",
        icon: Inbox,
        shortcut: "g i",
        category: "navigation",
        action: () => {
          setFolder("inbox");
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "go-starred",
        label: "Go to Starred",
        icon: Star,
        shortcut: "g s",
        category: "navigation",
        action: () => {
          setFolder("starred");
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "go-sent",
        label: "Go to Sent",
        icon: Send,
        shortcut: "g t",
        category: "navigation",
        action: () => {
          setFolder("sent");
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "go-drafts",
        label: "Go to Drafts",
        icon: FileText,
        shortcut: "g d",
        category: "navigation",
        action: () => {
          setFolder("drafts");
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "go-archive",
        label: "Go to Archive",
        icon: Archive,
        shortcut: "g e",
        category: "navigation",
        action: () => {
          setFolder("archived");
          setCommandPaletteOpen(false);
        },
      },
      {
        id: "go-all",
        label: "Go to All Mail",
        icon: Mail,
        shortcut: "g a",
        category: "navigation",
        action: () => {
          setFolder("all");
          setCommandPaletteOpen(false);
        },
      },
    ],
    [
      selectedThreadId,
      selectedThread,
      latestEmail,
      setComposing,
      setSearching,
      setReplyingTo,
      setForwardingEmail,
      archiveThread,
      trashThread,
      toggleStar,
      setFolder,
      markAsRead,
      markAsUnread,
      setCommandPaletteOpen,
    ]
  );

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const lowerQuery = query.toLowerCase();
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(lowerQuery) ||
        cmd.shortcut?.toLowerCase().includes(lowerQuery)
    );
  }, [commands, query]);

  // Reset selection when filtered commands change
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredCommands]);

  // Focus input when opened
  useEffect(() => {
    if (isCommandPaletteOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isCommandPaletteOpen]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isCommandPaletteOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((i) => Math.min(i + 1, filteredCommands.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((i) => Math.max(i - 1, 0));
          break;
        case "Enter":
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action();
          }
          break;
        case "Escape":
          e.preventDefault();
          setCommandPaletteOpen(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandPaletteOpen, filteredCommands, selectedIndex, setCommandPaletteOpen]);

  if (!isCommandPaletteOpen) return null;

  const groupedCommands = {
    actions: filteredCommands.filter((c) => c.category === "actions"),
    navigation: filteredCommands.filter((c) => c.category === "navigation"),
  };

  let globalIndex = 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setCommandPaletteOpen(false)}
      />

      {/* Palette */}
      <div className="relative w-full max-w-xl bg-[#1a1a1a] border border-border rounded-xl shadow-2xl overflow-hidden animate-fade-in">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Command className="w-5 h-5 text-white/40" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40"
          />
          <button
            onClick={() => setCommandPaletteOpen(false)}
            className="p-1 rounded hover:bg-white/10"
          >
            <X className="w-4 h-4 text-white/40" />
          </button>
        </div>

        {/* Commands */}
        <div className="max-h-80 overflow-y-auto py-2">
          {filteredCommands.length === 0 ? (
            <div className="px-4 py-8 text-center text-white/40 text-sm">
              No commands found
            </div>
          ) : (
            <>
              {groupedCommands.actions.length > 0 && (
                <div>
                  <div className="px-4 py-1.5 text-xs font-medium text-white/40 uppercase tracking-wider">
                    Actions
                  </div>
                  {groupedCommands.actions.map((cmd) => {
                    const index = globalIndex++;
                    return (
                      <button
                        key={cmd.id}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                          selectedIndex === index
                            ? "bg-white/10"
                            : "hover:bg-white/5"
                        )}
                        onClick={cmd.action}
                        onMouseEnter={() => setSelectedIndex(index)}
                      >
                        <cmd.icon className="w-4 h-4 text-white/60" />
                        <span className="flex-1 text-sm text-white/90">
                          {cmd.label}
                        </span>
                        {cmd.shortcut && (
                          <kbd className="px-1.5 py-0.5 text-xs bg-white/10 rounded text-white/50">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {groupedCommands.navigation.length > 0 && (
                <div>
                  <div className="px-4 py-1.5 text-xs font-medium text-white/40 uppercase tracking-wider mt-2">
                    Navigation
                  </div>
                  {groupedCommands.navigation.map((cmd) => {
                    const index = globalIndex++;
                    return (
                      <button
                        key={cmd.id}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                          selectedIndex === index
                            ? "bg-white/10"
                            : "hover:bg-white/5"
                        )}
                        onClick={cmd.action}
                        onMouseEnter={() => setSelectedIndex(index)}
                      >
                        <cmd.icon className="w-4 h-4 text-white/60" />
                        <span className="flex-1 text-sm text-white/90">
                          {cmd.label}
                        </span>
                        {cmd.shortcut && (
                          <kbd className="px-1.5 py-0.5 text-xs bg-white/10 rounded text-white/50">
                            {cmd.shortcut}
                          </kbd>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2 border-t border-border text-xs text-white/40">
          <span>
            <kbd className="px-1 py-0.5 bg-white/10 rounded">↑↓</kbd> to navigate
          </span>
          <span>
            <kbd className="px-1 py-0.5 bg-white/10 rounded">↵</kbd> to select
          </span>
          <span>
            <kbd className="px-1 py-0.5 bg-white/10 rounded">esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
