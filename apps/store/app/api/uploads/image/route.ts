import { NextResponse } from "next/server";
import { z } from "zod";
import { assertRole, getRequestUser } from "@/lib/session";
import { uploadProductImage } from "@/lib/cloudinary";

const schema = z.object({
  imageData: z.string().min(10)
});

export async function POST(request: Request) {
  // Upload route is seller-scoped to prevent anonymous free-tier abuse.
  const user = await getRequestUser();
  assertRole(user, ["SELLER", "ADMIN"]);

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const image = await uploadProductImage(parsed.data.imageData);
  return NextResponse.json(image, { status: 201 });
}

