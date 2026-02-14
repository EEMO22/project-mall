import { NextResponse } from "next/server";
import { listOrdersByUserId } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

export async function GET() {
  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  const orders = await listOrdersByUserId(user.id);

  return NextResponse.json(orders);
}

