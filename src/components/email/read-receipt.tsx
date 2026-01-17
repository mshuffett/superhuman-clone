"use client";

import { Eye, EyeOff, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type ReadStatus = "sent" | "delivered" | "opened" | "unknown";

interface ReadReceiptProps {
  status: ReadStatus;
  openedAt?: Date;
  openCount?: number;
  className?: string;
}

export function ReadReceipt({
  status,
  openedAt,
  openCount = 0,
  className,
}: ReadReceiptProps) {
  const getStatusInfo = () => {
    switch (status) {
      case "opened":
        return {
          icon: Eye,
          color: "text-green-500",
          label: `Opened${openCount > 1 ? ` ${openCount} times` : ""}`,
          detail: openedAt
            ? `First opened ${openedAt.toLocaleDateString()} at ${openedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
            : undefined,
        };
      case "delivered":
        return {
          icon: Clock,
          color: "text-blue-400",
          label: "Delivered",
          detail: "Not yet opened",
        };
      case "sent":
        return {
          icon: Clock,
          color: "text-white/40",
          label: "Sent",
          detail: "Delivery pending",
        };
      default:
        return {
          icon: EyeOff,
          color: "text-white/30",
          label: "Unknown",
          detail: "Read receipt unavailable",
        };
    }
  };

  const info = getStatusInfo();
  const Icon = info.icon;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            "flex items-center gap-1.5 text-xs",
            info.color,
            className
          )}
        >
          <Icon className="w-3.5 h-3.5" />
          <span>{info.label}</span>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <div className="text-xs">
          <p className="font-medium">{info.label}</p>
          {info.detail && <p className="text-white/60 mt-0.5">{info.detail}</p>}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
