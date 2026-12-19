"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import Alert from "@/custom_components/Alert";
import FormField from "@/custom_components/FormField";
import ProductList from "@/custom_components/ProductList";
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
      <div>
        <h1>Products</h1>
        <Link href="/products/new">Add Product</Link>
      </div>

      <form onSubmit={handleSearch}>
        <div>
          <FormField
            label="Search by name"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {categories.length > 0 && (
        <nav aria-label="Categories">
          {categories.map((category) => (
            <Link key={category} href={`/products/category/${encodeURIComponent(category)}`}>
              {category}
            </Link>
          ))}
        </nav>
      )}

      {loading ? (
        <p>Loading...</p>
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
