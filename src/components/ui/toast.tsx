"use client";

import { useState, useEffect, useCallback } from "react";
import { X, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export interface Toast {
  id: string;
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => string;
  removeToast: (id: string) => void;
}

// Simple toast state management
let toastListeners: ((toasts: Toast[]) => void)[] = [];
let toastsState: Toast[] = [];

function notifyListeners() {
  toastListeners.forEach((listener) => listener(toastsState));
}

export const toast = {
  show: (options: Omit<Toast, "id">): string => {
    const id = Math.random().toString(36).slice(2);
    toastsState = [...toastsState, { ...options, id }];
    notifyListeners();

    if (options.duration !== 0) {
      setTimeout(() => {
        toast.dismiss(id);
      }, options.duration ?? 5000);
    }

    return id;
  },
  dismiss: (id: string) => {
    toastsState = toastsState.filter((t) => t.id !== id);
    notifyListeners();
  },
  success: (message: string, options?: Partial<Omit<Toast, "id" | "message">>) => {
    return toast.show({ message, ...options });
  },
  undo: (message: string, onUndo: () => void) => {
    return toast.show({
      message,
      action: {
        label: "Undo",
        onClick: onUndo,
      },
      duration: 5000,
    });
  },
};

function ToastItem({ toast: t, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const [isLeaving, setIsLeaving] = useState(false);

  const handleDismiss = useCallback(() => {
    setIsLeaving(true);
    setTimeout(onDismiss, 200);
  }, [onDismiss]);

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 bg-[#2a2a2a] border border-border rounded-lg shadow-xl transition-all duration-200",
        isLeaving ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
      )}
    >
      <span className="text-sm text-white/90">{t.message}</span>
      {t.action && (
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-blue-400 hover:text-blue-300"
          onClick={() => {
            t.action!.onClick();
            handleDismiss();
          }}
        >
          <Undo2 className="w-3.5 h-3.5" />
          {t.action.label}
        </Button>
      )}
      <button
        onClick={handleDismiss}
        className="p-1 rounded hover:bg-white/10 transition-colors text-white/40 hover:text-white/80"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const listener = (newToasts: Toast[]) => setToasts(newToasts);
    toastListeners.push(listener);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== listener);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={() => toast.dismiss(t.id)} />
      ))}
    </div>
  );
}
