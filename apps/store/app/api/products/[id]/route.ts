import { NextResponse } from "next/server";
import { z } from "zod";
import { updateProductDraft } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

const updateSchema = z.object({
  title: z.string().min(2),
  descriptionHtml: z.string().min(10),
  priceKrw: z.number().int().positive(),
  stock: z.number().int().nonnegative(),
  imageUrls: z.array(z.string().url()).min(1)
});

interface Params {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: Params) {
  // Ownership is checked inside repository and role is checked here to preserve defense in depth.
  const parsed = updateSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { id } = await params;
  const user = await getRequestUser();
  assertRole(user, ["SELLER", "ADMIN"]);

  const product = await updateProductDraft(id, user.id, {
    sellerId: user.id,
    ...parsed.data
  });

  return NextResponse.json(product);
}

