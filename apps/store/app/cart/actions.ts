"use server";

import { revalidatePath } from "next/cache";
import { getRequestUser, assertRole } from "@/lib/session";
import { upsertCartItem } from "@project-mall/db";

export async function addCartItemAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const quantity = Number(formData.get("quantity") ?? 1);

  const user = await getRequestUser();
  assertRole(user, ["BUYER", "SELLER", "ADMIN"]);

  await upsertCartItem(user.id, productId, quantity);

  revalidatePath("/cart");
}

