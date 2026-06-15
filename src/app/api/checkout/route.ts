import { NextRequest, NextResponse } from "next/server";
import { Preference } from "mercadopago";
import { mpClient } from "@/lib/mercadopago";
import { createAdminClient } from "@/lib/supabase/admin";
import type { CartItem } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { items }: { items: CartItem[] } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Carrito vacío" }, { status: 400 });
    }

    const supabase = createAdminClient();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const productNames = items.map((i) => `${i.name} x${i.quantity}`).join(", ");

    // Insert order in DB
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        product_names: productNames,
        total,
        status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Order insert error:", orderError);
      return NextResponse.json({ error: "Error al crear la orden" }, { status: 500 });
    }

    // Create MP preference
    const preference = new Preference(mpClient);
    const result = await preference.create({
      body: {
        items: items.map((item) => ({
          id: item.id,
          title: item.name,
          quantity: item.quantity,
          unit_price: item.price,
          currency_id: "ARS",
        })),
        back_urls: {
          success: `${baseUrl}/pago/exito?order_id=${order.id}`,
          failure: `${baseUrl}/pago/fallo?order_id=${order.id}`,
          pending: `${baseUrl}/pago/pendiente?order_id=${order.id}`,
        },
        auto_return: "approved",
        external_reference: order.id,
        notification_url: `${baseUrl}/api/webhooks/mercadopago`,
      },
    });

    // Update order with preference_id
    await supabase
      .from("orders")
      .update({ mp_preference_id: result.id })
      .eq("id", order.id);

    return NextResponse.json({ init_point: result.init_point });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
