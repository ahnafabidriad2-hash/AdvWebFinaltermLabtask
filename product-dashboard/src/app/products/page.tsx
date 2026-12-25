"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import Alert from "@/custom_components/Alert";
import Button, { buttonClasses } from "@/custom_components/Button";
import FormField from "@/custom_components/FormField";
import ProductList from "@/custom_components/ProductList";
import ProductSkeletons from "@/custom_components/ProductSkeletons";
import { api, getErrorMessages } from "@/lib/api";
import type { Product, ProductListResponse } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState({ keyword: "" });
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        // The backend already sorts GET /products by newest first.
        const response = search.keyword
          ? await api.get<ProductListResponse>("/products/search", { params: search })
          : await api.get<ProductListResponse>("/products");
        const data = response.data.data;
        setProducts(data);
        setErrors([]);
        if (!search.keyword) setCategories([...new Set(data.map((p) => p.category))].sort());
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
      setLoading(false);
    }
    void loadProducts();
  }, [search]);

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    // A new object every time, so searching the same word again reloads too.
    setSearch({ keyword: keyword.trim() });
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl font-bold">Products</h1>
        <Link href="/products/new" className={buttonClasses("primary")}>
          Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex max-w-md items-end gap-2">
        <div className="grow">
          <FormField
            label="Search by name"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <Button type="submit" disabled={loading}>
          Search
        </Button>
      </form>

      {categories.length > 0 && (
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products/category/${encodeURIComponent(category)}`}
              className="rounded-full border border-neutral-500 px-3 py-1 text-sm hover:border-brand hover:bg-brand hover:text-white dark:border-neutral-500"
            >
              {category}
            </Link>
          ))}
        </nav>
      )}

      {loading ? (
        <ProductSkeletons />
      ) : errors.length > 0 ? (
        <Alert messages={errors} />
      ) : products.length === 0 ? (
        <p>{search.keyword ? `No products match "${search.keyword}"` : "No products yet"}</p>
      ) : (
        <ProductList products={products} onChange={setProducts} />
      )}
    </>
  );
}
