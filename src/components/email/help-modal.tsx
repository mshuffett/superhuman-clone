"use client";

import { X, Keyboard } from "lucide-react";
import { useEmailStore } from "@/store/email-store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const shortcutGroups = [
  {
    title: "Navigation",
    shortcuts: [
      { key: "j", description: "Next conversation" },
      { key: "k", description: "Previous conversation" },
      { key: "Enter", description: "Open conversation" },
      { key: "Esc", description: "Close / Go back" },
      { key: "g i", description: "Go to Inbox" },
      { key: "g s", description: "Go to Starred" },
      { key: "g t", description: "Go to Sent" },
      { key: "g d", description: "Go to Drafts" },
      { key: "g e", description: "Go to Archive" },
      { key: "g a", description: "Go to All Mail" },
    ],
  },
  {
    title: "Actions",
    shortcuts: [
      { key: "c", description: "Compose new email" },
      { key: "r", description: "Reply" },
      { key: "a", description: "Reply all" },
      { key: "f", description: "Forward" },
      { key: "e", description: "Archive" },
      { key: "#", description: "Delete" },
      { key: "s", description: "Star / Unstar" },
      { key: "h", description: "Snooze" },
      { key: "z", description: "Undo last action" },
    ],
  },
  {
    title: "Search & Commands",
    shortcuts: [
      { key: "/", description: "Search" },
      { key: "⌘ K", description: "Open command palette" },
      { key: "?", description: "Show keyboard shortcuts" },
    ],
  },
  {
    title: "Selection",
    shortcuts: [
      { key: "x", description: "Select conversation" },
      { key: "* a", description: "Select all" },
      { key: "* n", description: "Select none" },
      { key: "* r", description: "Select read" },
      { key: "* u", description: "Select unread" },
    ],
  },
];

export function HelpModal() {
  const { isHelpOpen, setHelpOpen } = useEmailStore();

  if (!isHelpOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setHelpOpen(false)}
      />
      <div className="relative bg-[#1a1a1a] border border-border rounded-xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <Keyboard className="w-5 h-5 text-white/60" />
            <h2 className="text-lg font-semibold text-white">Keyboard Shortcuts</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setHelpOpen(false)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="grid grid-cols-2 gap-8">
            {shortcutGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-4">
                  {group.title}
                </h3>
                <div className="space-y-2">
                  {group.shortcuts.map((shortcut) => (
                    <div
                      key={shortcut.key}
                      className="flex items-center justify-between py-1"
                    >
                      <span className="text-sm text-white/70">
                        {shortcut.description}
                      </span>
                      <kbd className="px-2 py-1 bg-white/10 rounded text-sm text-white/60 font-mono min-w-[40px] text-center">
                        {shortcut.key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-border bg-black/20 text-center text-sm text-white/40">
          Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">Esc</kbd> to close
        </div>
      </div>
    </div>
  );
}
