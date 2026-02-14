import { NextResponse } from "next/server";
import { checkoutCartMock } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";
import { sendMockOrderReceipt } from "@/lib/mailer";

export async function POST() {
  // Checkout uses one transactional repository call so order and payment remain in sync.
  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  const order = await checkoutCartMock(user.id);

  // Email delivery should never block successful checkout completion.
  try {
    await sendMockOrderReceipt({
      to: user.email,
      orderId: order.id,
      totalKrw: order.totalKrw
    });
  } catch (error) {
    console.warn("Mock order receipt failed:", error);
  }

  return NextResponse.json(order, { status: 201 });
}

