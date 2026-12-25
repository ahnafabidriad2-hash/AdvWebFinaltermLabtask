import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import StatusPill from "./StatusPill";
import TextLink from "./TextLink";

type ProductCardProps = {
  product: Product;
  children?: ReactNode; // action buttons
};

// Looks like a warehouse shelf label: ruled, square, with a yellow price block.
export default function ProductCard({ product, children }: ProductCardProps) {
  return (
    <article
      className={`flex flex-col rounded-sm border border-neutral-500 bg-white dark:border-neutral-500 dark:bg-asphalt-raised ${
        product.isActive ? "" : "opacity-60"
      }`}
    >
      <div className="grow space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 text-2xl leading-tight font-semibold wrap-break-word">
            {product.name}
          </h2>
          <StatusPill isActive={product.isActive} />
        </div>
        <p>{product.category}</p>
        <p className="text-neutral-700 dark:text-neutral-300">
          {product.description || "No description"}
        </p>
        <TextLink href={`/products/${product.id}`}>View details</TextLink>
      </div>
      <div className="flex items-stretch border-y border-neutral-500">
        <p className="bg-tag px-4 py-2 text-3xl font-bold text-neutral-950 tabular-nums">
          {formatPrice(product.price)}
        </p>
        <p className="flex grow flex-wrap items-center justify-end gap-2 px-4 py-2">
          Stock: {product.stock}
          {product.stock < 10 && (
            <span className="rounded-full bg-red-200 px-2.5 py-0.5 text-sm font-medium text-red-950 dark:bg-red-800 dark:text-red-50">
              Low stock
            </span>
          )}
        </p>
      </div>
      {children && <div className="space-y-3 p-4">{children}</div>}
    </article>
  );
}
