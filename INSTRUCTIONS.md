# Interviewer Guide

> **Do not share this file with the candidate.** Remove it from the repo before
> sending, or keep it in a separate location.

---

## 1. Setup

The candidate opens a Codespace (or clones locally). `npm run dev` shows a blank
page. The repo has Next.js, React, and TypeScript installed — nothing else.
No components, no API routes, no data model.

**Review the phased structure below before starting.** The exercise is designed
to reveal requirements over time — do not share the full scope upfront.

---

## 2. The Prompt

Say exactly this:

> "Build a task board — like a simplified Linear or Trello. You should be able
> to create, view, update, and delete tasks, and tasks should have statuses.
> A database and api layer should support these requirements
> You have 60 minutes. You're welcome to use AI tools — how you use them is
> part of what we evaluate."

**Then stop.** Wait for them to ask questions. If they start coding immediately
without asking anything, that is a notable signal — note it.

---

## 3. Phased Exercise Structure

The exercise is broken into four phases. Each phase introduces new requirements
that build on — and interact with — the previous phase. Do **not** reveal later
phases until the candidate reaches them. This prevents a single mega-prompt
approach and tests how candidates adapt existing code to new requirements.

---

### Phase 1: Base Task Board (0–15 min)

The candidate asks clarifying questions and starts building. Use the Q&A table
in Section 4 to answer their questions — reveal requirements only when asked.

**Goal:** Basic CRUD task board with columns by status.

**Checkpoint — after basic CRUD renders:**

Say: *"Nice, that's looking good. Before we move on — walk me through how your
data flows from state to the UI."*

Listen for: Can they trace how a task goes from creation to appearing in the
right column? Do they understand the component tree they built (or that AI
built for them)?

---

### Phase 2: WIP Limit (~15 min mark)

**Trigger:** After the basic board works (tasks can be created, moved between
columns, and deleted).

Say: *"One constraint — the In Progress column should enforce a WIP limit of 3.
No more than 3 tasks in progress at once."*

**Before-coding checkpoint:**

Say: *"Before you start — how would you approach this? What should happen when a
user tries to exceed the limit?"*

Let the candidate propose the UX. Don't prescribe — for UX decisions, say
"What do you think?" These are the ambiguous decisions the candidate must make:

- What happens when a user drags a task into a full In Progress column?
- What happens when creating a new task with "In Progress" status when the
  column is at capacity?
- Should there be a visual indicator for at-capacity vs near-capacity?

**After-coding checkpoint:**

Say: *"Walk me through the key changes you made."*

Listen for: Did they implement the check in the state/data layer, or only in
the UI? If they only block drag-and-drop but not the create form, that's a bug
— note whether they catch it themselves.

---

### Phase 3: Search & Filter (~25–30 min mark)

**Trigger:** After the WIP limit works.

Say: *"Users need to be able to search tasks by title and toggle column
visibility. Can you add that?"*

**Before-coding checkpoint:**

Say: *"How will you fit this into your current architecture?"*

**Ambiguous decisions the candidate must make:**

- Does the WIP count apply to filtered/visible tasks or total tasks? (It should
  apply to **total** — the limit is about actual work in progress, not what's
  on screen. But the candidate should ask or reason about this.)
- Where does the search bar go? Above the board? Per-column?
- Does filtering persist in the URL? (Not required, but a bonus.)

**After-coding checkpoint:**

Say: *"Walk me through how data flows when you filter and then try to move a
task into a full In Progress column."*

Listen for: Do they understand the interaction between filtering and the WIP
limit? This is where subtle bugs emerge — e.g., filtering hides a task but it
still counts toward the limit, or the filter mutates the source array.

---

### Phase 4: Polish + Discussion (40–60 min)

No new requirements. Time for:

- Polish and edge cases
- Discussion about architecture, AI usage, and tradeoffs
- Probing questions from Section 7

If they finish Phase 3 early, ask: *"If you had another hour, what would you
add?"* Then: *"Want to take a shot at one of those?"*

---

