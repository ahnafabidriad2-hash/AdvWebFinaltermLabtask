export default function ProductSkeletons() {
  return (
    <div role="status" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Loading...</span>
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="h-64 animate-pulse rounded-sm bg-neutral-300 dark:bg-neutral-600" />
      ))}
    </div>
  );
}
