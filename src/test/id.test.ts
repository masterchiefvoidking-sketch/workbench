import { describe, expect, it } from "vitest";
import { createId, nowIso } from "@/lib/id";

describe("id helpers", () => {
  it("creates unique ids", () => {
    const a = createId();
    const b = createId();
    expect(a).not.toBe(b);
    expect(a).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
    );
  });

  it("returns ISO timestamp", () => {
    const ts = nowIso();
    expect(() => new Date(ts)).not.toThrow();
    expect(ts).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});
