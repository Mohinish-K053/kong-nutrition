import { ProductEditor } from "@/components/admin/products/product-editor";
import { getAdminCategories } from "@/lib/admin/products";

export const dynamic = "force-dynamic";

export default async function NewAdminProductPage() {
  const categories = await getAdminCategories();

  return (
    <ProductEditor
      product={null}
      categories={categories}
    />
  );
}