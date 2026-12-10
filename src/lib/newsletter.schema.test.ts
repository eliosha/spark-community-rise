import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { subscribeSchema } from "./newsletter.schema";

describe("newsletter signup validation", () => {
  test("accepts signup from Donate", () => {
    assert.equal(subscribeSchema.parse({ email: "supporter@example.org", source: "donate" }).source, "donate");
  });
  test("accepts signup from Get Involved", () => {
    assert.equal(subscribeSchema.parse({ email: "supporter@example.org", source: "get-involved" }).source, "get-involved");
  });
  test("rejects invalid email", () => {
    assert.equal(subscribeSchema.safeParse({ email: "not-an-email", source: "donate" }).success, false);
  });
  test("normalizes email to avoid duplicate mixed-case signups", () => {
    assert.equal(subscribeSchema.parse({ email: " Supporter@Example.org ", source: "donate" }).email, "supporter@example.org");
  });
});