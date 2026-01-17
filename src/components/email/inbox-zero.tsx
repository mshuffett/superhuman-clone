"use client";

import { Sparkles, Sun, Coffee } from "lucide-react";
import { useEmailStore } from "@/store/email-store";

const messages = [
  { icon: Sun, title: "You're all caught up!", subtitle: "Enjoy your day." },
  { icon: Sparkles, title: "Inbox Zero!", subtitle: "You've processed all your emails." },
  { icon: Coffee, title: "Nothing here!", subtitle: "Time for a break?" },
];

export function InboxZero() {
  const { getFilteredThreads, currentFolder } = useEmailStore();
  const threads = getFilteredThreads();

  if (threads.length > 0 || currentFolder === "drafts") return null;

  const message = messages[Math.floor(Math.random() * messages.length)];
  const Icon = message.icon;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-white/60" />
      </div>
      <h2 className="text-2xl font-semibold text-white mb-2">{message.title}</h2>
      <p className="text-white/50">{message.subtitle}</p>
    </div>
  );
}
