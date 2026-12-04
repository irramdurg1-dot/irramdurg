import { createFileRoute } from "@tanstack/react-router";
import { Outlet, Link } from "@tanstack/react-router";
import { catalogueCategories, shopContent, type Collection } from "@/data/catalogue";
import { SITE_URL, getCategorySEO, generateBreadcrumbSchema, generateProductSchema } from "@/lib/seo";

function normalizeSrc(src: string) {
  if (!src) return "";
  if (src.startsWith("/public/")) {
    return src.replace(/^\/public/, "");
  }
  return src;
}

export const Route = createFileRoute("/category/$categoryId")({
  validateSearch: (search) => ({}),
  beforeLoad: ({ params }) => {
    const validCategories = catalogueCategories.map((c) => c.id);
    if (!validCategories.includes(params.categoryId)) {
      throw new Error("Category not found");
    }
  },
  head: ({ params }) => {
    const category = catalogueCategories.find((c) => c.id === params.categoryId);
    if (!category) {
      return { title: "Category Not Found | IR RAMDURG " };
    }

    const seo = getCategorySEO(category);
    const breadcrumbs = generateBreadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: category.name, url: seo.canonicalUrl },
    ]);

    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { name: "keywords", content: seo.keywords.join(", ") },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: seo.canonicalUrl },
        { property: "og:image", content: seo.ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seo.title },
        { name: "twitter:description", content: seo.description },
        { name: "twitter:image", content: seo.ogImage },
        { name: "robots", content: "index, follow" },
      ],
      links: [
        { rel: "canonical", href: seo.canonicalUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(breadcrumbs),
        },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { categoryId } = Route.useParams();
  const category = catalogueCategories.find((c) => c.id === categoryId);
  const seo = category ? getCategorySEO(category) : null;

  if (!category) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold text-foreground">Category Not Found</h1>
          <p className="mt-2 text-muted-foreground">The category you're looking for doesn't exist.</p>
          <Link to="/" className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const collections = category.collections || [];

  const groupedCollections =
    category.id === "kids-wear"
      ? [
          {
            group: "boys",
            label: "BOYS COLLECTION",
            collections: collections.filter((c) => c.group === "boys"),
          },
          {
            group: "girls",
            label: "GIRLS COLLECTION",
            collections: collections.filter((c) => c.group === "girls"),
          },
        ]
      : [{ group: "all", label: "", collections }];

  return (
    <article className="category-page" aria-labelledby="category-heading">
      <header className="category-header">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            <li>
              <Link to="/" className="breadcrumb-link">Home</Link>
            </li>
            <li aria-current="page">
              <span className="breadcrumb-current">{category.name}</span>
            </li>
          </ol>
        </nav>
        <h1 id="category-heading" className="category-title">
          {seo?.h1 || category.name}
        </h1>
        {seo?.intro && <p className="category-intro">{seo.intro}</p>}
      </header>

      <div className="category-collections">
        {groupedCollections.map((group) => (
          <section key={group.group} className="collection-group" aria-labelledby={`${group.group}-label`}>
            {group.label && (
              <h2 id={`${group.group}-label`} className="collection-group-label">
                {group.label}
              </h2>
            )}
            <div className="collection-grid" role="list">
              {group.collections.map((collection: Collection) => (
                <article
                  key={collection.id}
                  className="collection-card"
                  role="listitem"
                  itemScope
                  itemType="https://schema.org/Product"
                >
                  <div className="collection-card-media">
                    {collection.image ? (
                      <img
                        src={normalizeSrc(collection.image)}
                        alt={collection.name}
                        className="collection-card-image"
                        loading="lazy"
                        itemProp="image"
                      />
                    ) : (
                      <div className="collection-image-placeholder">
                        <div className="placeholder-content">
                          <span className="placeholder-text">Add Photo</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="collection-card-info">
                    <h3 className="collection-card-name" itemProp="name">
                      {collection.name}
                    </h3>
                    {collection.description && (
                      <p className="collection-card-description" itemProp="description">
                        {collection.description}
                      </p>
                    )}
                    <Link
                      to={`/category/${category.id}/collection/${collection.id}`}
                      className="collection-card-link"
                      itemProp="url"
                    >
                      View Collection
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {collections.length === 0 && (
          <div className="empty-state">
            <p>No collections available in this category yet.</p>
          </div>
        )}
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": seo?.h1 || category.name,
          "description": seo?.description,
          "url": seo?.canonicalUrl,
          "mainEntity": {
            "@type": "ItemList",
            "itemListElement": collections.map((collection, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "item": {
                "@type": "Product",
                "name": collection.name,
                "image": collection.image
                  ? `${SITE_URL}${normalizeSrc(collection.image)}`
                  : undefined,
                "description": collection.description,
                "url": `${SITE_URL}/category/${category.id}/collection/${collection.id}`,
                "brand": {
                  "@type": "Brand",
                  "name": shopContent.showroomName,
                },
              },
            })),
          },
        }}
      />
    </article>
  );
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}