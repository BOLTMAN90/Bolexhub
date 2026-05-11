import { describe, expect, it, vi } from "vitest";

const { createSupabaseServerClientMock } = vi.hoisted(() => ({
  createSupabaseServerClientMock: vi.fn(),
}));

vi.mock("@/infrastructure/supabase/server", () => ({
  createSupabaseServerClient: createSupabaseServerClientMock,
}));

import { POST } from "@/app/api/cart/merge/route";

describe("POST /api/cart/merge", () => {
  it("returns 401 when user is not authenticated", async () => {
    createSupabaseServerClientMock.mockResolvedValueOnce({
      auth: {
        getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
      },
    });

    const response = await POST(
      new Request("http://localhost/api/cart/merge", {
        method: "POST",
        body: JSON.stringify({ items: [] }),
      }),
    );
    const body = (await response.json()) as { error: string };

    expect(response.status).toBe(401);
    expect(body.error).toBe("Unauthorized");
  });

  it("upserts rows for authenticated user", async () => {
    const upsert = vi.fn().mockResolvedValue({ error: null });

    createSupabaseServerClientMock.mockResolvedValueOnce({
      auth: {
        getUser: vi.fn().mockResolvedValue({
          data: { user: { id: "user-1" } },
        }),
      },
      from: vi.fn().mockReturnValue({ upsert }),
    });

    const response = await POST(
      new Request("http://localhost/api/cart/merge", {
        method: "POST",
        body: JSON.stringify({
          items: [
            {
              id: "product-1",
              name: "P1",
              price: 20,
              image_url: "/p1.jpg",
              quantity: 2,
            },
          ],
        }),
      }),
    );
    const body = (await response.json()) as { merged: boolean; count: number };

    expect(response.status).toBe(200);
    expect(body).toEqual({ merged: true, count: 1 });
    expect(upsert).toHaveBeenCalledOnce();
  });
});
