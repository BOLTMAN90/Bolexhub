import { NextResponse } from "next/server";

export async function POST(request: Request) {
  await request.text();
  return NextResponse.json(
    {
      error:
        "Stripe checkout has been disabled. Use /checkout/google-pay flow instead.",
    },
    { status: 410 },
  );
}
