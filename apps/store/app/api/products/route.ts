import { NextResponse } from "next/server";
import { z } from "zod";
import { createProductDraft, listApprovedProducts } from "@project-mall/db";
import { assertRole, getRequestUser } from "@/lib/session";

const createSchema = z.object({
  title: z.string().min(2),
  descriptionHtml: z.string().min(10),
  priceKrw: z.number().int().positive(),
  stock: z.number().int().nonnegative(),
  imageUrls: z.array(z.string().url()).min(1)
});

export async function GET() {
  const products = await listApprovedProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  // Validate input before repository calls to avoid partial writes and noisy DB errors.
  const parsed = createSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const user = await getRequestUser();
  assertRole(user, ["SELLER", "ADMIN"]);

  const product = await createProductDraft({
    sellerId: user.id,
    ...parsed.data
  });

  return NextResponse.json(product, { status: 201 });
}

