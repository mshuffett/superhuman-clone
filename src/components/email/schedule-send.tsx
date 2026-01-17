"use client";

import { useState } from "react";
import {
  Clock,
  Sun,
  Calendar,
  X,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ScheduleOption {
  id: string;
  label: string;
  sublabel: string;
  getDate: () => Date;
}

const scheduleOptions: ScheduleOption[] = [
  {
    id: "tomorrow-morning",
    label: "Tomorrow morning",
    sublabel: "8:00 AM",
    getDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      date.setHours(8, 0, 0, 0);
      return date;
    },
  },
  {
    id: "tomorrow-afternoon",
    label: "Tomorrow afternoon",
    sublabel: "1:00 PM",
    getDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      date.setHours(13, 0, 0, 0);
      return date;
    },
  },
  {
    id: "monday-morning",
    label: "Monday morning",
    sublabel: "8:00 AM",
    getDate: () => {
      const date = new Date();
      const daysUntilMonday = (8 - date.getDay()) % 7 || 7;
      date.setDate(date.getDate() + daysUntilMonday);
      date.setHours(8, 0, 0, 0);
      return date;
    },
  },
];

interface ScheduleSendProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (date: Date) => void;
}

export function ScheduleSend({ isOpen, onClose, onSchedule }: ScheduleSendProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="absolute bottom-full left-0 mb-2 w-64 bg-[#1a1a1a] border border-border rounded-lg shadow-2xl overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-white/60" />
          <span className="text-sm font-medium text-white">Schedule send</span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-white/10 transition-colors"
        >
          <X className="w-3.5 h-3.5 text-white/40" />
        </button>
      </div>

      {/* Options */}
      <div className="py-1">
        {scheduleOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => {
              onSchedule(option.getDate());
              onClose();
            }}
            onMouseEnter={() => setHoveredId(option.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={cn(
              "w-full flex items-center justify-between px-3 py-2 transition-colors",
              hoveredId === option.id ? "bg-white/10" : "hover:bg-white/5"
            )}
          >
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-white/40" />
              <div className="text-left">
                <span className="text-sm text-white">{option.label}</span>
                <span className="text-xs text-white/40 ml-2">{option.sublabel}</span>
              </div>
            </div>
            <ChevronRight
              className={cn(
                "w-4 h-4 transition-opacity",
                hoveredId === option.id ? "opacity-100 text-white/40" : "opacity-0"
              )}
            />
          </button>
        ))}
      </div>

      {/* Custom option */}
      <div className="border-t border-border py-1">
        <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/5 transition-colors">
          <Calendar className="w-4 h-4 text-white/40" />
          <span className="text-sm text-white">Pick date & time</span>
        </button>
      </div>
    </div>
  );
}
