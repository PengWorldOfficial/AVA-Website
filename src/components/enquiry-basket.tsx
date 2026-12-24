"use client";

import Image from "next/image";
import Link from "next/link";
import { useEnquiry } from "@/components/enquiry-provider";
import { formatPrice } from "@/data/products";
import { withBasePath } from "@/lib/utils";

export function EnquiryBasket() {
  const { items, setQty, remove, clear } = useEnquiry();

  if (items.length === 0) {
    return (
      <div className="border-2 border-forest/10 bg-mint px-6 py-12 text-center">
        <h2 className="font-display text-3xl font-bold text-forest">The basket is empty</h2>
        <p className="mt-2 text-forest/70">Add products from the catalogue, then come back here.</p>
        <Link href="/products" className="mt-6 inline-flex bg-forest px-5 py-3 text-sm font-bold text-white hover:bg-leaf">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ul className="divide-y-2 divide-forest/10 border-y-2 border-forest/10">
        {items.map((item) => (
          <li key={item.id} className="grid gap-4 py-5 sm:grid-cols-[6rem_1fr_auto] sm:items-center">
            <Link href={`/products/${item.id}`} className="relative block aspect-square overflow-hidden bg-mint">
              <Image
                src={withBasePath(item.product.image)}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </Link>
            <div>
              <Link href={`/products/${item.id}`} className="font-display text-2xl font-semibold text-forest hover:text-leaf">
                {item.product.nameEn}
              </Link>
              <p className="text-sm text-leaf">{item.product.nameFa}</p>
              <p className="mt-1 text-sm text-forest/60">
                Placeholder price {formatPrice(item.product.priceGbp)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm font-semibold text-forest" htmlFor={`qty-${item.id}`}>
                Qty
              </label>
              <input
                id={`qty-${item.id}`}
                type="number"
                min={1}
                max={999}
                value={item.qty}
                onChange={(event) => setQty(item.id, Number(event.target.value))}
                className="h-11 w-20 border-2 border-forest/20 px-2 text-forest"
              />
              <button
                type="button"
                onClick={() => remove(item.id)}
                className="text-sm font-semibold text-leaf hover:underline"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Link href="/contact" className="bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-leaf">
          Continue to enquiry
        </Link>
        <button type="button" onClick={clear} className="text-sm font-semibold text-forest hover:underline">
          Clear basket
        </button>
      </div>
    </div>
  );
}
