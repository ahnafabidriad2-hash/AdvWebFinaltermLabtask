import Link from "next/link";
import { buttonClasses } from "@/custom_components/Button";

export default function NotFound() {
  return (
    <>
      <h1 className="text-4xl font-bold">Not found</h1>
      <p className="text-neutral-700 dark:text-neutral-300">This page does not exist.</p>
      <Link href="/products" className={buttonClasses("primary")}>
        Back to products
      </Link>
    </>
  );
}
