import Image from "next/image";
import Link from "next/link";
import { AddToEnquiry } from "@/components/add-to-enquiry";
import type { Product } from "@/data/products";
import { formatPrice } from "@/data/products";
import { withBasePath } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index?: number;
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <article
      className="product-card group flex flex-col bg-white"
      style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
    >
      <Link href={`/products/${product.id}`} className="relative block aspect-[4/5] overflow-hidden bg-mint">
        <Image
          src={withBasePath(product.image)}
          alt={product.nameEn}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-0 left-0 bg-lime px-3 py-1 text-xs font-bold text-forest">
          {product.category === "dried" ? "Dried & nuts" : "Boxed"}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 border-x-2 border-b-2 border-forest/10 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl leading-tight font-semibold text-forest">
              <Link href={`/products/${product.id}`} className="hover:text-leaf">
                {product.nameEn}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-leaf" lang="fa" dir="ltr">
              {product.nameFa}
            </p>
          </div>
          <p className="shrink-0 bg-forest px-2.5 py-1 text-sm font-bold text-lime">
            {formatPrice(product.priceGbp)}
          </p>
        </div>
        {product.boxColor ? (
          <p className="text-xs font-semibold tracking-wide text-forest/60 uppercase">
            Box colour · {product.boxColor}
          </p>
        ) : null}
        <p className="text-sm leading-relaxed text-forest/70">{product.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
          <AddToEnquiry productId={product.id} />
          <Link
            href={`/products/${product.id}`}
            className="text-sm font-semibold text-leaf underline-offset-4 hover:underline"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}
