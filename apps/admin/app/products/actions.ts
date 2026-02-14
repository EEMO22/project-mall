"use server";

import { revalidatePath } from "next/cache";
import { approveProductByAdmin, rejectProductByAdmin } from "@project-mall/db";
import { auth } from "@/auth";

async function requireAdminId() {
  const session = await auth();

  if (!session?.user?.id || session.user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  return session.user.id;
}

export async function approveProductAction(formData: FormData) {
  // This action is an explicit moderation boundary and must never run for non-admin sessions.
  const productId = String(formData.get("productId") ?? "");
  const adminId = await requireAdminId();

  await approveProductByAdmin(productId, adminId);

  revalidatePath("/");
  revalidatePath("/products");
}

export async function rejectProductAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const reason = String(formData.get("reason") ?? "");
  const adminId = await requireAdminId();

  await rejectProductByAdmin(productId, adminId, reason || undefined);

  revalidatePath("/");
  revalidatePath("/products");
}