## 4. Requirements Q&A — Reveal When Asked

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
| "Does data need to persist across refreshes?" | "Yes" |
| "Should I use a database?" | "Yes" |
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
| "REST vs GraphQL?" | "Up to you" |
| "Should I use Server Components or Client Components?" | "Your call." |
| "Can I install additional packages?" | "Yes, whatever you need." |
| "Should I write tests?" | "If you have time, that'd be great. Not required." |

**Do not help with Next.js-specific questions** (how App Router works, how to
create API routes, etc.) — that's part of the evaluation. You can say:
"I'll let you figure out the framework specifics."

### WIP Limits (revealed in Phase 2)

| Question | What to say |
|---|---|
| "What should happen when the limit is hit?" | "What do you think? There are a few options." |
| "Should I prevent the drag or show an error?" | "Your call — pick what feels right and be ready to explain." |
| "Should there be a visual indicator?" | "That would be nice." |
| "Does the limit apply to visible tasks or all tasks?" | "Good question. All tasks — the limit is about actual work in progress, not what's on screen." |

### Search & Filter (revealed in Phase 3)

| Question | What to say |
|---|---|
| "Should search be real-time or require submit?" | "Real-time filtering as you type." |
| "Toggle column visibility — what does that mean?" | "Buttons or checkboxes to show/hide entire status columns." |
| "Should filters persist in the URL?" | "Nice idea. Not required, but great if you have time." |

---

## 5. Verbal Checkpoint Guide

Verbal checkpoints are how you evaluate AI collaboration depth. They prevent
candidates from blindly accepting AI output and force them to demonstrate
understanding.

### Before Each Phase

Ask how they plan to approach the work **before** they start coding. This tests
whether they think before prompting.

| Phase | What to ask |
|---|---|
| Phase 1 | Let them self-direct. Only ask questions if they ask you. |
| Phase 2 | *"Before you start — how would you approach this? What should happen when a user tries to exceed the limit?"* |
| Phase 3 | *"How will you fit this into your current architecture?"* |

### After Each Phase

Ask them to walk through what changed. This tests whether they understand the
code they (or AI) wrote.

| Phase | What to ask |
|---|---|
| Phase 1 | *"Walk me through how your data flows from state to the UI."* |
| Phase 2 | *"Walk me through the key changes you made."* |
| Phase 3 | *"Walk me through how data flows when you filter and then try to move a task into a full In Progress column."* |

### What to Listen For

**Green flags:**
- Identifies issues in AI output before being asked
- Proposes tradeoffs unprompted ("I could do X but Y is better because...")
- Modifies AI-generated code rather than accepting it wholesale
- Refers to specific parts of their code by name when explaining
- Catches the WIP-limit-in-create-form edge case without prompting
- Asks about the WIP-count-vs-filtered-count interaction in Phase 3

**Red flags:**
- Cannot explain code at verbal checkpoints ("the AI wrote that part")
- Gives vague answers ("it just updates the state")
- Cannot trace data flow through their own components
- Doesn't realize the WIP limit has multiple enforcement points
- Cannot describe how phases interact

---

## 6. What Good Implementation Looks Like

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

Clean REST routes:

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

### WIP Limit Implementation (Phase 2)

**Look for:**
- Validation at the state management / data layer, not just UI — the limit
  should be enforced whether a task is dragged, created via form, or updated
  via any code path
- Visual feedback when a column is at or near capacity (e.g., counter, color
  change, disabled state)
- Graceful error handling — not a silent failure or a crash

**Red flag:** WIP check only exists in the drag handler but not in the create
form, or only as a tooltip that doesn't actually prevent the action.

### Search & Filter Implementation (Phase 3)

**Look for:**
- Derived state — filtering should create a view of the data, not mutate the
  source array
- Debounced or throttled search (not required, but a positive signal)
- Clean separation of data layer from view layer
- WIP limit still applies to total tasks, not just visible ones

**Red flag:** Filtering mutates the source array (effectively deleting tasks),
or WIP limit breaks when filters are active.

### Phase Transition Quality

