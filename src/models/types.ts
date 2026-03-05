export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  advisorId: number;
  createdAt: string;    // ISO 8601
  deletedAt: string | null;
}

export type ActivityType = "meeting" | "email" | "note";

interface BaseActivity {
  id: number;
  clientId: number;
  type: ActivityType;
  timestamp: string;    // ISO 8601
}

export interface MeetingActivity extends BaseActivity {
  type: "meeting";
  subject: string;
  attendees: string[];
  durationMinutes: number;
  location: string;
}

export interface EmailActivity extends BaseActivity {
  type: "email";
  subject: string;
  direction: "inbound" | "outbound";
  snippet: string;
}

export interface NoteActivity extends BaseActivity {
  type: "note";
  title: string;
  body: string;
  isPrivate: boolean;
}

export type Activity = MeetingActivity | EmailActivity | NoteActivity;
