type StatusPillProps = {
  isActive: boolean;
};

export default function StatusPill({ isActive }: StatusPillProps) {
  const color = isActive
    ? "bg-green-200 text-green-950 dark:bg-green-800 dark:text-green-50"
    : "bg-neutral-300 text-neutral-900 dark:bg-neutral-600 dark:text-neutral-50";

  return (
    <span className={`rounded-full px-2.5 py-0.5 font-medium ${color}`}>
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
