export interface Email {
  id: string;
  threadId: string;
  from: Contact;
  to: Contact[];
  cc?: Contact[];
  bcc?: Contact[];
  subject: string;
  body: string;
  bodyHtml: string;
  snippet: string;
  date: Date;
  read: boolean;
  starred: boolean;
  archived: boolean;
  trashed: boolean;
  labels: string[];
  attachments: Attachment[];
  replyTo?: Email;
  // Tracking
  isSent?: boolean;
  tracking?: {
    opens: number;
    firstOpenedAt?: Date;
    lastOpenedAt?: Date;
    delivered?: boolean;
    deliveredAt?: Date;
  };
  scheduledFor?: Date;
  snoozedUntil?: Date;
}

export interface Contact {
  name: string;
  email: string;
  avatar?: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface Thread {
  id: string;
  emails: Email[];
  subject: string;
  participants: Contact[];
  lastMessageDate: Date;
  unreadCount: number;
  starred: boolean;
  archived: boolean;
  labels: string[];
}

export interface Snippet {
  id: string;
  name: string;
  shortcut: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export type EmailFolder = "inbox" | "sent" | "drafts" | "starred" | "archived" | "trash" | "all";

export interface SearchFilters {
  query: string;
  from?: string;
  to?: string;
  subject?: string;
  hasAttachment?: boolean;
  isUnread?: boolean;
  isStarred?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
  labels?: string[];
}
