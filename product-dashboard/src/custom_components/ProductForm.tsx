"use client";

import { useState, type FormEvent } from "react";
import Alert from "./Alert";
import Button from "./Button";
import FormField from "./FormField";

// Inputs work with text; the page converts price and stock before sending them.
export type ProductFormValues = {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
  isActive: boolean;
};

type ProductFormProps = {
  initialValues: ProductFormValues;
  submitLabel: string;
  errors: string[];
  onSubmit: (values: ProductFormValues) => Promise<void>;
};

export default function ProductForm({
  initialValues,
  submitLabel,
  errors,
  onSubmit,
}: ProductFormProps) {
  const [values, setValues] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);

  // Backend messages start with the field name, e.g. "price must be a positive number".
  const isInvalid = (field: string) => errors.some((message) => message.startsWith(`${field} `));

  const setText = (field: keyof ProductFormValues, text: string) =>
    setValues((current) => ({ ...current, [field]: text }));

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    await onSubmit(values);
    setSubmitting(false);
  }

  return (
    // noValidate: let the backend validate, so its messages can be shown.
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-xl space-y-4 rounded-sm border border-neutral-500 bg-white p-5 sm:p-6 dark:border-neutral-500 dark:bg-asphalt-raised"
    >
      <Alert messages={errors} />
      <FormField
        label="Name"
        value={values.name}
        invalid={isInvalid("name")}
        onChange={(e) => setText("name", e.target.value)}
      />
      <FormField
        label="Description (optional)"
        value={values.description}
        invalid={isInvalid("description")}
        onChange={(e) => setText("description", e.target.value)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Price"
          type="number"
          step="0.01"
          value={values.price}
          invalid={isInvalid("price")}
          onChange={(e) => setText("price", e.target.value)}
        />
        <FormField
          label="Stock (optional)"
          type="number"
          value={values.stock}
          invalid={isInvalid("stock")}
          onChange={(e) => setText("stock", e.target.value)}
        />
      </div>
      <FormField
        label="Category"
        value={values.category}
        invalid={isInvalid("category")}
        onChange={(e) => setText("category", e.target.value)}
      />
      <label className="flex w-fit cursor-pointer items-center gap-2 font-medium hover:text-brand dark:hover:text-sky-300">
        <input
          type="checkbox"
          className="size-4 accent-brand"
          checked={values.isActive}
          onChange={(e) => setValues((current) => ({ ...current, isActive: e.target.checked }))}
        />
        Active
      </label>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
