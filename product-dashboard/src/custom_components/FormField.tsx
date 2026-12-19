import { useId, type ComponentProps } from "react";

type FormFieldProps = ComponentProps<"input"> & {
  label: string;
  invalid?: boolean;
};

export default function FormField({ label, invalid = false, ...props }: FormFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>{label}</label> <input id={id} aria-invalid={invalid} {...props} />
    </div>
  );
}
