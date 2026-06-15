import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/tienda?cat=${category.slug}`} className="group block">
      <div
        className="ice-hover relative aspect-square overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #0c1422 0%, #070a12 100%)",
          border: "1px solid rgba(125,211,252,0.1)",
        }}
      >
        {category.image ? (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-gothic text-5xl" style={{ color: "rgba(255,255,255,0.06)" }}>
              IC
            </span>
          </div>
        )}
        <div
          className="absolute inset-0 flex items-end p-4"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)" }}
        >
          <span className="text-[13px] font-medium tracking-[0.15em] uppercase text-white group-hover:text-sky-200 transition-colors">
            {category.name}
          </span>
        </div>
      </div>
    </Link>
  );
}
