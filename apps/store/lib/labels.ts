export function toRoleLabel(role: "BUYER" | "SELLER" | "ADMIN") {
  const roleLabelMap: Record<"BUYER" | "SELLER" | "ADMIN", string> = {
    BUYER: "구매자",
    SELLER: "판매자",
    ADMIN: "관리자"
  };

  return roleLabelMap[role];
}

export function toProductStatusLabel(status: "DRAFT" | "PENDING" | "APPROVED" | "REJECTED") {
  const statusLabelMap: Record<"DRAFT" | "PENDING" | "APPROVED" | "REJECTED", string> = {
    DRAFT: "임시저장",
    PENDING: "승인 대기",
    APPROVED: "승인 완료",
    REJECTED: "반려됨"
  };

  return statusLabelMap[status];
}

export function toOrderStatusLabel(
  status: "PLACED" | "PAID" | "CANCELLED" | "SHIPPED" | "DELIVERED"
) {
  const statusLabelMap: Record<
    "PLACED" | "PAID" | "CANCELLED" | "SHIPPED" | "DELIVERED",
    string
  > = {
    PLACED: "주문 접수",
    PAID: "결제 완료",
    CANCELLED: "주문 취소",
    SHIPPED: "배송 중",
    DELIVERED: "배송 완료"
  };

  return statusLabelMap[status];
}
