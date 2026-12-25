import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "danger";

const base =
  "inline-flex items-center justify-center rounded-sm border px-4 py-2 font-semibold " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:focus-visible:outline-tag " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark",
  secondary:
    "border-neutral-500 bg-white text-neutral-900 hover:bg-neutral-200 " +
    "dark:border-neutral-400 dark:bg-transparent dark:text-neutral-100 dark:hover:bg-neutral-600",
  danger: "border-red-700 bg-red-700 text-white hover:border-red-900 hover:bg-red-900",
};

// Also used by links that should look like a button.
export function buttonClasses(variant: Variant = "primary") {
  return `${base} ${variants[variant]}`;
}

type ButtonProps = Omit<ComponentProps<"button">, "className"> & { variant?: Variant };

export default function Button({ variant = "primary", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant)} {...props} />;
}
