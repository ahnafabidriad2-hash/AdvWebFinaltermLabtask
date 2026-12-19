"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "@/custom_components/Alert";
import ProductList from "@/custom_components/ProductList";
import ProductSkeletons from "@/custom_components/ProductSkeletons";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductListResponse } from "@/types/product";

export default function CategoryPage() {
  // "Home & Kitchen" arrives encoded as "Home%20%26%20Kitchen".
  const params = useParams<{ category: string }>();
  const category = decodeURIComponent(params.category);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadCategory() {
      try {
        const response = await api.get<ProductListResponse>(
          `/products/category/${encodeURIComponent(category)}`,
        );
        setProducts(response.data.data);
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
      setLoading(false);
    }
    void loadCategory();
  }, [category]);

  return (
    <>
      <TextLink href="/products">Back to products</TextLink>
      <h1 className="text-4xl font-bold">{category}</h1>

      {loading ? (
        <ProductSkeletons />
      ) : errors.length > 0 ? (
        <Alert messages={errors} />
      ) : products.length === 0 ? (
        <p>No products yet</p>
      ) : (
        <ProductList products={products} onChange={setProducts} />
      )}
    </>
  );
}
