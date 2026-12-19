"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "@/custom_components/Alert";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import { toNumber } from "@/lib/format";
import type { ProductResponse } from "@/types/product";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<ProductFormValues | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<ProductResponse>(`/products/${id}`);
        const product = response.data.data;
        setInitialValues({
          name: product.name,
          description: product.description ?? "",
          price: String(product.price),
          stock: String(product.stock),
          category: product.category,
          isActive: product.isActive,
        });
      } catch (error) {
        setErrors(getErrorMessages(error));
      }
    }
    void loadProduct();
  }, [id]);

  async function replaceProduct(values: ProductFormValues) {
    setErrors([]);
    try {
      // PUT replaces the whole product: send every editable field, and nothing else.
      await api.put<ProductResponse>(`/products/${id}`, {
        name: values.name.trim(),
        description: values.description.trim() || null,
        price: toNumber(values.price),
        stock: toNumber(values.stock) ?? 0,
        category: values.category.trim(),
        isActive: values.isActive,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <>
      <TextLink href={`/products/${id}`}>Back to details</TextLink>
      <h1 className="text-4xl font-bold">Edit product</h1>
      {initialValues ? (
        <ProductForm
          initialValues={initialValues}
          submitLabel="Save changes"
          errors={errors}
          onSubmit={replaceProduct}
        />
      ) : errors.length > 0 ? (
        <Alert messages={errors} />
      ) : (
        <div
          role="status"
          className="h-96 max-w-xl animate-pulse rounded-sm bg-neutral-300 dark:bg-neutral-600"
        >
          <span className="sr-only">Loading...</span>
        </div>
      )}
    </>
  );
}
