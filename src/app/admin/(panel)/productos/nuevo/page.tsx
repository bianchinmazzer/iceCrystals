import { ProductForm } from "@/components/admin/ProductForm";

export default function NuevoProductoPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-white/30 mb-1">Productos</p>
        <h1 className="text-2xl font-light tracking-wide">Nuevo Producto</h1>
      </div>
      <ProductForm />
    </div>
  );
}
