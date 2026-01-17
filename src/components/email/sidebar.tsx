"use client";

import {
  Inbox,
  Send,
  FileText,
  Star,
  Archive,
  Trash2,
  Mail,
  Plus,
  Search,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { EmailFolder } from "@/types/email";

const folders: { id: EmailFolder; label: string; icon: typeof Inbox; shortcut?: string }[] = [
  { id: "inbox", label: "Inbox", icon: Inbox, shortcut: "g i" },
  { id: "starred", label: "Starred", icon: Star, shortcut: "g s" },
  { id: "sent", label: "Sent", icon: Send, shortcut: "g t" },
  { id: "drafts", label: "Drafts", icon: FileText, shortcut: "g d" },
  { id: "archived", label: "Archive", icon: Archive, shortcut: "g e" },
  { id: "trash", label: "Trash", icon: Trash2 },
  { id: "all", label: "All Mail", icon: Mail, shortcut: "g a" },
];

export function Sidebar() {
  const { currentFolder, setFolder, setComposing, setSearching, setSettingsOpen, threads } = useEmailStore();

  const unreadCount = threads.filter(
    (t) => !t.archived && !t.emails.some((e) => e.trashed) && t.unreadCount > 0
  ).length;

  return (
    <div className="w-16 flex flex-col items-center py-4 border-r border-border bg-black/20">
      {/* Logo */}
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center mb-6">
        <Mail className="w-5 h-5 text-white" />
      </div>

      {/* Compose */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="mb-4 w-10 h-10 rounded-full bg-white text-black hover:bg-white/90"
            onClick={() => setComposing(true)}
          >
            <Plus className="w-5 h-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Compose (c)</TooltipContent>
      </Tooltip>

      {/* Search */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="mb-6 w-10 h-10"
            onClick={() => setSearching(true)}
          >
            <Search className="w-5 h-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Search (/)</TooltipContent>
      </Tooltip>

      {/* Folders */}
      <div className="flex-1 flex flex-col items-center gap-1">
        {folders.map((folder) => (
          <Tooltip key={folder.id}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "w-10 h-10 relative",
                  currentFolder === folder.id && "bg-white/10"
                )}
                onClick={() => setFolder(folder.id)}
              >
                <folder.icon className="w-5 h-5" />
                {folder.id === "inbox" && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-500 text-[10px] font-medium flex items-center justify-center">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {folder.label}
              {folder.shortcut && (
                <span className="ml-2 text-white/50">{folder.shortcut}</span>
              )}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      {/* Settings */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="w-10 h-10"
            onClick={() => setSettingsOpen(true)}
          >
            <Settings className="w-5 h-5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Settings</TooltipContent>
      </Tooltip>
    </div>
  );
}
