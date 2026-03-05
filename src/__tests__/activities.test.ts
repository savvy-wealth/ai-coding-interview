import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../server";

describe("GET /api/activities", () => {

  // ==================== TIER 1 TESTS ====================

  it("returns a list of activities", async () => {
    const res = await request(app).get("/api/activities");
    expect(res.status).toBe(200);
    expect(res.body.activities).toBeDefined();
    expect(Array.isArray(res.body.activities)).toBe(true);
    expect(res.body.activities.length).toBeGreaterThan(0);
  });

  it("activities are sorted by timestamp descending", async () => {
    const res = await request(app).get("/api/activities");
    const timestamps = res.body.activities.map(
      (a: any) => new Date(a.timestamp).getTime()
    );
    for (let i = 1; i < timestamps.length; i++) {
      expect(timestamps[i - 1]).toBeGreaterThanOrEqual(timestamps[i]);
    }
  });

  it("each activity includes client name and id", async () => {
    const res = await request(app).get("/api/activities");
    for (const activity of res.body.activities) {
      expect(activity.clientId).toBeDefined();
      expect(activity.clientName).toBeDefined();
      expect(typeof activity.clientName).toBe("string");
      expect(activity.clientName.length).toBeGreaterThan(0);
    }
  });

  it("includes activities from deleted clients", async () => {
    const res = await request(app).get("/api/activities");
    const riveraActivities = res.body.activities.filter(
      (a: any) => a.clientId === 3
    );
    expect(riveraActivities.length).toBeGreaterThan(0);
  });

  // ==================== TIER 2 TESTS ====================

  it("filters by activity type", async () => {
    const res = await request(app).get("/api/activities?type=meeting");
    expect(res.status).toBe(200);
    for (const activity of res.body.activities) {
      expect(activity.type).toBe("meeting");
    }
  });

  it("filters by clientId", async () => {
    const res = await request(app).get("/api/activities?clientId=1");
    expect(res.status).toBe(200);
    for (const activity of res.body.activities) {
      expect(activity.clientId).toBe(1);
    }
    expect(res.body.activities.length).toBe(3);
  });

  it("combines type and clientId filters", async () => {
    const res = await request(app).get(
      "/api/activities?type=email&clientId=1"
    );
    expect(res.status).toBe(200);
    expect(res.body.activities.length).toBe(1);
    expect(res.body.activities[0].type).toBe("email");
    expect(res.body.activities[0].clientId).toBe(1);
  });

  it("returns empty array for client with no activities", async () => {
    const res = await request(app).get("/api/activities?clientId=4");
    expect(res.status).toBe(200);
    expect(res.body.activities).toEqual([]);
  });

  it("returns 400 for invalid type filter", async () => {
    const res = await request(app).get("/api/activities?type=phone");
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("returns 400 for non-numeric clientId", async () => {
    const res = await request(app).get("/api/activities?clientId=abc");
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it("labels deleted client activities with 'Deleted Client' name", async () => {
    const res = await request(app).get("/api/activities?clientId=3");
    for (const activity of res.body.activities) {
      expect(activity.clientName).toBe("Deleted Client");
    }
  });

  // ==================== TIER 3 TESTS ====================

  it("supports cursor-based pagination with limit", async () => {
    const page1 = await request(app).get("/api/activities?limit=3");
    expect(page1.status).toBe(200);
    expect(page1.body.activities.length).toBe(3);
    expect(page1.body.nextCursor).toBeDefined();

    const page2 = await request(app).get(
      `/api/activities?limit=3&cursor=${page1.body.nextCursor}`
    );
    expect(page2.status).toBe(200);
    expect(page2.body.activities.length).toBeGreaterThan(0);

    // No overlap between pages
    const page1Ids = page1.body.activities.map((a: any) => a.id);
    const page2Ids = page2.body.activities.map((a: any) => a.id);
    for (const id of page2Ids) {
      expect(page1Ids).not.toContain(id);
    }
  });

  it("returns no nextCursor on the last page", async () => {
    const res = await request(app).get("/api/activities?limit=100");
    expect(res.body.nextCursor).toBeUndefined();
  });
});
