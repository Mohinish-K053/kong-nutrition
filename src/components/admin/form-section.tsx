import type { ReactNode } from "react";

type FormSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function FormSection({
  eyebrow,
  title,
  description,
  children,
}: FormSectionProps) {
  return (
    <section className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/75 shadow-[var(--shadow-soft)]">
      <div className="border-b border-[var(--border-subtle)] px-6 py-5 sm:px-7">
        {eyebrow && (
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--kong-copper)]">
            {eyebrow}
          </p>
        )}

        <h2 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-[var(--kong-plum)]">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--kong-muted)]">
            {description}
          </p>
        )}
      </div>

      <div className="p-6 sm:p-7">{children}</div>
    </section>
  );
}