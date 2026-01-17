"use client";

import { useState } from "react";
import { Keyboard, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const shortcuts = [
  { category: "Navigation", items: [
    { key: "j / ↓", description: "Next email" },
    { key: "k / ↑", description: "Previous email" },
    { key: "g i", description: "Go to Inbox" },
    { key: "g s", description: "Go to Starred" },
    { key: "g t", description: "Go to Sent" },
    { key: "g d", description: "Go to Drafts" },
    { key: "g e", description: "Go to Archive" },
  ]},
  { category: "Actions", items: [
    { key: "c", description: "Compose" },
    { key: "r", description: "Reply" },
    { key: "f", description: "Forward" },
    { key: "e", description: "Archive" },
    { key: "#", description: "Delete" },
    { key: "s", description: "Star/Unstar" },
    { key: "/", description: "Search" },
    { key: "⌘ K", description: "Command palette" },
  ]},
];

export function KeyboardHints() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Toggle button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed bottom-4 left-4 w-10 h-10 rounded-full bg-white/5 hover:bg-white/10"
        onClick={() => setIsOpen(true)}
      >
        <Keyboard className="w-5 h-5" />
      </Button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative bg-[#1a1a1a] border border-border rounded-xl shadow-2xl w-full max-w-lg p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">Keyboard Shortcuts</h2>
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {shortcuts.map((section) => (
                <div key={section.category}>
                  <h3 className="text-sm font-medium text-white/60 mb-3 uppercase tracking-wider">
                    {section.category}
                  </h3>
                  <div className="space-y-2">
                    {section.items.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-white/70">{item.description}</span>
                        <kbd className="px-2 py-1 bg-white/10 rounded text-white/60 text-xs font-mono">
                          {item.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-border text-center text-sm text-white/40">
              Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">?</kbd> to toggle this panel
            </div>
          </div>
        </div>
      )}
    </>
  );
}
