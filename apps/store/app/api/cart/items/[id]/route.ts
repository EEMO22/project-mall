import { NextResponse } from "next/server";
import { z } from "zod";
import { patchCartItem, removeCartItem } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

const schema = z.object({
  quantity: z.number().int().positive()
});

interface Params {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: Params) {
  // Quantity patch keeps one endpoint for client-side optimistic cart updates.
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { id } = await params;
  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  const item = await patchCartItem(user.id, id, parsed.data.quantity);
  return NextResponse.json(item);
}

export async function DELETE(_: Request, { params }: Params) {
  const { id } = await params;

  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  await removeCartItem(user.id, id);
  return new NextResponse(null, { status: 204 });
}

