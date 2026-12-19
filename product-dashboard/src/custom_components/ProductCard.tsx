import Link from "next/link";
import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
  children?: ReactNode; // action buttons
};

export default function ProductCard({ product, children }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <h2 className={styles.name}>{product.name}</h2>
      <p className={styles.muted}>{product.category}</p>
      <p>Price: {formatPrice(product.price)}</p>
      <p>Stock: {product.stock}</p>
      <p className={styles.muted}>{product.description || "No description"}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link href={`/products/${product.id}`} className={styles.link}>
        View details
      </Link>
      {children}
    </article>
  );
}
