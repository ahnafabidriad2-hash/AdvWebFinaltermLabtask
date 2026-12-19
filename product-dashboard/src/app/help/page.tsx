export default function HelpPage() {
  return (
    <>
      <h1 className="text-4xl font-bold">Help</h1>
      <ul className="max-w-2xl list-inside list-disc space-y-2 text-neutral-700 dark:text-neutral-300">
        <li>Open Products to see, search, add or delete products.</li>
        <li>Choose View details on a product to change its price and stock, or to edit it.</li>
        <li>If the products do not load, check that the backend is running on port 4000.</li>
      </ul>
    </>
  );
}
