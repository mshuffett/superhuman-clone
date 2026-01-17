import { create } from "zustand";
import type { Email, Thread, Snippet, EmailFolder, SearchFilters } from "@/types/email";
import { mockThreads, mockSnippets } from "@/lib/mock-data";

type SplitInboxTab = "important" | "other" | "all";

interface EmailState {
  threads: Thread[];
  selectedThreadId: string | null;
  selectedEmailId: string | null;
  currentFolder: EmailFolder;
  splitInboxTab: SplitInboxTab;
  searchFilters: SearchFilters;
  snippets: Snippet[];
  isComposing: boolean;
  isSearching: boolean;
  isCommandPaletteOpen: boolean;
  isSettingsOpen: boolean;
  isHelpOpen: boolean;
  replyingTo: Email | null;
  forwardingEmail: Email | null;

  // Actions
  selectThread: (threadId: string | null) => void;
  selectEmail: (emailId: string | null) => void;
  setFolder: (folder: EmailFolder) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  clearSearch: () => void;
  markAsRead: (emailId: string) => void;
  markAsUnread: (emailId: string) => void;
  toggleStar: (threadId: string) => void;
  archiveThread: (threadId: string) => () => void;
  trashThread: (threadId: string) => () => void;
  setComposing: (isComposing: boolean) => void;
  setSearching: (isSearching: boolean) => void;
  setCommandPaletteOpen: (isOpen: boolean) => void;
  setSettingsOpen: (isOpen: boolean) => void;
  setHelpOpen: (isOpen: boolean) => void;
  setSplitInboxTab: (tab: SplitInboxTab) => void;
  setReplyingTo: (email: Email | null) => void;
  setForwardingEmail: (email: Email | null) => void;
  moveToNext: () => void;
  moveToPrevious: () => void;
  getFilteredThreads: () => Thread[];
}

