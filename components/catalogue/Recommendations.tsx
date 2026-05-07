import Link from "next/link";

export default function Recommendations({ items }: any) {
  return (
    <div className="mt-20">
      <h2 className="text-2xl font-semibold mb-6">
        Recommended for you
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {items.map((p: any) => (
          <Link key={p.id} href={`/products/${p.slug}`}>
            <div className="border rounded-xl overflow-hidden">
              <img
                src={p.image}
                className="h-40 w-full object-cover"
              />
              <div className="p-3">
                <p className="font-medium">{p.name}</p>
                <p className="text-gray-500">€{p.price}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}