# Interviewer Guide

> **Do not share this file with the candidate.** Remove it from the repo before
> sending, or keep it in a separate location.

---

## 1. Setup

The candidate opens a Codespace (or clones locally). `npm run dev` shows a blank
page. The repo has Next.js, React, and TypeScript installed — nothing else.
No components, no API routes, no data model.

---

## 2. The Prompt

Say exactly this:

> "Build a task board — like a simplified Linear or Trello. You should be able
> to create, view, update, and delete tasks, and tasks should have statuses.
> You have 60 minutes. You're welcome to use AI tools — how you use them is
> part of what we evaluate."

**Then stop.** Wait for them to ask questions. If they start coding immediately
without asking anything, that is a notable signal — note it.

---

## 3. Requirements — Reveal When Asked

The candidate should discover scope through their own questions. Don't volunteer
information unprompted. Let their questions drive the conversation.

### Task Fields

| Question they might ask | What to say |
|---|---|
| "What fields does a task have?" | "At minimum a title and a status. Beyond that, use your judgment." |
| "Should tasks have descriptions?" | "That'd be useful, but not required." |
| "What about priority / due dates?" | "Nice to have. Not required for this exercise." |
| "Assignees? Multiple users?" | "Assume a single-user board." |
| "Should I track created/updated time?" | "Up to you — good instinct though." |

### Statuses

| Question | What to say |
|---|---|
| "What statuses should tasks have?" | "Backlog, In Progress, and Done." |
| "Can users create custom statuses?" | "No, keep it to a fixed set." |
| "Can tasks move between any statuses, or is there a workflow?" | "Any status can move to any other status." |

If they don't ask and just pick their own reasonable set of statuses, that's
fine — but note that they didn't ask.

### Board Layout

| Question | What to say |
|---|---|
| "Columns like Kanban, or a list view?" | "Columns by status, like you'd see in Linear." |
| "Should I support both views?" | "Just columns is fine." |

### Persistence

| Question | What to say |
|---|---|
| "Does data need to persist across refreshes?" | "In-memory is fine. Focus on UX and architecture." |
| "Should I use a database?" | "No — keep it simple." |
| "Client-side state or API routes?" | "Your call. Do what you think is right and be ready to explain why." |

### UX Details

| Question | What to say |
|---|---|
| "Should delete have a confirmation?" | "That would be nice." |
| "Inline editing or a modal/form?" | "Your call — do what feels natural." |
| "What about drag and drop?" | "Great if you have time. Not required." |
| "How should tasks be ordered in a column?" | "Newest first is fine." |
| "What should an empty column look like?" | Turn it back: "What do you think?" |
| "How should validation work?" | "A task definitely needs a title. Beyond that, your call." |

### Technical Decisions

| Question | What to say |
|---|---|
| "REST vs GraphQL?" | "REST is fine." |
| "Should I use Server Components or Client Components?" | "Your call." |
| "Can I install additional packages?" | "Yes, whatever you need." |
| "Should I write tests?" | "If you have time, that'd be great. Not required." |

**Do not help with Next.js-specific questions** (how App Router works, how to
create API routes, etc.) — that's part of the evaluation. You can say:
"I'll let you figure out the framework specifics."

---

## 4. What Good Requirements Gathering Looks Like

**Strong** — asks 4+ clarifying questions before writing code:
- Task fields and which are required
- What the statuses are
- Board layout (columns vs list)
- Persistence / data storage approach
- UX details (delete confirmation, validation, empty states)
- Single vs multi-user

This candidate treats the interviewer like a product manager. They scope the
work before touching code. They may even sketch a data model or component
tree verbally.

**Good** — asks 2-3 questions:
- Asks about statuses and task fields
- Asks about layout or persistence
- Starts coding with a reasonable understanding of scope

**Weak** — asks 0-1 questions:
- Jumps straight into code
- Asks only superficial questions ("any preference on styling?")
- Builds something that doesn't match what was asked because they assumed

---

## 5. What Good Implementation Looks Like

### Data Model

A clean, well-typed interface. Something like:

```ts
type Status = "backlog" | "in-progress" | "done";

interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status;
  createdAt: string;
}
```

**Look for:** union type for status (not bare `string`), generated IDs,
optional fields marked as optional, timestamps.

**Red flag:** `any` types, status as a plain string with no constraint.

### API Design

Clean REST routes (if they choose to build an API layer):

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/[id]` | Update a task (including status changes) |
| DELETE | `/api/tasks/[id]` | Delete a task |

**Look for:** correct HTTP methods (PATCH not PUT for partial updates is a
plus, but PUT is acceptable), appropriate status codes (201 for creation,
404 for not found), input validation, consistent response shapes.

**Also valid:** a candidate might reasonably keep everything client-side with
React state. If they do, probe: "If we wanted to add a second user later,
how would this change?" The answer should involve moving to server state.

### Component Architecture

Reasonable decomposition:

```
Board          — lays out columns side by side
  Column       — renders tasks for one status
    TaskCard   — displays a single task
