"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductForm, { type ProductFormValues } from "@/custom_components/ProductForm";
import TextLink from "@/custom_components/TextLink";
import { api, getErrorMessages } from "@/lib/api";
import { toNumber } from "@/lib/format";
import type { ProductResponse } from "@/types/product";

const emptyProduct: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  async function createProduct(values: ProductFormValues) {
    setErrors([]);
    try {
      // Fields that are undefined are not sent, so the entity defaults apply.
      await api.post<ProductResponse>("/products", {
        name: values.name.trim(),
        description: values.description.trim() || undefined,
        price: toNumber(values.price),
        stock: toNumber(values.stock),
        category: values.category.trim(),
        isActive: values.isActive,
      });
      router.push("/products");
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <>
      <TextLink href="/products">Back to products</TextLink>
      <h1 className="text-4xl font-bold">Add product</h1>
      <ProductForm
        initialValues={emptyProduct}
        submitLabel="Create product"
        errors={errors}
        onSubmit={createProduct}
      />
    </>
  );
}
