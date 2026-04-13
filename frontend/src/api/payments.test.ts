import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMockOrder, verifyMockPayment } from "./payments";

describe("payments API", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("createMockOrder posts mock gateway", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          order_id: 1,
          gateway: "mock",
          gateway_order_id: "g",
          amount: "1",
          currency: "INR",
          status: "created",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const o = await createMockOrder(5);
    expect(o.order_id).toBe(1);
    const [, init] = vi.mocked(fetch).mock.calls[0];
    expect(JSON.parse((init as RequestInit).body as string)).toEqual({ course_id: 5, gateway: "mock" });
  });

  it("verifyMockPayment posts signature payload", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ order_id: 1, status: "paid", enrolled: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );
    const v = await verifyMockPayment(1, "pay", "sig");
    expect(v.enrolled).toBe(true);
    const [, init] = vi.mocked(fetch).mock.calls[0];
    expect(JSON.parse((init as RequestInit).body as string)).toEqual({
      order_id: 1,
      gateway_payment_id: "pay",
      signature: "sig",
    });
  });
});
