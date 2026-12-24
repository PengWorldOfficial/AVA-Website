import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToEnquiry } from "@/components/add-to-enquiry";
import { ProductCard } from "@/components/product-card";
import { allProducts, formatPrice } from "@/data/products";
import { withBasePath } from "@/lib/utils";

export function generateStaticParams() {
  return allProducts.map((product) => ({ id: product.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = allProducts.find((item) => item.id === id);
  if (!product) return { title: "Product" };
  return {
    title: product.nameEn,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = allProducts.find((item) => item.id === id);
  if (!product) notFound();

  const related = allProducts
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <>
      <section className="px-5 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-2">
          <div className="relative min-h-[28rem] bg-mint lg:min-h-[36rem]">
            <Image
              src={withBasePath(product.image)}
              alt={product.nameEn}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold tracking-[0.18em] text-leaf uppercase">
              {product.category === "dried" ? "Dried fruits & nuts" : "Boxed confectionery"}
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold text-forest md:text-6xl">
              {product.nameEn}
            </h1>
            <p className="mt-2 text-lg text-leaf" lang="fa" dir="ltr">
              {product.nameFa}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-forest/75">{product.description}</p>
            {product.boxColor ? (
              <p className="mt-4 text-sm font-semibold tracking-wide text-forest/60 uppercase">
                Box colour · {product.boxColor}
              </p>
            ) : null}
            <p className="mt-6 inline-flex w-fit bg-forest px-4 py-2 font-display text-2xl font-bold text-lime">
              {formatPrice(product.priceGbp)}
              <span className="ml-2 self-center text-xs font-semibold tracking-wide text-white/70 uppercase">
                Placeholder
              </span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <AddToEnquiry productId={product.id} className="h-12 px-6 text-base" />
              <Link
                href="/enquiry"
                className="inline-flex h-12 items-center border-2 border-forest px-6 text-base font-bold text-forest hover:bg-mint"
              >
                View enquiry basket
              </Link>
            </div>
            <Link href="/products" className="mt-6 text-sm font-semibold text-leaf hover:underline">
              Back to the catalogue
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-mint px-5 py-16 md:px-8">
          <div className="mx-auto w-full max-w-6xl">
            <h2 className="font-display text-4xl font-bold text-forest">More from this range</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
