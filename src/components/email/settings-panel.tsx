"use client";

import { useState } from "react";
import {
  X,
  Keyboard,
  Bell,
  Eye,
  Palette,
  Clock,
  Mail,
  Shield,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const settingsSections = [
  {
    id: "shortcuts",
    label: "Keyboard Shortcuts",
    icon: Keyboard,
    description: "Customize your shortcuts",
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    description: "Email and desktop notifications",
  },
  {
    id: "reading",
    label: "Reading",
    icon: Eye,
    description: "Read receipts and tracking",
  },
  {
    id: "appearance",
    label: "Appearance",
    icon: Palette,
    description: "Theme and display settings",
  },
  {
    id: "scheduling",
    label: "Scheduling",
    icon: Clock,
    description: "Send later defaults",
  },
  {
    id: "accounts",
    label: "Accounts",
    icon: Mail,
    description: "Email accounts and signatures",
  },
  {
    id: "privacy",
    label: "Privacy",
    icon: Shield,
    description: "Data and security",
  },
];

interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={cn(
        "w-10 h-6 rounded-full transition-colors relative",
        enabled ? "bg-white" : "bg-white/20"
      )}
    >
      <div
        className={cn(
          "absolute top-1 w-4 h-4 rounded-full transition-all",
          enabled ? "left-5 bg-black" : "left-1 bg-white/60"
        )}
      />
    </button>
  );
}

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [activeSection, setActiveSection] = useState("shortcuts");
  const [settings, setSettings] = useState({
    readReceipts: true,
    undoSend: true,
    undoSendDelay: 5,
    desktopNotifications: true,
    soundNotifications: false,
    darkMode: true,
    compactView: false,
  });

  if (!isOpen) return null;

  const updateSetting = (key: keyof typeof settings, value: boolean | number) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-[#1a1a1a] border border-border rounded-xl shadow-2xl w-full max-w-3xl h-[600px] flex overflow-hidden animate-fade-in">
        {/* Sidebar */}
        <div className="w-56 border-r border-border flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-white">Settings</h2>
          </div>

          <ScrollArea className="flex-1">
            <div className="py-2">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors",
                    activeSection === section.id
                      ? "bg-white/10 text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  )}
                >
                  <section.icon className="w-4 h-4" />
                  <span className="text-sm">{section.label}</span>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div>
              <h3 className="text-lg font-medium text-white">
                {settingsSections.find((s) => s.id === activeSection)?.label}
              </h3>
              <p className="text-sm text-white/50">
                {settingsSections.find((s) => s.id === activeSection)?.description}
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              {activeSection === "reading" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Read receipts</p>
                      <p className="text-xs text-white/50">
                        Track when recipients open your emails
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.readReceipts}
                      onChange={(v) => updateSetting("readReceipts", v)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Undo send</p>
                      <p className="text-xs text-white/50">
                        Cancel emails within a few seconds of sending
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.undoSend}
                      onChange={(v) => updateSetting("undoSend", v)}
                    />
                  </div>

                  {settings.undoSend && (
                    <div className="ml-4 pl-4 border-l border-border">
                      <p className="text-sm text-white/60 mb-2">Undo send delay</p>
                      <div className="flex gap-2">
                        {[5, 10, 20, 30].map((seconds) => (
                          <button
                            key={seconds}
                            onClick={() => updateSetting("undoSendDelay", seconds)}
                            className={cn(
                              "px-3 py-1.5 rounded text-sm transition-colors",
                              settings.undoSendDelay === seconds
                                ? "bg-white text-black"
                                : "bg-white/10 text-white hover:bg-white/20"
                            )}
                          >
                            {seconds}s
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {activeSection === "notifications" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">
                        Desktop notifications
                      </p>
                      <p className="text-xs text-white/50">
                        Show notifications for new emails
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.desktopNotifications}
                      onChange={(v) => updateSetting("desktopNotifications", v)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Sound</p>
                      <p className="text-xs text-white/50">
                        Play sound for notifications
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.soundNotifications}
                      onChange={(v) => updateSetting("soundNotifications", v)}
                    />
                  </div>
                </>
              )}

              {activeSection === "appearance" && (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Dark mode</p>
                      <p className="text-xs text-white/50">
                        Use dark theme (always on in Superhuman)
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.darkMode}
                      onChange={(v) => updateSetting("darkMode", v)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-white">Compact view</p>
                      <p className="text-xs text-white/50">
                        Show more emails in the list
                      </p>
                    </div>
                    <Toggle
                      enabled={settings.compactView}
                      onChange={(v) => updateSetting("compactView", v)}
                    />
                  </div>
                </>
              )}

              {activeSection === "shortcuts" && (
                <div className="space-y-3">
                  <p className="text-sm text-white/60 mb-4">
                    Superhuman is designed for keyboard-first interaction.
                  </p>
                  {[
                    { key: "j / k", action: "Navigate up/down" },
                    { key: "e", action: "Archive" },
                    { key: "#", action: "Delete" },
                    { key: "s", action: "Star/Unstar" },
                    { key: "r", action: "Reply" },
                    { key: "f", action: "Forward" },
                    { key: "c", action: "Compose" },
                    { key: "/", action: "Search" },
                    { key: "⌘K", action: "Command palette" },
                    { key: "g i", action: "Go to Inbox" },
                    { key: "g s", action: "Go to Starred" },
                    { key: "Esc", action: "Close / Cancel" },
                  ].map((shortcut) => (
                    <div
                      key={shortcut.key}
                      className="flex items-center justify-between py-2"
                    >
                      <span className="text-sm text-white/70">{shortcut.action}</span>
                      <kbd className="px-2 py-1 bg-white/10 rounded text-sm text-white/60 font-mono">
                        {shortcut.key}
                      </kbd>
                    </div>
                  ))}
                </div>
              )}

              {(activeSection === "scheduling" ||
                activeSection === "accounts" ||
                activeSection === "privacy") && (
                <div className="flex flex-col items-center justify-center h-40 text-white/40">
                  <p className="text-sm">Settings coming soon</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
