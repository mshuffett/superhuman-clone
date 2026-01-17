"use client";

import { useState } from "react";
import { Tag, Plus, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const predefinedLabels = [
  { id: "important", name: "Important", color: "bg-red-500" },
  { id: "work", name: "Work", color: "bg-blue-500" },
  { id: "personal", name: "Personal", color: "bg-green-500" },
  { id: "finance", name: "Finance", color: "bg-yellow-500" },
  { id: "travel", name: "Travel", color: "bg-purple-500" },
  { id: "shopping", name: "Shopping", color: "bg-pink-500" },
];

interface LabelBadgeProps {
  name: string;
  color: string;
  onRemove?: () => void;
  size?: "sm" | "md";
}

export function LabelBadge({ name, color, onRemove, size = "sm" }: LabelBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-sm",
        color,
        "text-white"
      )}
    >
      {name}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="hover:bg-white/20 rounded-full p-0.5"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}

interface LabelPickerProps {
  selectedLabels: string[];
  onToggleLabel: (labelId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function LabelPicker({
  selectedLabels,
  onToggleLabel,
  isOpen,
  onClose,
}: LabelPickerProps) {
  const [search, setSearch] = useState("");

  if (!isOpen) return null;

  const filteredLabels = predefinedLabels.filter((label) =>
    label.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="absolute top-full left-0 mt-1 w-56 bg-[#1a1a1a] border border-border rounded-lg shadow-2xl overflow-hidden z-50 animate-fade-in">
      {/* Search */}
      <div className="p-2 border-b border-border">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search labels..."
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
          autoFocus
        />
      </div>

      {/* Labels */}
      <div className="max-h-48 overflow-y-auto py-1">
        {filteredLabels.map((label) => {
          const isSelected = selectedLabels.includes(label.id);
          return (
            <button
              key={label.id}
              onClick={() => onToggleLabel(label.id)}
              className="w-full flex items-center gap-2 px-3 py-2 hover:bg-white/5 transition-colors"
            >
              <div className={cn("w-3 h-3 rounded-full", label.color)} />
              <span className="flex-1 text-left text-sm text-white">
                {label.name}
              </span>
              {isSelected && <Check className="w-4 h-4 text-green-500" />}
            </button>
          );
        })}
      </div>

      {/* Create new */}
      <div className="border-t border-border p-2">
        <button className="w-full flex items-center gap-2 px-2 py-1.5 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded transition-colors">
          <Plus className="w-4 h-4" />
          Create new label
        </button>
      </div>
    </div>
  );
}

interface EmailLabelsProps {
  labels: string[];
  onRemoveLabel?: (labelId: string) => void;
  showAddButton?: boolean;
  onAddLabel?: (labelId: string) => void;
}

export function EmailLabels({
  labels,
  onRemoveLabel,
  showAddButton = false,
  onAddLabel,
}: EmailLabelsProps) {
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const labelDetails = labels
    .map((id) => predefinedLabels.find((l) => l.id === id))
    .filter(Boolean);

  if (labelDetails.length === 0 && !showAddButton) return null;

  return (
    <div className="flex items-center gap-1.5 flex-wrap relative">
      {labelDetails.map((label) => (
        <LabelBadge
          key={label!.id}
          name={label!.name}
          color={label!.color}
          onRemove={onRemoveLabel ? () => onRemoveLabel(label!.id) : undefined}
        />
      ))}

      {showAddButton && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="w-6 h-6"
            onClick={() => setIsPickerOpen(!isPickerOpen)}
          >
            <Tag className="w-3.5 h-3.5" />
          </Button>

          <LabelPicker
            selectedLabels={labels}
            onToggleLabel={(id) => {
              if (onAddLabel) onAddLabel(id);
              setIsPickerOpen(false);
            }}
            isOpen={isPickerOpen}
            onClose={() => setIsPickerOpen(false)}
          />
        </>
      )}
    </div>
  );
}
