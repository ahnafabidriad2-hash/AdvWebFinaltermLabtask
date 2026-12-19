import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Not found</h1>
      <p>This page or product does not exist.</p>
      <Link href="/products">Back to products</Link>
    </>
  );
}
