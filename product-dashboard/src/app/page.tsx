import Link from "next/link";
import Alert from "@/custom_components/Alert";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductListResponse } from "@/types/product";

// Render on every request so the numbers are always current.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: Product[] = [];
  let errors: string[] = [];

  try {
    const response = await api.get<ProductListResponse>("/products");
    products = response.data.data;
  } catch (error) {
    errors = getErrorMessages(error);
  }

  const totals = [
    { label: "Total products", value: products.length },
    { label: "Active products", value: products.filter((p) => p.isActive).length },
    { label: "Total stock", value: products.reduce((sum, p) => sum + p.stock, 0) },
  ];

  return (
    <>
      <h1>Product Inventory</h1>
      <p>What is on the shelves, what it costs and how much is left.</p>
      {errors.length > 0 ? (
        <Alert messages={errors} />
      ) : (
        <dl>
          {totals.map((total) => (
            <div key={total.label}>
              <dt>{total.label}</dt>
              <dd>{total.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <Link href="/products">See all products</Link>
    </>
  );
}
