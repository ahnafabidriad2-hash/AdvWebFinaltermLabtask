"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "@/custom_components/Alert";
import Button, { buttonClasses } from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";
import StatusPill from "@/custom_components/StatusPill";
import TextLink from "@/custom_components/TextLink";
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
        <TextLink href="/products">Back to products</TextLink>
        {notFound && <h1 className="text-4xl font-bold">Product not found</h1>}
        {errors.length > 0 ? (
          <Alert messages={errors} />
        ) : (
          <div
            role="status"
            className="h-72 animate-pulse rounded-sm bg-neutral-300 dark:bg-neutral-600"
          >
            <span className="sr-only">Loading...</span>
          </div>
        )}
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
    { label: "Status", value: <StatusPill isActive={product.isActive} /> },
    { label: "Created", value: new Date(product.createdAt).toLocaleString("en-GB") },
    { label: "Updated", value: new Date(product.updatedAt).toLocaleString("en-GB") },
  ];

  return (
    <>
      <TextLink href="/products">Back to products</TextLink>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="min-w-0 text-4xl font-bold wrap-break-word">{product.name}</h1>
        <div className="flex gap-2">
          <Button variant="secondary" disabled={toggling} onClick={handleToggle}>
            Toggle Active
          </Button>
          <Link href={`/products/${product.id}/edit`} className={buttonClasses("primary")}>
            Edit
          </Link>
        </div>
      </div>
      <Alert messages={errors} />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <dl className="divide-y divide-neutral-500 rounded-sm border border-neutral-500 bg-white px-5 dark:divide-neutral-500 dark:border-neutral-500 dark:bg-asphalt-raised">
          {fields.map((field) => (
            <div key={field.label} className="flex justify-between gap-4 py-3 text-sm">
              <dt className="text-neutral-700 dark:text-neutral-300">{field.label}</dt>
              <dd className="min-w-0 text-right font-medium wrap-break-word">{field.value}</dd>
            </div>
          ))}
        </dl>
        <PriceStockForm product={product} onUpdated={() => setReloads((n) => n + 1)} />
      </div>
    </>
  );
}