export const useEmailStore = create<EmailState>((set, get) => ({
  threads: mockThreads,
  selectedThreadId: mockThreads[0]?.id ?? null,
  selectedEmailId: null,
  currentFolder: "inbox",
  splitInboxTab: "all",
  searchFilters: { query: "" },
  snippets: mockSnippets,
  isComposing: false,
  isSearching: false,
  isCommandPaletteOpen: false,
  isSettingsOpen: false,
  isHelpOpen: false,
  replyingTo: null,
  forwardingEmail: null,

  selectThread: (threadId) => {
    set({ selectedThreadId: threadId, selectedEmailId: null });
    if (threadId) {
      const thread = get().threads.find((t) => t.id === threadId);
      if (thread && thread.unreadCount > 0) {
        const latestUnread = thread.emails.find((e) => !e.read);
        if (latestUnread) {
          get().markAsRead(latestUnread.id);
        }
      }
    }
  },

  selectEmail: (emailId) => set({ selectedEmailId: emailId }),

  setFolder: (folder) => set({ currentFolder: folder, selectedThreadId: null }),

  setSearchFilters: (filters) =>
    set((state) => ({
      searchFilters: { ...state.searchFilters, ...filters },
    })),

  clearSearch: () => set({ searchFilters: { query: "" }, isSearching: false }),

  markAsRead: (emailId) =>
    set((state) => ({
      threads: state.threads.map((thread) => ({
        ...thread,
        emails: thread.emails.map((email) =>
          email.id === emailId ? { ...email, read: true } : email
        ),
        unreadCount:
          thread.emails.find((e) => e.id === emailId) && !thread.emails.find((e) => e.id === emailId)?.read
            ? thread.unreadCount - 1
            : thread.unreadCount,
      })),
    })),

  markAsUnread: (emailId) =>
    set((state) => ({
      threads: state.threads.map((thread) => ({
        ...thread,
        emails: thread.emails.map((email) =>
          email.id === emailId ? { ...email, read: false } : email
        ),
        unreadCount:
          thread.emails.find((e) => e.id === emailId) && thread.emails.find((e) => e.id === emailId)?.read
            ? thread.unreadCount + 1
            : thread.unreadCount,
      })),
    })),

  toggleStar: (threadId) =>
    set((state) => ({
      threads: state.threads.map((thread) =>
        thread.id === threadId ? { ...thread, starred: !thread.starred } : thread
      ),
    })),

  archiveThread: (threadId) => {
    const thread = get().threads.find((t) => t.id === threadId);
    const wasArchived = thread?.archived ?? false;

    set((state) => ({
      threads: state.threads.map((thread) =>
        thread.id === threadId ? { ...thread, archived: true } : thread
      ),
    }));
    get().moveToNext();

    // Return undo function
    return () => {
      set((state) => ({
        threads: state.threads.map((thread) =>
          thread.id === threadId ? { ...thread, archived: wasArchived } : thread
        ),
      }));
    };
  },

  trashThread: (threadId) => {
    const thread = get().threads.find((t) => t.id === threadId);
    const emailStates = thread?.emails.map((e) => ({ id: e.id, trashed: e.trashed })) ?? [];

    set((state) => ({
      threads: state.threads.map((thread) =>
        thread.id === threadId
          ? { ...thread, emails: thread.emails.map((e) => ({ ...e, trashed: true })) }
          : thread
      ),
    }));
    get().moveToNext();

    // Return undo function
    return () => {
      set((state) => ({
        threads: state.threads.map((thread) =>
          thread.id === threadId
            ? {
                ...thread,
                emails: thread.emails.map((e) => {
                  const prev = emailStates.find((s) => s.id === e.id);
                  return prev ? { ...e, trashed: prev.trashed } : e;
                }),
              }
            : thread
        ),
      }));
    };
  },

  setComposing: (isComposing) => set({ isComposing }),
  setSearching: (isSearching) => set({ isSearching }),
  setCommandPaletteOpen: (isOpen) => set({ isCommandPaletteOpen: isOpen }),
  setSettingsOpen: (isOpen) => set({ isSettingsOpen: isOpen }),
  setHelpOpen: (isOpen) => set({ isHelpOpen: isOpen }),
  setSplitInboxTab: (tab) => set({ splitInboxTab: tab }),
  setReplyingTo: (email) => set({ replyingTo: email, isComposing: !!email }),
  setForwardingEmail: (email) => set({ forwardingEmail: email, isComposing: !!email }),

  moveToNext: () => {
    const { selectedThreadId, threads, currentFolder } = get();
    const filtered = get().getFilteredThreads();
    const currentIndex = filtered.findIndex((t) => t.id === selectedThreadId);
    if (currentIndex < filtered.length - 1) {
      set({ selectedThreadId: filtered[currentIndex + 1].id });
    }
  },

  moveToPrevious: () => {
    const { selectedThreadId } = get();
    const filtered = get().getFilteredThreads();
    const currentIndex = filtered.findIndex((t) => t.id === selectedThreadId);
    if (currentIndex > 0) {
      set({ selectedThreadId: filtered[currentIndex - 1].id });
    }
  },

  getFilteredThreads: () => {
    const { threads, currentFolder, splitInboxTab, searchFilters } = get();
    let filtered = threads;

    // Filter by folder
    switch (currentFolder) {
      case "inbox":
        filtered = filtered.filter((t) => !t.archived && !t.emails.some((e) => e.trashed));
        break;
      case "starred":
        filtered = filtered.filter((t) => t.starred);
        break;
      case "archived":
        filtered = filtered.filter((t) => t.archived);
        break;
      case "trash":
        filtered = filtered.filter((t) => t.emails.some((e) => e.trashed));
        break;
      case "sent":
        // For demo, show all
        break;
      case "drafts":
        filtered = [];
        break;
      case "all":
        break;
    }

    // Filter by split inbox tab (only for inbox)
    if (currentFolder === "inbox" && splitInboxTab !== "all") {
      const isImportant = (t: Thread) =>
        t.starred || t.labels.includes("important") || t.unreadCount > 0;

      if (splitInboxTab === "important") {
        filtered = filtered.filter(isImportant);
      } else if (splitInboxTab === "other") {
        filtered = filtered.filter((t) => !isImportant(t));
      }
    }

    // Filter by search
    if (searchFilters.query) {
      const query = searchFilters.query.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.subject.toLowerCase().includes(query) ||
          t.participants.some((p) => p.name.toLowerCase().includes(query) || p.email.toLowerCase().includes(query)) ||
          t.emails.some((e) => e.body.toLowerCase().includes(query))
      );
    }

    return filtered;
  },
}));
