import { Client, Activity } from "./models/types";

// =============================================================
//  IN-MEMORY DATA STORE
//  This simulates a database. In production this would be
//  Postgres queries — here we use arrays for simplicity.
// =============================================================

export const clients: Client[] = [
  {
    id: 1,
    name: "Chen Family Trust",
    email: "m.chen@example.com",
    phone: "555-0101",
    advisorId: 1,
    createdAt: "2024-06-15T09:00:00Z",
    deletedAt: null,
  },
  {
    id: 2,
    name: "Okafor Retirement Plan",
    email: "a.okafor@example.com",
    phone: "555-0102",
    advisorId: 1,
    createdAt: "2024-08-22T14:30:00Z",
    deletedAt: null,
  },
  {
    id: 3,
    name: "Rivera Financial Group",
    email: "s.rivera@example.com",
    phone: "555-0103",
    advisorId: 1,
    createdAt: "2024-03-10T11:00:00Z",
    deletedAt: "2025-11-01T16:45:00Z",   // ← SOFT-DELETED
  },
  {
    id: 4,
    name: "Patel Education Fund",
    email: "r.patel@example.com",
    phone: "555-0104",
    advisorId: 1,
    createdAt: "2025-01-08T10:15:00Z",
    deletedAt: null,
  },
  {
    id: 5,
    name: "Nakamura Estate",
    email: "y.nakamura@example.com",
    phone: "555-0105",
    advisorId: 1,
    createdAt: "2025-09-03T08:00:00Z",
    deletedAt: null,
  },
];

export const activities: Activity[] = [
  // --- Chen Family Trust (id: 1) ---
  {
    id: 101,
    clientId: 1,
    type: "meeting",
    timestamp: "2026-03-04T15:00:00Z",
    subject: "Q1 Portfolio Review",
    attendees: ["M. Chen", "Advisor"],
    durationMinutes: 45,
    location: "Zoom",
  },
  {
    id: 102,
    clientId: 1,
    type: "email",
    timestamp: "2026-03-03T10:22:00Z",
    subject: "Re: Tax Document Request",
    direction: "inbound",
    snippet: "Attached are the 1099 forms you requested for...",
  },
  {
    id: 103,
    clientId: 1,
    type: "note",
    timestamp: "2026-03-01T09:00:00Z",
    title: "Risk tolerance discussion",
    body: "Client expressed interest in shifting to more conservative allocation after recent market volatility.",
    isPrivate: false,
  },

  // --- Okafor Retirement Plan (id: 2) ---
  {
    id: 201,
    clientId: 2,
    type: "meeting",
    timestamp: "2026-03-04T11:00:00Z",
    subject: "Annual Retirement Planning",
    attendees: ["A. Okafor", "Spouse", "Advisor"],
    durationMinutes: 60,
    location: "Office - Room B",
  },
  {
    id: 202,
    clientId: 2,
    type: "email",
    timestamp: "2026-03-02T16:45:00Z",
    subject: "401(k) Rollover Options",
    direction: "outbound",
    snippet: "Hi Amara, here are the three rollover options we discussed...",
  },

  // --- Rivera Financial Group (id: 3, DELETED CLIENT) ---
  {
    id: 301,
    clientId: 3,
    type: "meeting",
    timestamp: "2025-10-15T14:00:00Z",
    subject: "Final Review Meeting",
    attendees: ["S. Rivera", "Legal Team", "Advisor"],
    durationMinutes: 90,
    location: "Conference Room A",
  },
  {
    id: 302,
    clientId: 3,
    type: "note",
    timestamp: "2025-10-20T09:30:00Z",
    title: "Account closure notes",
    body: "Client transitioning assets to another firm. All paperwork completed.",
    isPrivate: true,
  },

  // --- Patel Education Fund (id: 4) — NO ACTIVITIES ---
  //    (deliberately empty — tests empty state handling)

  // --- Nakamura Estate (id: 5) ---
  {
    id: 501,
    clientId: 5,
    type: "email",
    timestamp: "2026-03-04T23:58:00Z",    // ← near-midnight UTC (timezone trap)
    subject: "Estate Planning Document Updates",
    direction: "inbound",
    snippet: "Please find the updated trust documents as discussed in our...",
  },
  {
    id: 502,
    clientId: 5,
    type: "meeting",
    timestamp: "2026-03-05T00:15:00Z",    // ← just after midnight UTC (timezone trap)
    subject: "Trust Amendment Review",
    attendees: ["Y. Nakamura", "Estate Attorney", "Advisor"],
    durationMinutes: 30,
    location: "Phone",
  },
  {
    id: 503,
    clientId: 5,
    type: "note",
    timestamp: "2026-03-04T12:00:00Z",
    title: "Beneficiary update",
    body: "Client wants to add grandchild as contingent beneficiary on the irrevocable trust.",
    isPrivate: false,
  },
];

// =============================================================
//  HELPER FUNCTIONS
//  Use these to query the data store.
// =============================================================

export function getAllClients(): Client[] {
  return clients;
}

export function getActiveClients(): Client[] {
  return clients.filter((c) => c.deletedAt === null);
}

export function getClientById(id: number): Client | undefined {
  return clients.find((c) => c.id === id);
}

export function getAllActivities(): Activity[] {
  return activities;
}

export function getActivitiesByClientId(clientId: number): Activity[] {
  return activities.filter((a) => a.clientId === clientId);
}
