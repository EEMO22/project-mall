import { calculateOrderTotal, submitProduct, approveProduct, rejectProduct, validateProductDraft } from "@project-mall/domain";
import type { ProductDraftInput } from "@project-mall/domain";
import { prisma } from "../client";

export async function listApprovedProducts() {
  return prisma.product.findMany({
    where: { status: "APPROVED" },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      seller: { select: { id: true, name: true } }
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function listPendingProducts() {
  return prisma.product.findMany({
    where: { status: "PENDING" },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      seller: { select: { id: true, name: true, email: true } }
    },
    orderBy: { createdAt: "asc" }
  });
}

export async function getProductById(productId: string) {
  return prisma.product.findUnique({
    where: { id: productId },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      seller: { select: { id: true, name: true, email: true } }
    }
  });
}

export async function createProductDraft(input: ProductDraftInput) {
  const valid = validateProductDraft(input);

  return prisma.product.create({
    data: {
      sellerId: valid.sellerId,
      title: valid.title,
      descriptionHtml: valid.descriptionHtml,
      priceKrw: valid.priceKrw,
      stock: valid.stock,
      status: "DRAFT",
      images: {
        createMany: {
          data: valid.imageUrls.map((url, index) => ({
            url,
            sortOrder: index
          }))
        }
      }
    },
    include: {
      images: { orderBy: { sortOrder: "asc" } }
    }
  });
}

export async function updateProductDraft(productId: string, sellerId: string, input: ProductDraftInput) {
  const valid = validateProductDraft(input);

  // Owner check in the repository keeps API routes small and prevents bypass through alternate callers.
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.sellerId !== sellerId) {
    throw new Error("Product not found for seller.");
  }

  return prisma.$transaction(async (tx) => {
    await tx.productImage.deleteMany({ where: { productId } });

    return tx.product.update({
      where: { id: productId },
      data: {
        title: valid.title,
        descriptionHtml: valid.descriptionHtml,
        priceKrw: valid.priceKrw,
        stock: valid.stock,
        images: {
          createMany: {
            data: valid.imageUrls.map((url, index) => ({
              url,
              sortOrder: index
            }))
          }
        }
      },
      include: {
        images: { orderBy: { sortOrder: "asc" } }
      }
    });
  });
}

export async function submitProductForReview(productId: string, sellerId: string) {
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.sellerId !== sellerId) {
    throw new Error("Product not found for seller.");
  }

  const nextStatus = submitProduct(product.status, "SELLER");

  return prisma.product.update({
    where: { id: productId },
    data: { status: nextStatus }
  });
}

export async function approveProductByAdmin(productId: string, adminId: string) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new Error("Product not found.");
    }

    const nextStatus = approveProduct(product.status, "ADMIN");

    const updated = await tx.product.update({
      where: { id: productId },
      data: {
        status: nextStatus,
        rejectionReason: null
      }
    });

    // Moderation log preserves policy audit trail for unsafe listing incidents.
    await tx.moderationLog.create({
      data: {
        productId,
        adminId,
        beforeStatus: product.status,
        afterStatus: nextStatus,
        note: "Approved by admin"
      }
    });

    return updated;
  });
}

export async function rejectProductByAdmin(productId: string, adminId: string, reason?: string) {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new Error("Product not found.");
    }

    const nextStatus = rejectProduct(product.status, "ADMIN");

    const updated = await tx.product.update({
      where: { id: productId },
      data: {
        status: nextStatus,
        rejectionReason: reason ?? "Rejected by admin"
      }
    });

    await tx.moderationLog.create({
      data: {
        productId,
        adminId,
        beforeStatus: product.status,
        afterStatus: nextStatus,
        note: reason ?? "Rejected by admin"
      }
    });

    return updated;
  });
}

async function ensureCart(userId: string) {
  return prisma.cart.upsert({
    where: { userId },
    update: {},
    create: { userId }
  });
}

export async function upsertCartItem(userId: string, productId: string, quantity: number) {
  const cart = await ensureCart(userId);

  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero.");
  }

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || product.status !== "APPROVED") {
    throw new Error("Product is not purchasable.");
  }

  return prisma.cartItem.upsert({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId
      }
    },
    update: { quantity },
    create: {
      cartId: cart.id,
      productId,
      quantity
    },
    include: {
      product: {
        include: {
          images: { orderBy: { sortOrder: "asc" } }
        }
      }
    }
  });
}

