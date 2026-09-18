export function OrganizationJsonLd() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://kong-nutrition.vercel.app";

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kong Nutrition",
    url: siteUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}