import { NextResponse } from "next/server";
import { z } from "zod";
import { rejectProductByAdmin } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

const rejectSchema = z.object({
  reason: z.string().min(2).max(500).optional()
});

interface Params {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: Params) {
  // Reject path captures operator reason to support moderation audits and seller feedback.
  const parsed = rejectSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const user = await getRequestUser();
  assertRole(user, ["ADMIN"]);

  const { id } = await params;
  const product = await rejectProductByAdmin(id, user.id, parsed.data.reason);

  return NextResponse.json(product);
}

