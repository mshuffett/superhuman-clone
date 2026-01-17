"use client";

import { useMemo } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  ExternalLink,
  MessageSquare,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";
import { useEmailStore } from "@/store/email-store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Contact } from "@/types/email";

// Mock contact details (in real app, would fetch from API)
const mockContactDetails: Record<string, Partial<{
  phone: string;
  company: string;
  title: string;
  location: string;
  timezone: string;
  lastInteraction: Date;
  emailCount: number;
  linkedin: string;
  twitter: string;
}>> = {
  "alex@startup.io": {
    company: "Startup.io",
    title: "CTO",
    location: "San Francisco, CA",
    timezone: "PST",
    emailCount: 45,
    linkedin: "alexchen",
  },
  "james.liu@venture.vc": {
    company: "Venture Capital",
    title: "Partner",
    location: "Palo Alto, CA",
    timezone: "PST",
    emailCount: 12,
    linkedin: "jamesliu",
  },
  "sarah.miller@acme.com": {
    company: "Acme Corp",
    title: "VP Operations",
    location: "New York, NY",
    timezone: "EST",
    emailCount: 28,
  },
  "david@designstudio.co": {
    company: "Design Studio",
    title: "Lead Designer",
    location: "Los Angeles, CA",
    timezone: "PST",
    emailCount: 15,
  },
};

interface ContactSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactSidebar({ isOpen, onClose }: ContactSidebarProps) {
  const { threads, selectedThreadId } = useEmailStore();

  const contact = useMemo(() => {
    const thread = threads.find((t) => t.id === selectedThreadId);
    if (!thread) return null;
    const latestEmail = thread.emails[thread.emails.length - 1];
    return latestEmail.from;
  }, [threads, selectedThreadId]);

  if (!isOpen || !contact) return null;

  const details = mockContactDetails[contact.email] || {};

  return (
    <div className="w-72 border-l border-border bg-black/20 flex flex-col animate-slide-in">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <span className="text-sm font-medium text-white/60">Contact</span>
        <Button variant="ghost" size="icon" className="w-7 h-7" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          {/* Avatar and name */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xl font-semibold mb-3">
              {getInitials(contact.name)}
            </div>
            <h3 className="text-lg font-medium text-white">{contact.name}</h3>
            {details.title && details.company && (
              <p className="text-sm text-white/50">
                {details.title} at {details.company}
              </p>
            )}
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-white/40" />
              <span className="text-white/70">{contact.email}</span>
            </div>

            {details.company && (
              <div className="flex items-center gap-3 text-sm">
                <Building className="w-4 h-4 text-white/40" />
                <span className="text-white/70">{details.company}</span>
              </div>
            )}

            {details.location && (
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-white/40" />
                <span className="text-white/70">
                  {details.location}
                  {details.timezone && (
                    <span className="text-white/40 ml-1">({details.timezone})</span>
                  )}
                </span>
              </div>
            )}

            {details.emailCount && (
              <div className="flex items-center gap-3 text-sm">
                <MessageSquare className="w-4 h-4 text-white/40" />
                <span className="text-white/70">
                  {details.emailCount} emails exchanged
                </span>
              </div>
            )}
          </div>

          {/* Social links */}
          {details.linkedin && (
            <div className="mt-6 pt-4 border-t border-border">
              <h4 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
                Social
              </h4>
              <a
                href={`https://linkedin.com/in/${details.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                LinkedIn
              </a>
            </div>
          )}

          {/* Recent interactions */}
          <div className="mt-6 pt-4 border-t border-border">
            <h4 className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
              Recent
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-white/60">
                <Calendar className="w-3.5 h-3.5 text-white/40" />
                <span>Last email 2 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      {/* Actions */}
      <div className="p-4 border-t border-border">
        <Button variant="outline" size="sm" className="w-full gap-2">
          <Mail className="w-4 h-4" />
          View all conversations
        </Button>
      </div>
    </div>
  );
}