export async function patchCartItem(userId: string, cartItemId: string, quantity: number) {
  if (quantity <= 0) {
    throw new Error("Quantity must be greater than zero.");
  }

  const cart = await ensureCart(userId);
  const existing = await prisma.cartItem.findFirst({
    where: {
      id: cartItemId,
      cartId: cart.id
    }
  });

  if (!existing) {
    throw new Error("Cart item not found.");
  }

  return prisma.cartItem.update({
    where: { id: cartItemId },
    data: { quantity },
    include: {
      product: {
        include: {
          images: { orderBy: { sortOrder: "asc" } }
        }
      }
    }
  });
}

export async function removeCartItem(userId: string, cartItemId: string) {
  const cart = await ensureCart(userId);
  const existing = await prisma.cartItem.findFirst({
    where: {
      id: cartItemId,
      cartId: cart.id
    }
  });

  if (!existing) {
    throw new Error("Cart item not found.");
  }

  await prisma.cartItem.delete({
    where: { id: cartItemId }
  });
}

export async function getCartByUserId(userId: string) {
  const cart = await ensureCart(userId);

  return prisma.cart.findUnique({
    where: { id: cart.id },
    include: {
      items: {
        include: {
          product: {
            include: {
              images: { orderBy: { sortOrder: "asc" } }
            }
          }
        }
      }
    }
  });
}

export async function checkoutCartMock(userId: string) {
  return prisma.$transaction(async (tx) => {
    const cart = await tx.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty.");
    }

    const totals = calculateOrderTotal(
      cart.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        unitPriceKrw: item.product.priceKrw
      }))
    );

    // Create order and payment in one transaction so mock checkout stays internally consistent.
    const order = await tx.order.create({
      data: {
        userId,
        status: "PAID",
        subtotalKrw: totals.subtotalKrw,
        shippingKrw: totals.shippingKrw,
        totalKrw: totals.totalKrw,
        items: {
          createMany: {
            data: cart.items.map((item) => ({
              productId: item.productId,
              title: item.product.title,
              unitPriceKrw: item.product.priceKrw,
              quantity: item.quantity
            }))
          }
        },
        payment: {
          create: {
            provider: "MOCK",
            status: "AUTHORIZED",
            amountKrw: totals.totalKrw,
            providerTxnId: `mock-${Date.now()}`
          }
        }
      },
      include: {
        items: true,
        payment: true
      }
    });

    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

    return order;
  });
}

export async function listOrdersByUserId(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: {
      items: true,
      payment: true
    },
    orderBy: { createdAt: "desc" }
  });
}

export async function listSellerProducts(sellerId: string) {
  return prisma.product.findMany({
    where: { sellerId },
    orderBy: { createdAt: "desc" }
  });
}

export async function getUserRoleSet(userId: string) {
  const roles = await prisma.userRoleAssignment.findMany({
    where: { userId },
    select: { role: true }
  });

  return roles.map((entry) => entry.role);
}

export async function ensureUserWithRoles(params: {
  email: string;
  passwordHash: string;
  name?: string;
  roles: Array<"BUYER" | "SELLER" | "ADMIN">;
}) {
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.upsert({
      where: { email: params.email },
      update: {
        passwordHash: params.passwordHash,
        ...(params.name !== undefined ? { name: params.name } : {})
      },
      create: {
        email: params.email,
        passwordHash: params.passwordHash,
        ...(params.name !== undefined ? { name: params.name } : {})
      }
    });

    await tx.userRoleAssignment.deleteMany({ where: { userId: user.id } });

    await tx.userRoleAssignment.createMany({
      data: params.roles.map((role) => ({
        userId: user.id,
        role
      }))
    });

    if (params.roles.includes("SELLER")) {
      await tx.sellerProfile.upsert({
        where: { userId: user.id },
        update: { displayName: params.name ?? "Seller" },
        create: {
          userId: user.id,
          displayName: params.name ?? "Seller"
        }
      });
    }

    return user;
  });
}