**Look for:** How cleanly they integrate new features into existing code. Do
they refactor to accommodate new requirements, or bolt features on with
duplicated logic? A strong candidate's Phase 3 code integrates naturally with
their Phase 1 and 2 code. A weak candidate has three separate, barely-connected
implementations.

---

## 7. Probing Questions

Ask these during the exercise or in the last 5–10 minutes.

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

### Phase-Specific Probes

- "How did you modify your existing code to handle the WIP limit?"
- "Why did you put the filtering logic [here] vs [there]?"
- "If the WIP limit changed from 3 to 5, how many places would you need to change?"
- "Walk me through what happens when: a user searches for 'bug', one result is
  in a full In Progress column, and they try to move another task there."

---

## 8. Common AI Failure Patterns

These are patterns to watch for in AI-generated code. Candidates who catch
these on their own demonstrate strong AI collaboration skills. Candidates who
don't catch them — or can't explain them when you point them out — demonstrate
weak collaboration skills.

| Pattern | What happens | How to spot it |
|---|---|---|
| **WIP check in UI only** | AI implements the WIP limit in the drag handler or column component, but not in the create-task form. Tasks can bypass the limit via the form. | Create a 4th "In Progress" task using the form while the column already has 3. |
| **Filter mutates source data** | AI filters the task array in place instead of creating a derived view. Searching "hides" tasks permanently. | Search for something, clear the search, and check if all tasks reappear. |
| **Duplicated state** | AI creates separate state for the search results and the board, causing them to drift out of sync. | Edit a task while a search is active and see if both views update. |
| **WIP limit as tooltip only** | AI adds a tooltip or warning but doesn't actually prevent the action. | Try to exceed the limit — does it actually stop you? |
| **Column visibility resets** | AI implements column toggles that reset whenever any other state changes (e.g., adding a task). | Hide a column, then create a new task, and check if the column reappears. |
| **WIP count ignores hidden tasks** | AI counts only visible (filtered) tasks toward the WIP limit instead of all tasks. | Hide some In Progress tasks via search, then try to add more. |

**When you spot one of these:** Don't immediately point it out. First, test it
in front of the candidate and see if they notice. If they don't, ask: "What
happens if I do [action]?" and see if they can diagnose the bug.

---

## 9. Scoring Rubric

### Requirements Gathering (15%)

| Level | Description |
|---|---|
| Strong | 4+ clarifying questions in Phase 1. Treats interviewer as a PM. Scopes work before coding. Asks about WIP and filter ambiguities in later phases. |
| Good | 2-3 relevant questions in Phase 1. Asks at least one question about WIP or filter behavior. |
| Weak | 0-1 questions. Jumps straight into code. Doesn't ask about ambiguities in any phase. |

### Technical Design (20%)

| Level | Description |
|---|---|
| Strong | Clean typed data model, RESTful API with proper status codes, thoughtful component decomposition. Types everywhere. Architecturally sound phase transitions — refactors when needed. |
| Good | Working API or state layer, reasonable components, mostly typed. New features integrate without major issues. |
| Weak | Everything in one file, no types, no clear data model. Each phase bolted on with duplicated logic. |

### Implementation Quality (20%)

| Level | Description |
|---|---|
| Strong | Full CRUD works. WIP limit enforced in all code paths. Search & filter work correctly with WIP limit. Edge cases handled. |
| Good | CRUD works. WIP limit mostly works. Search & filter functional. Minor edge case gaps. |
| Weak | Partial CRUD. WIP limit easily bypassed. Filter breaks existing functionality. |

### AI Collaboration (30%)

| Level | Description |
|---|---|
| Strong | Reviews AI output before accepting. Catches bugs (especially cross-phase interaction bugs). Modifies generated code. Explains every change at checkpoints. Makes deliberate accept/reject decisions. Prompts AI with context about existing code. |
| Good | Uses AI effectively. Can explain most generated code when asked. Occasionally catches issues. Reasonable explanations at checkpoints. |
| Weak | Pastes prompt, accepts output, can't explain at checkpoints. Doesn't adapt AI output to existing code. Re-prompts AI with full spec each phase instead of building incrementally. |

