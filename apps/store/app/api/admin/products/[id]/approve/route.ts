import { NextResponse } from "next/server";
import { approveProductByAdmin } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

interface Params {
  params: Promise<{ id: string }>;
}

export async function POST(_: Request, { params }: Params) {
  // Approval endpoint is intentionally admin-only because it controls catalog visibility.
  const user = await getRequestUser();
  assertRole(user, ["ADMIN"]);

  const { id } = await params;
  const product = await approveProductByAdmin(id, user.id);

  return NextResponse.json(product);
}

