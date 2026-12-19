import Link from "next/link";
import type { ComponentProps } from "react";

type TextLinkProps = Omit<ComponentProps<typeof Link>, "className">;

export default function TextLink(props: TextLinkProps) {
  return (
    <Link
      className="inline-block font-medium text-brand underline underline-offset-4 hover:text-brand-dark hover:decoration-2 dark:text-sky-300 dark:hover:text-sky-200"
      {...props}
    />
  );
}
