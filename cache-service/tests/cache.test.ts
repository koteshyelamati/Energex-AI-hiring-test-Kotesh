import request from "supertest";
import app from "../src/index";

describe("Cache API (unit tests with mocks)", () => {
  it("returns posts from cache", async () => {
    const res = await request(app).get("/cache/posts");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("returns single post or 404", async () => {
    const res = await request(app).get("/cache/posts/1");
    expect([200, 404]).toContain(res.status);
  });
});
