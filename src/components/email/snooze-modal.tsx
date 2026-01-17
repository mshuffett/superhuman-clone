"use client";

import { useState } from "react";
import {
  Clock,
  Sun,
  Moon,
  Calendar,
  ArrowRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface SnoozeOption {
  id: string;
  label: string;
  sublabel?: string;
  icon: typeof Clock;
  getDate: () => Date;
}

const snoozeOptions: SnoozeOption[] = [
  {
    id: "later-today",
    label: "Later Today",
    sublabel: "6:00 PM",
    icon: Clock,
    getDate: () => {
      const date = new Date();
      date.setHours(18, 0, 0, 0);
      return date;
    },
  },
  {
    id: "tonight",
    label: "Tonight",
    sublabel: "8:00 PM",
    icon: Moon,
    getDate: () => {
      const date = new Date();
      date.setHours(20, 0, 0, 0);
      return date;
    },
  },
  {
    id: "tomorrow",
    label: "Tomorrow",
    sublabel: "8:00 AM",
    icon: Sun,
    getDate: () => {
      const date = new Date();
      date.setDate(date.getDate() + 1);
      date.setHours(8, 0, 0, 0);
      return date;
    },
  },
  {
    id: "next-week",
    label: "Next Week",
    sublabel: "Monday 8:00 AM",
    icon: Calendar,
    getDate: () => {
      const date = new Date();
      const daysUntilMonday = (8 - date.getDay()) % 7 || 7;
      date.setDate(date.getDate() + daysUntilMonday);
      date.setHours(8, 0, 0, 0);
      return date;
    },
  },
];

interface SnoozeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSnooze: (date: Date) => void;
}

export function SnoozeModal({ isOpen, onClose, onSnooze }: SnoozeModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSnooze = (option: SnoozeOption) => {
    onSnooze(option.getDate());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh]">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-sm bg-[#1a1a1a] border border-border rounded-xl shadow-2xl overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-white/60" />
            <span className="text-sm font-medium text-white">Snooze</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4 text-white/40" />
          </button>
        </div>

        {/* Options */}
        <div className="py-2">
          {snoozeOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSnooze(option)}
              onMouseEnter={() => setSelectedId(option.id)}
              onMouseLeave={() => setSelectedId(null)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 transition-colors",
                selectedId === option.id ? "bg-white/10" : "hover:bg-white/5"
              )}
            >
              <option.icon className="w-5 h-5 text-white/60" />
              <div className="flex-1 text-left">
                <span className="text-sm text-white">{option.label}</span>
                {option.sublabel && (
                  <span className="text-xs text-white/50 ml-2">
                    {option.sublabel}
                  </span>
                )}
              </div>
              <ArrowRight
                className={cn(
                  "w-4 h-4 transition-opacity",
                  selectedId === option.id
                    ? "opacity-100 text-white/60"
                    : "opacity-0"
                )}
              />
            </button>
          ))}
        </div>

        {/* Custom option */}
        <div className="border-t border-border">
          <button
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
          >
            <Calendar className="w-5 h-5 text-white/60" />
            <span className="text-sm text-white">Pick date & time</span>
          </button>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-border text-xs text-white/40">
          <span>Press <kbd className="px-1 bg-white/10 rounded">h</kbd> to snooze</span>
        </div>
      </div>
    </div>
  );
}
