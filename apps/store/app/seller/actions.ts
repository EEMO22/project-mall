"use server";

import { revalidatePath } from "next/cache";
import { createProductDraft, submitProductForReview } from "@project-mall/db";
import { getRequestUser, assertRole } from "@/lib/session";

export async function createProductAction(formData: FormData) {
  // Input parsing is explicit so malformed payloads fail before touching persistence.
  const title = String(formData.get("title") ?? "");
  const descriptionHtml = String(formData.get("descriptionHtml") ?? "");
  const priceKrw = Number(formData.get("priceKrw") ?? 0);
  const stock = Number(formData.get("stock") ?? 0);
  const rawImage = String(formData.get("imageUrl") ?? "");

  const user = await getRequestUser();
  assertRole(user, ["SELLER", "ADMIN"]);

  await createProductDraft({
    sellerId: user.id,
    title,
    descriptionHtml,
    priceKrw,
    stock,
    imageUrls: rawImage ? [rawImage] : []
  });

  // Seller list should reflect draft create immediately after write completes.
  revalidatePath("/seller");
}

export async function submitProductAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");

  const user = await getRequestUser();
  assertRole(user, ["SELLER", "ADMIN"]);

  await submitProductForReview(productId, user.id);

  revalidatePath("/seller");
}