### Communication (15%)

| Level | Description |
|---|---|
| Strong | Thinks aloud. Explains decisions proactively. Strong checkpoint responses — traces data flow, identifies tradeoffs, catches issues. Asks questions throughout, not just at the start. |
| Good | Explains reasoning when asked. Generally communicative. Adequate checkpoint responses. |
| Weak | Silent unless prompted. Can't articulate why they made a choice. Vague or confused at checkpoints. |

### Bonus Signals (not required, but notable)

- Writes tests without being asked
- Adds keyboard navigation or accessibility (aria labels, focus management)
- Considers error boundaries
- URL state / deep linking (e.g., `/tasks?status=in-progress`)
- Mentions what they'd do differently with more time
- Refactors AI-generated code to be cleaner
- Catches an AI failure pattern from Section 8 unprompted

---

## 10. Pacing Guide

| Time | Phase | What to expect |
|---|---|---|
| 0–5 min | Phase 1 | Clarifying questions, planning |
| 5–15 min | Phase 1 | Basic CRUD + board rendering |
| ~15 min | Checkpoint | *"Walk me through data flow"* |
| 15–25 min | Phase 2 | WIP limit implementation |
| ~25 min | Checkpoint | *"Walk me through WIP changes"* |
| 25–40 min | Phase 3 | Search & filter implementation |
| ~40 min | Checkpoint | *"Walk me through filter + WIP interaction"* |
| 40–60 min | Phase 4 | Polish, edge cases, discussion |

**If they seem stuck at 20 minutes** with no working output, gently ask:
"What's your plan to get something rendering?" This tests whether they can
unblock themselves.

**If they finish Phase 3 early:** Ask about additional polish, tests, or
"What would you add with more time?" Then: "Want to take a shot at that?"

---

## 11. Red Flags

- Cannot get Next.js running or doesn't know how to create a page/route
- All logic in a single 300+ line file with no decomposition
- No TypeScript types / everything is `any`
- Cannot explain what their AI-generated code does when asked
- Never asks a single clarifying question
- Never verifies their work in the browser
- Ignores visibly broken features and moves on
- Copies from an external tutorial without adapting to the exercise
- Cannot answer basic questions about their own code's data flow
- Cannot explain code at verbal checkpoints
- WIP limit only works in some code paths (e.g., drag works but form doesn't check)
- Filter implementation mutates source data
- Cannot articulate how phases interact
- Re-prompts AI with full spec each phase instead of modifying existing code

Requirements Gathering
* Bad — Jumps straight into coding, asks nothing, treats the prompt as a spec
* Good — 2-3 clarifying questions upfront, asks at least one ambiguity question per later phase
* Great — Treats you like a PM throughout. Surfaces ambiguities before they become implementation decisions, not after

Technical Design
* Bad — One giant file, bare string types for status, no data model, each phase bolted on independently
* Good — Working API or state layer, reasonable component split, mostly typed
* Great — Clean union types, proper REST verbs/status codes, thoughtful decomposition, refactors existing code when new phases require it rather than layering on top

Implementation Quality
* Bad — Partial CRUD, WIP limit only blocks drag (form bypasses it), filter mutates the source array
* Good — Full CRUD works, WIP limit mostly holds, search/filter functional with minor gaps
* Great — WIP limit enforced in every code path, filter is derived state not mutation, edge cases handled, phases interact correctly

AI Collaboration (weighted highest at 30%)
* Bad — Paste full spec → accept output → can't explain it at checkpoints. Re-prompts from scratch each phase instead of building incrementally
* Good — Can explain most generated code when asked, occasionally catches issues before you point them out
* Great — Reviews output before accepting, modifies it rather than accepting wholesale, catches cross-phase bugs unprompted, prompts AI with context about existing code not just new requirements

Communication
* Bad — Silent unless asked, vague at checkpoints ("the AI wrote that"), can't trace data flow
* Good — Explains reasoning when prompted, adequate checkpoint answers
* Great — Thinks aloud, proactively flags tradeoffs, can walk data flow end-to-end at any checkpoint

