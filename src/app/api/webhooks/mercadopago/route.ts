import { NextRequest, NextResponse } from "next/server";
import { Payment } from "mercadopago";
import { mpClient } from "@/lib/mercadopago";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body;

    if (type !== "payment" || !data?.id) {
      return NextResponse.json({ ok: true });
    }

    const paymentApi = new Payment(mpClient);
    const payment = await paymentApi.get({ id: data.id });

    const orderId = payment.external_reference;
    const status = payment.status;

    if (!orderId) return NextResponse.json({ ok: true });

    const supabase = createAdminClient();
    await supabase
      .from("orders")
      .update({
        mp_payment_id: String(data.id),
        status: status === "approved" ? "approved" : status === "in_process" ? "in_process" : "rejected",
      })
      .eq("id", orderId);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ ok: true });
  }
}
