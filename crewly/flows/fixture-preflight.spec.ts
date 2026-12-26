import { test, expect } from "@playwright/test";

test("The readiness endpoint returns the agreed JSON", async ({ request }) => {
  const result = await request.get(process.env.CREWLY_BASE_URL + "/ready.json");
  expect(result.status()).toBe(200);
  expect(await result.json()).toEqual({ ready: true });
});
