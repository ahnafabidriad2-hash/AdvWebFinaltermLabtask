import { useId, type ComponentProps } from "react";

type FormFieldProps = ComponentProps<"input"> & {
  label: string;
  invalid?: boolean;
};

export default function FormField({ label, invalid = false, ...props }: FormFieldProps) {
  const id = useId();
  const border = invalid
    ? "border-red-500 focus:ring-red-500 dark:border-red-400"
    : "border-neutral-500 hover:border-neutral-900 dark:hover:border-neutral-200 focus:ring-brand dark:border-neutral-500 dark:focus:ring-sky-400";

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={invalid}
        className={`w-full rounded-sm border bg-white px-3 py-2 focus:ring-2 focus:outline-none dark:bg-asphalt ${border}`}
        {...props}
      />
    </div>
  );
}
