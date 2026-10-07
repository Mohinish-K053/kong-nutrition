import { notFound } from "next/navigation";

import { ProductMediaManager } from "@/components/admin/products/product-media-manager";
import { ProductEditor } from "@/components/admin/products/product-editor";
import {
    getAdminCategories,
    getAdminProduct,
} from "@/lib/admin/products";

export const dynamic = "force-dynamic";

type AdminProductPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AdminProductPage({
    params,
}: AdminProductPageProps) {
    const { id } = await params;

    const [product, categories] =
        await Promise.all([
            getAdminProduct(id),
            getAdminCategories(),
        ]);

    if (!product) {
        notFound();
    }

    return (
        <>
            <ProductEditor
                product={product}
                categories={categories}
            />

            <div className="mx-auto w-full max-w-[1600px] px-4 pb-12 sm:px-6 lg:px-8">
                <ProductMediaManager
                    productId={product.id}
                    productName={product.name}
                    initialImages={
                        product.images
                    }
                />
            </div>
        </>
    );
}