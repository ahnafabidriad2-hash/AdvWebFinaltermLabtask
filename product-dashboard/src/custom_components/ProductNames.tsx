import type { Product } from "@/types/product";

type ProductNamesProps = {
  products: Product[];
};

export default function ProductNames({ products }: ProductNamesProps) {
  if (products.length === 0) return <p>No products yet</p>;

  return (
    <ul className="list-inside list-disc space-y-1">
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
