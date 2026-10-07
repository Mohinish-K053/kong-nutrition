import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export function FormField({
  label,
  hint,
  error,
  required,
  children,
}: FieldProps) {
  return (
    <div className="space-y-2">
      <label className="block">
        <span className="font-display text-sm font-semibold text-[var(--kong-plum)]">
          {label}
          {required && (
            <span className="ml-1 text-[var(--kong-copper)]">*</span>
          )}
        </span>
      </label>

      {children}

      {hint && !error && (
        <p className="text-xs leading-5 text-[var(--kong-muted)]">{hint}</p>
      )}

      {error && (
        <p className="text-xs font-medium text-[var(--kong-error)]">
          {error}
        </p>
      )}
    </div>
  );
}

const baseFieldStyles =
  "w-full rounded-[14px] border border-[var(--border-subtle)] bg-white px-4 py-3 text-sm text-[var(--kong-ink)] outline-none transition placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-copper)] focus:ring-2 focus:ring-[var(--kong-copper)]/10";

export function AdminInput(
  props: InputHTMLAttributes<HTMLInputElement>
) {
  return <input {...props} className={`${baseFieldStyles} ${props.className ?? ""}`} />;
}

export function AdminTextarea(
  props: TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={`${baseFieldStyles} min-h-32 resize-y ${props.className ?? ""}`}
    />
  );
}

export function AdminSelect(
  props: SelectHTMLAttributes<HTMLSelectElement>
) {
  return (
    <select
      {...props}
      className={`${baseFieldStyles} ${props.className ?? ""}`}
    />
  );
}