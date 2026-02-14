import { NextResponse } from "next/server";
import { getCartByUserId } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

export async function GET() {
  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  const cart = await getCartByUserId(user.id);

  return NextResponse.json(cart);
}

