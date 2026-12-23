import Image from "next/image";
import { withBasePath } from "@/lib/utils";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <article
      className="product-card group flex flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-leaf/40 hover:shadow-xl hover:shadow-leaf/10"
      style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-mint">
        <Image
          src={withBasePath(product.image)}
          alt={product.nameEn}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-leaf shadow-sm">
          {product.category === "dried" ? "Dried & nuts" : "Boxed"}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl leading-tight font-semibold text-forest">
              {product.nameEn}
            </h3>
            <p className="mt-1 text-sm text-leaf" lang="fa" dir="ltr">
              {product.nameFa}
            </p>
          </div>
          <p className="shrink-0 rounded-full bg-mint px-3 py-1 text-sm font-bold text-leaf">
            {formatPrice(product.priceGbp)}
          </p>
        </div>
        {product.boxColor ? (
          <p className="text-xs font-semibold tracking-wide text-forest/60 uppercase">
            Box colour &middot; {product.boxColor}
          </p>
        ) : null}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
      </div>
    </article>
  );
}
