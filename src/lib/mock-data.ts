import type { Thread, Email, Contact, Snippet } from "@/types/email";

const contacts: Contact[] = [
  { name: "Alex Chen", email: "alex@startup.io" },
  { name: "Sarah Miller", email: "sarah.miller@acme.com" },
  { name: "David Park", email: "david@designstudio.co" },
  { name: "Emma Wilson", email: "emma@techcorp.com" },
  { name: "James Liu", email: "james.liu@venture.vc" },
  { name: "Olivia Brown", email: "olivia@marketing.io" },
  { name: "Michael Scott", email: "michael@dundermifflin.com" },
  { name: "Rachel Green", email: "rachel@fashion.co" },
  { name: "John Smith", email: "john.smith@enterprise.com" },
  { name: "Lisa Wang", email: "lisa@fintech.io" },
];

const me: Contact = { name: "You", email: "me@example.com" };

const sampleAttachments = [
  { id: "att-1", name: "Term_Sheet_v3.pdf", size: 245000, type: "application/pdf", url: "#" },
  { id: "att-2", name: "Financial_Model.xlsx", size: 1250000, type: "application/vnd.ms-excel", url: "#" },
  { id: "att-3", name: "Product_Mockup.png", size: 890000, type: "image/png", url: "#" },
  { id: "att-4", name: "Design_System.fig", size: 3200000, type: "application/octet-stream", url: "#" },
];

function createEmail(
  id: string,
  threadId: string,
  from: Contact,
  to: Contact[],
  subject: string,
  body: string,
  daysAgo: number,
  read: boolean = true,
  attachments: typeof sampleAttachments = []
): Email {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(Math.floor(Math.random() * 12) + 8, Math.floor(Math.random() * 60));

  return {
    id,
    threadId,
    from,
    to,
    subject,
    body,
    bodyHtml: `<p>${body.replace(/\n/g, "</p><p>")}</p>`,
    snippet: body.slice(0, 120) + (body.length > 120 ? "..." : ""),
    date,
    read,
    starred: false,
    archived: false,
    trashed: false,
    labels: [],
    attachments,
    isSent: from.email === "me@example.com",
    tracking: from.email === "me@example.com" ? {
      opens: Math.floor(Math.random() * 5),
      firstOpenedAt: Math.random() > 0.3 ? new Date(Date.now() - Math.random() * 86400000) : undefined,
      delivered: true,
      deliveredAt: new Date(Date.now() - Math.random() * 86400000 * 2),
    } : undefined,
  };
}

