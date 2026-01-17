"use client";

import { useState } from "react";
import { Sidebar } from "@/components/email/sidebar";
import { EmailList } from "@/components/email/email-list";
import { EmailViewer } from "@/components/email/email-viewer";
import { ComposeModal } from "@/components/email/compose-modal";
import { CommandPalette } from "@/components/email/command-palette";
import { SearchBar } from "@/components/email/search-bar";
import { KeyboardHints } from "@/components/email/keyboard-hints";
import { StatusBar } from "@/components/email/status-bar";
import { ContactSidebar } from "@/components/email/contact-sidebar";
import { SettingsPanel } from "@/components/email/settings-panel";
import { HelpModal } from "@/components/email/help-modal";
import { Toaster } from "@/components/ui/toast";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { useEmailStore } from "@/store/email-store";

function EmailApp() {
  useKeyboardShortcuts();
  const { currentFolder, isSearching, selectedThreadId, isSettingsOpen, setSettingsOpen } = useEmailStore();
  const [showContactSidebar, setShowContactSidebar] = useState(false);

  const folderLabels: Record<string, string> = {
    inbox: "Inbox",
    starred: "Starred",
    sent: "Sent",
    drafts: "Drafts",
    archived: "Archive",
    trash: "Trash",
    all: "All Mail",
  };

  return (
    <div className="h-screen flex bg-[#0a0a0a] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex-shrink-0 h-14 flex items-center justify-between px-6 border-b border-border">
          <h1 className="text-lg font-semibold">{folderLabels[currentFolder]}</h1>
          <div className="flex items-center gap-4">
            {selectedThreadId && (
              <button
                onClick={() => setShowContactSidebar(!showContactSidebar)}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {showContactSidebar ? "Hide" : "Show"} contact
              </button>
            )}
            <div className="flex items-center gap-2 text-sm text-white/50">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-xs">⌘K</kbd>
              <span>for commands</span>
            </div>
          </div>
        </header>

        {/* Search bar (when active) */}
        {isSearching && <SearchBar />}

        {/* Split view */}
        <div className="flex-1 flex min-h-0">
          {/* Email list */}
          <div className="w-[400px] flex-shrink-0 border-r border-border">
            <EmailList />
          </div>

          {/* Email viewer */}
          <EmailViewer />

          {/* Contact sidebar */}
          <ContactSidebar
            isOpen={showContactSidebar}
            onClose={() => setShowContactSidebar(false)}
          />
        </div>

        {/* Status bar */}
        <StatusBar />
      </div>

      {/* Modals */}
      <ComposeModal />
      <CommandPalette />
      <KeyboardHints />
      <SettingsPanel isOpen={isSettingsOpen} onClose={() => setSettingsOpen(false)} />
      <HelpModal />
      <Toaster />
    </div>
  );
}

export default function Home() {
  return <EmailApp />;
}
