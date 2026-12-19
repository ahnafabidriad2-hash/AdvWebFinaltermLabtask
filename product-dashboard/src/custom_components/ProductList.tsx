"use client";

import { useState } from "react";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductResponse } from "@/types/product";
import Alert from "./Alert";
import Button from "./Button";
import ProductCard from "./ProductCard";

type ProductListProps = {
  products: Product[];
  onChange: (products: Product[]) => void;
};

// Grid of cards with the Toggle Active and Delete actions.
export default function ProductList({ products, onChange }: ProductListProps) {
  // All buttons wait while one request runs, so two changes cannot overlap.
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<{ id: number; messages: string[] } | null>(null);

  async function handleToggle(id: number) {
    setBusy(true);
    setFailure(null);
    try {
      const response = await api.patch<ProductResponse>(`/products/${id}/toggle`);
      onChange(products.map((p) => (p.id === id ? response.data.data : p)));
    } catch (error) {
      setFailure({ id, messages: getErrorMessages(error) });
    }
    setBusy(false);
  }

  async function handleDelete({ id, name }: Product) {
    if (!window.confirm(`Delete "${name}"?`)) return;

    setBusy(true);
    setFailure(null);
    try {
      await api.delete(`/products/${id}`);
      onChange(products.filter((p) => p.id !== id));
    } catch (error) {
      setFailure({ id, messages: getErrorMessages(error) });
    }
    setBusy(false);
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product}>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" disabled={busy} onClick={() => handleToggle(product.id)}>
              Toggle Active
            </Button>
            <Button variant="danger" disabled={busy} onClick={() => handleDelete(product)}>
              Delete
            </Button>
          </div>
          {failure?.id === product.id && <Alert messages={failure.messages} />}
        </ProductCard>
      ))}
    </div>
  );
}
