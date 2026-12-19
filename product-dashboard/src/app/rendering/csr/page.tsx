"use client";

import { useEffect, useState } from "react";
import Alert from "@/custom_components/Alert";
import ProductNames from "@/custom_components/ProductNames";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import { formatTime } from "@/lib/format";
import type { Product, ProductListResponse } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [receivedAt, setReceivedAt] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get<ProductListResponse>("/products");
        setProducts(response.data.data);
        setReceivedAt(formatTime(new Date()));
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
    }
    void loadProducts();
  }, []);

  return (
    <>
      <TextLink href="/rendering">Back to rendering</TextLink>
      <h1 className="text-4xl font-bold">Client-Side Rendering</h1>
      {errors.length > 0 ? (
        <Alert messages={errors} />
      ) : receivedAt ? (
        <>
          <p>
            Browser got the data at: <strong>{receivedAt}</strong>
          </p>
          <ProductNames products={products} />
        </>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );
}
