import bcrypt from "bcryptjs";
import { ensureUserWithRoles, createProductDraft, submitProductForReview, approveProductByAdmin, prisma } from "./index";

async function main() {
  const adminPassword = process.env.DEMO_ADMIN_PASSWORD ?? "admin1234";
  const sellerPassword = process.env.DEMO_SELLER_PASSWORD ?? "seller1234";
  const buyerPassword = process.env.DEMO_BUYER_PASSWORD ?? "buyer1234";

  const [adminHash, sellerHash, buyerHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(sellerPassword, 10),
    bcrypt.hash(buyerPassword, 10)
  ]);

  const admin = await ensureUserWithRoles({
    email: process.env.DEMO_ADMIN_EMAIL ?? "admin@mall.local",
    passwordHash: adminHash,
    name: "Admin",
    roles: ["BUYER", "SELLER", "ADMIN"]
  });

  const seller = await ensureUserWithRoles({
    email: process.env.DEMO_SELLER_EMAIL ?? "seller@mall.local",
    passwordHash: sellerHash,
    name: "Seller",
    roles: ["BUYER", "SELLER"]
  });

  await ensureUserWithRoles({
    email: process.env.DEMO_BUYER_EMAIL ?? "buyer@mall.local",
    passwordHash: buyerHash,
    name: "Buyer",
    roles: ["BUYER"]
  });

  const existing = await prisma.product.count({
    where: { sellerId: seller.id }
  });

  if (existing === 0) {
    const draft = await createProductDraft({
      sellerId: seller.id,
      title: "Seeded Handmade Vase",
      descriptionHtml: "<p>Seed data for local validation.</p>",
      priceKrw: 39000,
      stock: 12,
      imageUrls: [
        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80"
      ]
    });

    await submitProductForReview(draft.id, seller.id);
    await approveProductByAdmin(draft.id, admin.id);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