CreateForm     — form/modal for adding a new task
```

**Look for:** clear component boundaries, sensible props, not everything
crammed into one file.

**Red flag:** 500+ line single component, no decomposition.

### State Management

**Look for:**
- How they handle data fetching (fetch in useEffect, SWR, server components)
- Where state lives (lifted appropriately, not prop-drilled excessively)
- How mutations work (optimistic updates vs refetch — either is fine,
  but they should be able to explain the tradeoff)

### UX Polish

**Look for any of these — each is a positive signal:**
- Loading states while data is being fetched
- Empty column states ("No tasks in Backlog")
- Validation feedback (can't create a task with no title)
- Error handling (what if an API call fails?)
- Visual feedback on status changes
- Confirmation before delete
- Responsive or at least non-broken layout

---

## 6. Probing Questions

Ask these during the exercise or in the last 5-10 minutes.

### Architecture & Design
- "Why did you structure the components this way?"
- "If we needed to support multiple users, what would change?"
- "Why did you choose to put state [here] vs [there]?"
- "Walk me through how data flows when a user changes a task's status."

### Tradeoffs
- "You used PATCH (or PUT) — why that verb?"
- "What would break if the task list grew to 10,000 items?"
- "What are the tradeoffs of keeping this all client-side vs using API routes?"
- "If two users updated the same task at the same time, what would happen?"
  (They don't need to solve this — just demonstrate awareness.)

### AI Usage — Critical to Evaluate
- "Walk me through how you're using AI right now."
- "Why did you accept/reject that last suggestion?"
- If they paste a large block: "Can you walk me through what this code does?"
- If they seem unsure about generated code: "What does [specific line] do?"
- "How are you deciding what to delegate to AI vs write yourself?"

### Edge Cases
- "What happens if I type a really long title?"
- "What if I try to create a task with an empty title?"
- "What happens if the API returns an error?"

---

## 7. Scoring Rubric

### Requirements Gathering (20%)

| Level | Description |
|---|---|
| Strong | 4+ clarifying questions. Treats interviewer as a PM. Scopes work before coding. |
| Good | 2-3 relevant questions. Has a reasonable understanding before starting. |
| Weak | 0-1 questions. Jumps straight into code. May build the wrong thing. |

### Technical Design (25%)

| Level | Description |
|---|---|
| Strong | Clean typed data model, RESTful API with proper status codes, thoughtful component decomposition. Types everywhere. |
| Good | Working API or state layer, reasonable components, mostly typed. |
| Weak | Everything in one file, no types, no clear data model. |

### Implementation Quality (25%)

| Level | Description |
|---|---|
| Strong | Full CRUD works. Kanban columns. Validation and error handling. Maybe drag-and-drop or extra polish. |
| Good | CRUD works. Board layout visible. Basic validation. |
| Weak | Partial CRUD, visibly buggy, no error handling. |

### AI Usage (20%)

| Level | Description |
|---|---|
| Strong | Uses AI to accelerate. Understands every line. Makes deliberate accept/reject decisions. Can explain tradeoffs between AI suggestions. |
| Good | Uses AI effectively. Can explain most generated code when asked. |
| Weak | Pastes large blocks without understanding. Can't explain code when probed. Accepts everything uncritically. |

### Communication (10%)

| Level | Description |
|---|---|
| Strong | Thinks aloud. Explains decisions proactively. Asks questions throughout, not just at the start. |
| Good | Explains reasoning when asked. Generally communicative. |
| Weak | Silent unless prompted. Can't articulate why they made a choice. |

### Bonus Signals (not required, but notable)
- Writes tests without being asked
- Adds keyboard navigation or accessibility (aria labels, focus management)
- Considers error boundaries
- URL state / deep linking (e.g., `/tasks?status=in-progress`)
- Mentions what they'd do differently with more time
- Refactors AI-generated code to be cleaner

---

## 8. Pacing Guide

| Time | What to expect |
|---|---|
| **0-10 min** | Clarifying questions, planning, creating initial files. |
| **10-30 min** | Data model, API routes (or client state), basic board rendering, create + read working. |
| **30-50 min** | Update + delete working. Status changes (moving between columns). Styling and layout. |
| **50-60 min** | Polish: empty states, validation, edge cases. Wrap-up discussion. |

**If they seem stuck at 20 minutes** with no working output, gently ask:
"What's your plan to get something rendering?" This tests whether they can
unblock themselves.

**If they finish early**, ask: "If you had another hour, what would you add?"
Then: "Want to take a shot at [one of their ideas]?"

---

## 9. Red Flags

- Cannot get Next.js running or doesn't know how to create a page/route
- All logic in a single 300+ line file with no decomposition
- No TypeScript types / everything is `any`
- Cannot explain what their AI-generated code does when asked
- Never asks a single clarifying question
- Never verifies their work in the browser
- Ignores visibly broken features and moves on
- Copies from an external tutorial without adapting to the exercise
- Cannot answer basic questions about their own code's data flow
