import { ProductCard } from "@/components/products/product-card";
import { createClient } from "@/lib/supabase/server";

interface RelatedProductsProps {
  productId: string;
  categoryId: string | null;
}

export async function RelatedProducts({
  productId,
  categoryId,
}: RelatedProductsProps) {
  if (!categoryId) {
    return null;
  }

  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      slug,
      mrp,
      sale_price,
      category_id
    `)
    .eq("is_published", true)
    .eq("category_id", categoryId)
    .neq("id", productId)
    .order("created_at", { ascending: true })
    .limit(4);

  if (error || !products?.length) {
    return null;
  }

  return (
    <section className="mt-20 border-t border-white/10 pt-16">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
        You May Also Like
      </p>

      <h2 className="mt-3 text-3xl font-black uppercase md:text-4xl">
        Complete Your Stack
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            category="KONG NUTRITION"
            price={product.sale_price ?? product.mrp}
            href={`/shop/${product.slug}`}
          />
        ))}
      </div>
    </section>
  );
}