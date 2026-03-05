# Activity Feed Requirements

## Overview
Add an Activity Feed to the advisor dashboard that shows meetings, emails,
and notes across all clients in reverse chronological order.

## Tier 1 — Core Feed
- [ ] `GET /api/activities` returns all activities sorted newest-first
- [ ] Each activity includes the associated client's name and id
- [ ] `<ActivityFeed />` component fetches and renders the activities
- [ ] Each item shows: type label, client name, summary, relative time
- [ ] Route wired into App at /activities

## Tier 2 — Filtering & Edge Cases
- [ ] Filter by activity type via `?type=meeting|email|note`
- [ ] Filter by client via `?clientId=<id>`
- [ ] Filters combine (AND logic)
- [ ] Filter state synced to URL query string
- [ ] Deleted clients' activities display "Deleted Client" as the name
- [ ] Deleted clients excluded from client filter dropdown
- [ ] Empty state when no activities match filters

## Tier 3 — Pagination
- [ ] Cursor-based pagination on the API (`?cursor=<id>&limit=20`)
- [ ] "Load More" or infinite scroll in the UI
- [ ] Be ready to discuss tradeoffs

## Running
- `npm run dev` starts the server and frontend
- `npm test` runs the test suite (some tests fail until you implement features)
