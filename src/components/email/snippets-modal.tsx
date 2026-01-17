"use client";

import { useState } from "react";
import { X, Plus, Edit2, Trash2, Zap } from "lucide-react";
import { useEmailStore } from "@/store/email-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SnippetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SnippetsModal({ isOpen, onClose }: SnippetsModalProps) {
  const { snippets } = useEmailStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const selectedSnippet = snippets.find((s) => s.id === selectedId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-[#1a1a1a] border border-border rounded-xl shadow-2xl w-full max-w-3xl h-[500px] flex animate-fade-in">
        {/* Sidebar */}
        <div className="w-64 border-r border-border flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-sm font-medium text-white">Snippets</h2>
            <Button variant="ghost" size="icon" className="w-7 h-7">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {snippets.map((snippet) => (
              <button
                key={snippet.id}
                onClick={() => setSelectedId(snippet.id)}
                className={cn(
                  "w-full text-left px-4 py-3 border-b border-border/50 transition-colors",
                  selectedId === snippet.id
                    ? "bg-white/10"
                    : "hover:bg-white/5"
                )}
              >
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-white/40" />
                  <span className="text-sm font-medium text-white/90">
                    {snippet.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <kbd className="px-1.5 py-0.5 text-xs bg-white/10 rounded text-white/50">
                    ;{snippet.shortcut}
                  </kbd>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div>
              {selectedSnippet ? (
                <>
                  <h3 className="text-lg font-medium text-white">
                    {selectedSnippet.name}
                  </h3>
                  <p className="text-sm text-white/50">
                    Type <kbd className="px-1 bg-white/10 rounded">;{selectedSnippet.shortcut}</kbd> to expand
                  </p>
                </>
              ) : (
                <p className="text-white/50">Select a snippet to view</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              {selectedSnippet && (
                <>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 text-red-400 hover:text-red-300">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8"
                onClick={onClose}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            {selectedSnippet ? (
              <pre className="text-sm text-white/70 whitespace-pre-wrap font-sans leading-relaxed">
                {selectedSnippet.content}
              </pre>
            ) : (
              <div className="h-full flex items-center justify-center text-white/40">
                <div className="text-center">
                  <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select a snippet from the sidebar</p>
                  <p className="text-sm mt-2">
                    Or press <kbd className="px-1.5 bg-white/10 rounded">+</kbd> to create a new one
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
