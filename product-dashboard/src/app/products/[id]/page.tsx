"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "@/custom_components/Alert";
import PriceStockForm from "@/custom_components/PriceStockForm";
import { api, getErrorMessages } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Product, ProductResponse } from "@/types/product";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [toggling, setToggling] = useState(false);
  const [reloads, setReloads] = useState(0);

  // Runs when the page opens, and again whenever "reloads" changes.
  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<ProductResponse>(`/products/${id}`);
        setProduct(response.data.data);
        setErrors([]);
      } catch (error) {
        setNotFound(axios.isAxiosError(error) && error.response?.status === 404);
        setErrors(getErrorMessages(error));
      }
    }
    void loadProduct();
  }, [id, reloads]);

  async function handleToggle() {
    setToggling(true);
    try {
      const response = await api.patch<ProductResponse>(`/products/${id}/toggle`);
      setProduct(response.data.data);
      setErrors([]);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
    setToggling(false);
  }

  if (!product) {
    return (
      <>
        <Link href="/products">Back to products</Link>
        {notFound && <h1>Product not found</h1>}
        {errors.length > 0 ? <Alert messages={errors} /> : <p>Loading...</p>}
      </>
    );
  }

  const fields = [
    { label: "ID", value: product.id },
    { label: "Name", value: product.name },
    { label: "Description", value: product.description || "No description" },
    { label: "Price", value: formatPrice(product.price) },
    { label: "Stock", value: product.stock },
    { label: "Category", value: product.category },
    { label: "Status", value: product.isActive ? "Active" : "Inactive" },
    { label: "Created", value: new Date(product.createdAt).toLocaleString("en-GB") },
    { label: "Updated", value: new Date(product.updatedAt).toLocaleString("en-GB") },
  ];

  return (
    <>
      <Link href="/products">Back to products</Link>
      <div>
        <h1>{product.name}</h1>
        <div>
          <button type="button" disabled={toggling} onClick={handleToggle}>
            Toggle Active
          </button>
          <Link href={`/products/${product.id}/edit`}>Edit</Link>
        </div>
      </div>
      <Alert messages={errors} />
      <div>
        <dl>
          {fields.map((field) => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>
        <PriceStockForm product={product} onUpdated={() => setReloads((n) => n + 1)} />
      </div>
    </>
  );
}
