import { NextResponse } from "next/server";
import { z } from "zod";
import { upsertCartItem } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

const schema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive()
});

export async function POST(request: Request) {
  // Input and role checks happen before persistence to keep cart writes deterministic.
  const parsed = schema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  const item = await upsertCartItem(user.id, parsed.data.productId, parsed.data.quantity);

  return NextResponse.json(item, { status: 201 });
}