export const mockThreads: Thread[] = [
  {
    id: "thread-1",
    subject: "Series A Term Sheet - Final Review",
    participants: [contacts[4], me],
    lastMessageDate: new Date(),
    unreadCount: 1,
    starred: true,
    archived: false,
    labels: ["important"],
    emails: [
      createEmail(
        "email-1-1",
        "thread-1",
        contacts[4],
        [me],
        "Series A Term Sheet - Final Review",
        `Hi,

I've attached the final term sheet for your Series A. We're excited to lead this round and believe in your vision.

Key terms:
- $12M raise at $48M pre-money valuation
- Standard 1x non-participating preferred
- Board seat for lead investor
- Pro-rata rights for all investors

Please review with your legal team and let's schedule a call for tomorrow to discuss any questions.

Looking forward to partnering with you.

Best,
James`,
        0,
        false,
        [sampleAttachments[0], sampleAttachments[1]]
      ),
    ],
  },
  {
    id: "thread-2",
    subject: "Re: Q4 Product Roadmap",
    participants: [contacts[0], contacts[3], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 2,
    starred: false,
    archived: false,
    labels: ["product"],
    emails: [
      createEmail(
        "email-2-1",
        "thread-2",
        me,
        [contacts[0], contacts[3]],
        "Q4 Product Roadmap",
        `Team,

Let's align on our Q4 priorities. I'm thinking we should focus on:

1. AI-powered search (2 weeks)
2. Mobile app v2 (4 weeks)
3. Enterprise SSO (2 weeks)

Thoughts?`,
        2,
        true
      ),
      createEmail(
        "email-2-2",
        "thread-2",
        contacts[0],
        [me, contacts[3]],
        "Re: Q4 Product Roadmap",
        `I agree with the priorities. For AI search, we should consider using the new embedding models - they've gotten significantly better.

For mobile v2, I'd suggest we also include offline mode. It's been the #1 feature request.`,
        1,
        true
      ),
      createEmail(
        "email-2-3",
        "thread-2",
        contacts[3],
        [me, contacts[0]],
        "Re: Q4 Product Roadmap",
        `Great suggestions, Alex. I can spec out the offline mode this week.

Also, should we consider hiring another iOS engineer? Our current timeline is tight.`,
        0,
        false
      ),
    ],
  },
  {
    id: "thread-3",
    subject: "Design System Updates",
    participants: [contacts[2], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unreadCount: 0,
    starred: false,
    archived: false,
    labels: ["design"],
    emails: [
      createEmail(
        "email-3-1",
        "thread-3",
        contacts[2],
        [me],
        "Design System Updates",
        `Hey!

I've finished the design system updates we discussed. Here's what's new:

- Updated color palette with better accessibility
- New icon set (outlined style)
- Refined spacing scale
- Dark mode improvements

The Figma file is ready for engineering review. Let me know when you'd like to sync!

- David`,
        0,
        true
      ),
    ],
  },
  {
    id: "thread-4",
    subject: "Weekly Marketing Sync Notes",
    participants: [contacts[5], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 5),
    unreadCount: 0,
    starred: false,
    archived: false,
    labels: ["marketing"],
    emails: [
      createEmail(
        "email-4-1",
        "thread-4",
        contacts[5],
        [me],
        "Weekly Marketing Sync Notes",
        `Hi,

Notes from today's sync:

1. Blog post on AI features going live Thursday
2. Product Hunt launch scheduled for next Tuesday
3. Enterprise case study with Acme Corp in progress
4. Social media calendar approved for Q4

Let me know if you need anything else!

Olivia`,
        0,
        true
      ),
    ],
  },
  {
    id: "thread-5",
    subject: "Candidate Interview - Senior Engineer",
    participants: [contacts[8], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unreadCount: 0,
    starred: true,
    archived: false,
    labels: ["hiring"],
    emails: [
      createEmail(
        "email-5-1",
        "thread-5",
        contacts[8],
        [me],
        "Candidate Interview - Senior Engineer",
        `Hi,

I wanted to share my feedback on the senior engineer candidate we interviewed yesterday.

Strengths:
- Strong system design skills
- Great communication
- 8 years of relevant experience

Areas to probe:
- Limited experience with our tech stack
- Salary expectations slightly above budget

Overall, I'd recommend moving forward with the technical interview.

Best,
John`,
        1,
        true
      ),
    ],
  },
  {
    id: "thread-6",
    subject: "Partnership Opportunity - Integration",
    participants: [contacts[9], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 48),
    unreadCount: 0,
    starred: false,
    archived: false,
    labels: ["partnerships"],
    emails: [
      createEmail(
        "email-6-1",
        "thread-6",
        contacts[9],
        [me],
        "Partnership Opportunity - Integration",
        `Hello,

I'm Lisa from FinTech.io. We've been impressed with your product and would love to explore an integration partnership.

Our platform processes 10M+ transactions monthly, and our users have been asking for your functionality.

Would you be open to a call next week to discuss?

Best regards,
Lisa Wang
Head of Partnerships
FinTech.io`,
        2,
        true
      ),
    ],
  },
  {
    id: "thread-7",
    subject: "Team Offsite Planning",
    participants: [contacts[1], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 72),
    unreadCount: 0,
    starred: false,
    archived: false,
    labels: [],
    emails: [
      createEmail(
        "email-7-1",
        "thread-7",
        contacts[1],
        [me],
        "Team Offsite Planning",
        `Hey,

I'm starting to plan our Q1 team offsite. A few questions:

1. Dates: Week of Jan 15 or Jan 22?
2. Location: SF or somewhere new (thinking Austin)?
3. Activities: Team building, strategy sessions, anything else?

Let me know your thoughts!

Sarah`,
        3,
        true
      ),
    ],
  },
  {
    id: "thread-8",
    subject: "Quick Question About API",
    participants: [contacts[7], me],
    lastMessageDate: new Date(Date.now() - 1000 * 60 * 60 * 96),
    unreadCount: 0,
    starred: false,
    archived: false,
    labels: ["support"],
    emails: [
      createEmail(
        "email-8-1",
        "thread-8",
        contacts[7],
        [me],
        "Quick Question About API",
        `Hi there,

Quick question - what's the rate limit on the search API? Our integration is hitting some 429 errors during peak hours.

Thanks!
Rachel`,
        4,
        true
      ),
    ],
  },
];

export const mockSnippets: Snippet[] = [
  {
    id: "snippet-1",
    name: "Meeting Request",
    shortcut: "meet",
    content: `Hi,

Would you be available for a quick call this week? I'd love to discuss [topic].

Here are some times that work for me:
- [Day] at [Time]
- [Day] at [Time]

Let me know what works best for you!

Best,`,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "snippet-2",
    name: "Thank You",
    shortcut: "ty",
    content: `Thank you so much! I really appreciate your help with this.

Best,`,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "snippet-3",
    name: "Follow Up",
    shortcut: "fu",
    content: `Hi,

Just wanted to follow up on my previous email. Please let me know if you have any questions or need any additional information.

Thanks!`,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "snippet-4",
    name: "Out of Office",
    shortcut: "ooo",
    content: `Hi,

Thanks for your email. I'm currently out of the office with limited access to email. I'll respond to your message when I return on [Date].

For urgent matters, please contact [Name] at [Email].

Best,`,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
