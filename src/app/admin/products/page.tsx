import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { getAdminProducts } from "@/lib/admin/products";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
    const products = await getAdminProducts();

    const isArchived = (product: (typeof products)[number]) =>
        product.catalog_status?.toLowerCase().includes("inactive") ?? false;

    const publishedCount = products.filter(
        (product) => product.is_published && !isArchived(product)
    ).length;

    const draftCount = products.filter(
        (product) => !product.is_published && !isArchived(product)
    ).length;

    const archivedCount = products.filter(isArchived).length;

    return (
        <div className="space-y-8">
            <section className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--kong-copper)]">
                        Commerce / Catalogue
                    </p>

                    <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                        Products
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--kong-muted)]">
                        Manage Kong products, catalogue visibility, pricing and the
                        product information used across the storefront.
                    </p>
                </div>

                <Link
                    href="/admin/products/new"
                    className="!text-white inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--kong-plum)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--kong-plum-soft)]"
                >
                    <Plus className="h-4 w-4" />
                    Add product
                </Link>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard label="Total products" value={products.length} />
                <MetricCard label="Published" value={publishedCount} />
                <MetricCard label="Drafts" value={draftCount} />
                <MetricCard label="Archived" value={archivedCount} />
            </section>

            <section className="overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-white/70 shadow-[var(--shadow-soft)]">
                <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="font-display text-xl font-semibold text-[var(--kong-plum)]">
                            Catalogue
                        </h2>
                        <p className="mt-1 text-sm text-[var(--kong-muted)]">
                            Products currently stored in the Kong catalogue.
                        </p>
                    </div>

                    <div className="relative w-full lg:w-80">
                        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--kong-muted)]" />
                        <input
                            type="search"
                            placeholder="Search products..."
                            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--kong-porcelain)] pl-11 pr-4 text-sm outline-none transition placeholder:text-[var(--kong-muted)] focus:border-[var(--kong-copper)]"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left">
                        <thead>
                            <tr className="border-b border-[var(--border-subtle)] bg-[var(--kong-stone-light)]/60">
                                <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                                    Product
                                </th>
                                <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                                    Category
                                </th>
                                <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                                    Price
                                </th>
                                <th className="px-5 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                                    Status
                                </th>
                                <th className="px-5 py-4 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-b border-[var(--border-subtle)] last:border-b-0"
                                >
                                    <td className="px-5 py-5">
                                        <div>
                                            <p className="font-display text-sm font-semibold text-[var(--kong-plum)]">
                                                {product.name}
                                            </p>

                                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--kong-muted)]">
                                                {product.product_code ?? "NO PRODUCT CODE"}
                                            </p>
                                        </div>
                                    </td>

                                    <td className="px-5 py-5 text-sm text-[var(--kong-ink-soft)]">
                                        {product.category_name ?? "Uncategorised"}
                                    </td>

                                    <td className="px-5 py-5">
                                        <div className="text-sm font-semibold text-[var(--kong-ink)]">
                                            {formatPrice(product.sale_price)}
                                        </div>

                                        {product.mrp !== null &&
                                            product.mrp !== product.sale_price && (
                                                <div className="mt-1 text-xs text-[var(--kong-muted)] line-through">
                                                    {formatPrice(product.mrp)}
                                                </div>
                                            )}
                                    </td>

                                    <td className="px-5 py-5">
                                        <StatusBadge
                                            published={product.is_published}
                                            catalogStatus={product.catalog_status}
                                        />
                                    </td>

                                    <td className="px-5 py-5 text-right">
                                        <Link
                                            href={`/admin/products/${product.id}`}
                                            className="inline-flex rounded-full border border-[var(--border-medium)] px-4 py-2 text-xs font-semibold text-[var(--kong-plum)] transition hover:border-[var(--kong-copper)] hover:bg-[var(--kong-stone-light)]"
                                        >
                                            Edit
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {products.length === 0 && (
                    <div className="px-6 py-16 text-center">
                        <p className="font-display text-lg font-semibold text-[var(--kong-plum)]">
                            No products found
                        </p>
                        <p className="mt-2 text-sm text-[var(--kong-muted)]">
                            Add your first product to start building the catalogue.
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
}

function MetricCard({
    label,
    value,
}: {
    label: string;
    value: number;
}) {
    return (
        <div className="rounded-[22px] border border-[var(--border-subtle)] bg-white/70 p-5 shadow-[var(--shadow-soft)]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--kong-muted)]">
                {label}
            </p>

            <p className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--kong-plum)]">
                {value}
            </p>
        </div>
    );
}

function StatusBadge({
    published,
    catalogStatus,
}: {
    published: boolean;
    catalogStatus: string | null;
}) {
    const archived =
        catalogStatus?.toLowerCase().includes("inactive") ?? false;

    const status = archived
        ? "Archived"
        : published
            ? "Published"
            : "Draft";

    return (
        <span
            className={[
                "inline-flex rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                status === "Archived"
                    ? "bg-[var(--kong-stone)] text-[var(--kong-muted)]"
                    : status === "Published"
                        ? "bg-[var(--kong-plum)] text-white"
                        : "bg-[var(--kong-copper-light)]/30 text-[var(--kong-copper-dark)]",
            ].join(" ")}
        >
            {status}
        </span>
    );
}

function formatPrice(value: number | null) {
    if (value === null) {
        return "—";
    }

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(value);
}