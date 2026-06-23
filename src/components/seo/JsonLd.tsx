export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD wird sicher serialisiert eingebettet
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
