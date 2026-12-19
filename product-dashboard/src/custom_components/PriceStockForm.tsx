"use client";

import { useState, type FormEvent } from "react";
import { api, getErrorMessages } from "@/lib/api";
import { toNumber } from "@/lib/format";
import type { Product, ProductResponse } from "@/types/product";
import Alert from "./Alert";
import FormField from "./FormField";

type PriceStockFormProps = {
  product: Product;
  onUpdated: () => void;
};

export default function PriceStockForm({ product, onUpdated }: PriceStockFormProps) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrors([]);
    try {
      await api.patch<ProductResponse>(`/products/${product.id}`, {
        price: toNumber(price),
        stock: toNumber(stock),
      });
      onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Update price and stock</h2>
      <Alert messages={errors} />
      <div>
        <FormField
          label="Price"
          type="number"
          step="0.01"
          value={price}
          invalid={errors.some((message) => message.startsWith("price "))}
          onChange={(e) => setPrice(e.target.value)}
        />
        <FormField
          label="Stock"
          type="number"
          value={stock}
          invalid={errors.some((message) => message.startsWith("stock "))}
          onChange={(e) => setStock(e.target.value)}
        />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
