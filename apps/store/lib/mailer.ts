import { Resend } from "resend";

export async function sendMockOrderReceipt(params: {
  to: string;
  orderId: string;
  totalKrw: number;
}) {
  // Keep transactional email payload minimal during free-tier MVP to avoid quota waste.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return;
  }

  // Initialize lazily so missing API keys never break checkout runtime.
  const resend = new Resend(apiKey);

  await resend.emails.send({
    from: "Project Mall <no-reply@project-mall.local>",
    to: [params.to],
    subject: `Order confirmed: ${params.orderId}`,
    html: `<p>Your order is confirmed.</p><p>Total: ${params.totalKrw.toLocaleString("ko-KR")} KRW</p>`
  });
}
