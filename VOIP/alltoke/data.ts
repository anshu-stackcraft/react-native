export const recentCalls = [
  { name: "Alice Johnson", type: "Incoming", time: "2 min ago", phone: "+1 202 555 0186" },
  { name: "Robert Smith", type: "Outgoing", time: "15 min ago", phone: "+1 202 555 0123" },
  { name: "Michael Brown", type: "Missed", time: "1 hour ago", phone: "+1 202 555 0421" },
];

export const contacts = [
  { name: "Alice Johnson", phone: "+1 202 555 0186", initials: "AJ" },
  { name: "Robert Smith", phone: "+1 202 555 0123", initials: "RS" },
  { name: "Emma Davis", phone: "+1 202 555 0999", initials: "ED" },
  { name: "Michael Brown", phone: "+1 202 555 0421", initials: "MB" },
];

export const chats = [
  {
    id: "1",
    name: "Alice Johnson",
    lastMessage: "Sounds good, talk soon!",
    time: "11:24 AM",
    unread: 2,
  },
  {
    id: "2",
    name: "Robert Smith",
    lastMessage: "Call me when you're free.",
    time: "Yesterday",
    unread: 0,
  },
  {
    id: "3",
    name: "Emma Davis",
    lastMessage: "Your virtual number is active.",
    time: "Mar 20",
    unread: 1,
  },
];

export const quickActions = [
  { title: "Dial", subtitle: "Make a call fast", route: "dialer" },
  { title: "Buy number", subtitle: "Get a new virtual number", route: "billing/buy-number" },
  { title: "Wallet", subtitle: "Top up your balance", route: "wallet" },
];

export const homeFeatures = [
  { title: "Call history", subtitle: "Review recent calls", route: "calls/history" },
  { title: "Add contact", subtitle: "Save a new contact", route: "contacts/add-contact" },
  { title: "Chat options", subtitle: "Open secure chat settings", route: "messages/chat-options" },
  { title: "Settings", subtitle: "Manage your app preferences", route: "settings" },
];
