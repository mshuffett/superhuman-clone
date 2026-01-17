"use client";

import {
  File,
  FileText,
  Image,
  FileSpreadsheet,
  FileCode,
  Download,
  Eye,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Attachment } from "@/types/email";

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function getFileIcon(type: string) {
  if (type.startsWith("image/")) return Image;
  if (type.includes("pdf") || type.includes("document")) return FileText;
  if (type.includes("spreadsheet") || type.includes("excel")) return FileSpreadsheet;
  if (type.includes("code") || type.includes("javascript") || type.includes("json"))
    return FileCode;
  return File;
}

function getFileColor(type: string): string {
  if (type.startsWith("image/")) return "text-purple-400";
  if (type.includes("pdf")) return "text-red-400";
  if (type.includes("spreadsheet") || type.includes("excel")) return "text-green-400";
  if (type.includes("document") || type.includes("word")) return "text-blue-400";
  return "text-white/60";
}

interface AttachmentItemProps {
  attachment: Attachment;
  size?: "sm" | "md";
}

export function AttachmentItem({ attachment, size = "sm" }: AttachmentItemProps) {
  const Icon = getFileIcon(attachment.type);
  const color = getFileColor(attachment.type);

  return (
    <div
      className={cn(
        "group flex items-center gap-2 bg-white/5 rounded-lg border border-border/50 hover:bg-white/10 transition-colors cursor-pointer",
        size === "sm" ? "px-2.5 py-1.5" : "px-3 py-2"
      )}
    >
      <Icon className={cn("flex-shrink-0", color, size === "sm" ? "w-4 h-4" : "w-5 h-5")} />
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "truncate text-white/80",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        >
          {attachment.name}
        </p>
        {size === "md" && (
          <p className="text-xs text-white/40">{formatFileSize(attachment.size)}</p>
        )}
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {attachment.type.startsWith("image/") && (
          <button className="p-1 rounded hover:bg-white/10" title="Preview">
            <Eye className="w-3.5 h-3.5 text-white/60" />
          </button>
        )}
        <button className="p-1 rounded hover:bg-white/10" title="Download">
          <Download className="w-3.5 h-3.5 text-white/60" />
        </button>
      </div>
    </div>
  );
}

interface AttachmentListProps {
  attachments: Attachment[];
  layout?: "inline" | "grid";
}

export function AttachmentList({ attachments, layout = "inline" }: AttachmentListProps) {
  if (attachments.length === 0) return null;

  return (
    <div
      className={cn(
        layout === "inline" ? "flex flex-wrap gap-2" : "grid grid-cols-2 gap-2"
      )}
    >
      {attachments.map((attachment) => (
        <AttachmentItem
          key={attachment.id}
          attachment={attachment}
          size={layout === "inline" ? "sm" : "md"}
        />
      ))}
    </div>
  );
}
