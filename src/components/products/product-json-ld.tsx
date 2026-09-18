interface ProductJsonLdProps {
    name: string;
    description: string | null;
    slug: string;
    productCode: string | null;
    brand: string | null;
    imageUrls: string[];
    price: number | null;
    variants: {
        sku: string;
        mrp: number;
        sale_price: number | null;
    }[];
}

export function ProductJsonLd({
    name,
    description,
    slug,
    productCode,
    brand,
    imageUrls,
    price,
    variants,
}: ProductJsonLdProps) {
    const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL ??
        "https://kong-nutrition.vercel.app";

    const offers =
        variants.length > 0
            ? variants.map((variant) => ({
                  "@type": "Offer",
                  url: `${siteUrl}/shop/${slug}`,
                  priceCurrency: "INR",
                  price: variant.sale_price ?? variant.mrp,
                  sku: variant.sku,
                  availability:
                      "https://schema.org/OutOfStock",
              }))
            : price !== null
              ? [
                    {
                        "@type": "Offer",
                        url: `${siteUrl}/shop/${slug}`,
                        priceCurrency: "INR",
                        price,
                        ...(productCode
                            ? { sku: productCode }
                            : {}),
                        availability:
                            "https://schema.org/OutOfStock",
                    },
                ]
              : [];

    const product = {
        "@context": "https://schema.org",
        "@type": "Product",
        name,
        description: description ?? undefined,
        url: `${siteUrl}/shop/${slug}`,
        ...(brand
            ? {
                  brand: {
                      "@type": "Brand",
                      name: brand,
                  },
              }
            : {}),
        ...(productCode ? { sku: productCode } : {}),
        ...(imageUrls.length > 0
            ? { image: imageUrls }
            : {}),
        ...(offers.length > 0 ? { offers } : {}),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(product).replace(
                    /</g,
                    "\\u003c"
                ),
            }}
        />
    );
}