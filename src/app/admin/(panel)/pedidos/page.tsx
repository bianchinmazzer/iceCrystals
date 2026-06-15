import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/formatters";

export const revalidate = 0;

const statusLabel: Record<string, { label: string; color: string }> = {
  pending: { label: "Pendiente", color: "text-amber-400/70" },
  approved: { label: "Aprobado", color: "text-green-400" },
  rejected: { label: "Rechazado", color: "text-red-400/70" },
  in_process: { label: "En proceso", color: "text-sky-400" },
};

export default async function PedidosPage() {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-white/30 mb-1">Ventas</p>
        <h1 className="text-2xl font-light tracking-wide">Pedidos</h1>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="text-center py-24 border border-white/8">
          <p className="text-white/30 text-sm tracking-widest uppercase">
            No hay pedidos aún
          </p>
        </div>
      ) : (
        <div className="border border-white/8 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/8 bg-[#0a0a0a]">
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">Fecha</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">Productos</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal hidden md:table-cell">Total</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal">Estado</th>
                <th className="text-left px-4 py-3 text-xs tracking-widest uppercase text-white/30 font-normal hidden lg:table-cell">MP ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((order) => {
                const status = statusLabel[order.status] ?? { label: order.status, color: "text-white/50" };
                const date = new Date(order.created_at).toLocaleDateString("es-AR", {
                  day: "2-digit", month: "2-digit", year: "numeric"
                });
                return (
                  <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-4 text-xs text-white/40">{date}</td>
                    <td className="px-4 py-4 text-sm text-white/70 max-w-xs truncate">{order.product_names}</td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="text-sm text-sky-300">{formatPrice(order.total)}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`text-xs tracking-widest uppercase ${status.color}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell text-xs text-white/20 font-mono">
                      {order.mp_payment_id ?? "—"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
