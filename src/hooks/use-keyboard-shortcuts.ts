"use client";

import { useEffect, useCallback, useRef } from "react";
import { useEmailStore } from "@/store/email-store";

export function useKeyboardShortcuts() {
  const {
    selectedThreadId,
    moveToNext,
    moveToPrevious,
    toggleStar,
    archiveThread,
    trashThread,
    setReplyingTo,
    setForwardingEmail,
    setComposing,
    setSearching,
    setCommandPaletteOpen,
    setHelpOpen,
    setFolder,
    isComposing,
    isSearching,
    isCommandPaletteOpen,
    isHelpOpen,
    threads,
    selectThread,
    getFilteredThreads,
  } = useEmailStore();

  const selectedThread = threads.find((t) => t.id === selectedThreadId);
  const latestEmail = selectedThread?.emails[selectedThread.emails.length - 1];

  // Track pending "g" key for two-key shortcuts
  const pendingKey = useRef<string | null>(null);
  const pendingTimeout = useRef<NodeJS.Timeout | null>(null);

  const clearPendingKey = useCallback(() => {
    pendingKey.current = null;
    if (pendingTimeout.current) {
      clearTimeout(pendingTimeout.current);
      pendingTimeout.current = null;
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't handle shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      // Allow escape even in inputs
      if (e.key === "Escape") {
        if (isComposing) {
          useEmailStore.getState().setComposing(false);
          useEmailStore.getState().setReplyingTo(null);
          useEmailStore.getState().setForwardingEmail(null);
        } else if (isSearching) {
          useEmailStore.getState().setSearching(false);
        } else if (isCommandPaletteOpen) {
          useEmailStore.getState().setCommandPaletteOpen(false);
        } else if (isHelpOpen) {
          useEmailStore.getState().setHelpOpen(false);
        }
        return;
      }

      // Don't handle other shortcuts in modals or inputs
      if (isComposing || isSearching || isCommandPaletteOpen || isHelpOpen || isInput) {
        return;
      }

      // Toggle help with ?
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setHelpOpen(true);
        return;
      }

      // Handle two-key shortcuts (g + x)
      if (pendingKey.current === "g") {
        clearPendingKey();
        switch (e.key) {
          case "i":
            e.preventDefault();
            setFolder("inbox");
            return;
          case "s":
            e.preventDefault();
            setFolder("starred");
            return;
          case "t":
            e.preventDefault();
            setFolder("sent");
            return;
          case "d":
            e.preventDefault();
            setFolder("drafts");
            return;
          case "e":
            e.preventDefault();
            setFolder("archived");
            return;
          case "a":
            e.preventDefault();
            setFolder("all");
            return;
        }
      }

      // Start two-key sequence
      if (e.key === "g") {
        pendingKey.current = "g";
        pendingTimeout.current = setTimeout(clearPendingKey, 1000);
        return;
      }

      // Single key shortcuts
      switch (e.key) {
        // Navigation
        case "j":
        case "ArrowDown":
          e.preventDefault();
          moveToNext();
          break;
        case "k":
        case "ArrowUp":
          e.preventDefault();
          moveToPrevious();
          break;
        case "Enter":
        case "o":
          e.preventDefault();
          // Already selected, could open detail view
          break;

        // Actions (require selected email)
        case "e":
          if (selectedThreadId) {
            e.preventDefault();
            archiveThread(selectedThreadId);
          }
          break;
        case "#":
          if (selectedThreadId) {
            e.preventDefault();
            trashThread(selectedThreadId);
          }
          break;
        case "s":
          if (selectedThreadId) {
            e.preventDefault();
            toggleStar(selectedThreadId);
          }
          break;
        case "r":
          if (latestEmail) {
            e.preventDefault();
            setReplyingTo(latestEmail);
          }
          break;
        case "f":
          if (latestEmail) {
            e.preventDefault();
            setForwardingEmail(latestEmail);
          }
          break;

        // Global actions
        case "c":
          e.preventDefault();
          setComposing(true);
          break;
        case "/":
          e.preventDefault();
          setSearching(true);
          break;

        // Command palette
        case "k":
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault();
            setCommandPaletteOpen(true);
          }
          break;

        // Quick navigation with numbers
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9":
          {
            const index = parseInt(e.key) - 1;
            const filtered = getFilteredThreads();
            if (filtered[index]) {
              e.preventDefault();
              selectThread(filtered[index].id);
            }
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearPendingKey();
    };
  }, [
    selectedThreadId,
    latestEmail,
    isComposing,
    isSearching,
    isCommandPaletteOpen,
    isHelpOpen,
    moveToNext,
    moveToPrevious,
    archiveThread,
    trashThread,
    toggleStar,
    setReplyingTo,
    setForwardingEmail,
    setComposing,
    setSearching,
    setCommandPaletteOpen,
    setHelpOpen,
    setFolder,
    selectThread,
    getFilteredThreads,
    clearPendingKey,
  ]);
}
