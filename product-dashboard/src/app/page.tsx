import Alert from "@/custom_components/Alert";
import TextLink from "@/custom_components/TextLink";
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
      <h1 className="text-5xl font-bold text-brand dark:text-sky-300">Product Inventory</h1>
      <p className="text-lg">What is on the shelves, what it costs and how much is left.</p>
      {errors.length > 0 ? (
        <Alert messages={errors} />
      ) : (
        // Written like the totals at the bottom of a stock sheet.
        <dl className="max-w-md border-t-2 border-neutral-900 text-xl dark:border-neutral-100">
          {totals.map((total) => (
            <div
              key={total.label}
              className="flex justify-between border-b border-neutral-400 py-3 dark:border-neutral-500"
            >
              <dt>{total.label}</dt>
              <dd className="font-bold tabular-nums">{total.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <TextLink href="/products">See all products</TextLink>
    </>
  );
}
