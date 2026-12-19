import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: Props) {
  const { id } = await params;
  // The id in the URL is a string, the id in the data is a number.
  const product = products.find((p) => p.id === Number(id));

  if (!product) notFound();

  return (
    <>
      <h1>{product.name}</h1>
      <ul>
        <li>ID: {product.id}</li>
        <li>Description: {product.description ?? "No description"}</li>
        <li>Price: ${product.price.toFixed(2)}</li>
        <li>Stock: {product.stock}</li>
        <li>Category: {product.category}</li>
        <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
        <li>Created: {product.createdAt}</li>
        <li>Updated: {product.updatedAt}</li>
      </ul>
      <Link href="/products">Back to products</Link>
    </>
  );
}
