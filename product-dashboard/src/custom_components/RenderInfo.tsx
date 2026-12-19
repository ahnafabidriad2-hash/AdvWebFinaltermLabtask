import { formatTime } from "@/lib/format";

type RenderInfoProps = {
  label: string;
};

// Server Component: the time is the moment the server created this HTML.
export default function RenderInfo({ label }: RenderInfoProps) {
  return (
    <p className="rounded-sm border border-neutral-500 bg-white px-4 py-3 text-sm dark:border-neutral-500 dark:bg-asphalt-raised">
      {label}: <strong>{formatTime(new Date())}</strong>
    </p>
  );
}
