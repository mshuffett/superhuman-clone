"use client";

import { useEmailStore } from "@/store/email-store";

export function StatusBar() {
  const { selectedThreadId, threads, currentFolder, getFilteredThreads } = useEmailStore();
  const filtered = getFilteredThreads();
  const currentIndex = filtered.findIndex((t) => t.id === selectedThreadId);
  const unreadCount = threads.filter((t) => !t.archived && t.unreadCount > 0).length;

  return (
    <div className="h-8 flex items-center justify-between px-4 border-t border-border bg-black/30 text-xs text-white/40">
      <div className="flex items-center gap-4">
        <span>
          {currentIndex >= 0 ? currentIndex + 1 : 0} of {filtered.length}
        </span>
        {unreadCount > 0 && (
          <span className="text-blue-400">{unreadCount} unread</span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <span>
          <kbd className="px-1 bg-white/10 rounded">j</kbd>/<kbd className="px-1 bg-white/10 rounded">k</kbd> navigate
        </span>
        <span>
          <kbd className="px-1 bg-white/10 rounded">e</kbd> archive
        </span>
        <span>
          <kbd className="px-1 bg-white/10 rounded">r</kbd> reply
        </span>
        <span>
          <kbd className="px-1 bg-white/10 rounded">c</kbd> compose
        </span>
        <span>
          <kbd className="px-1 bg-white/10 rounded">⌘K</kbd> commands
        </span>
      </div>
    </div>
  );
}
