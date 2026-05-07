import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group">
        <div className="overflow-hidden rounded-2xl bg-gray-50">
          <img
            src={product.image}
            className="h-[280px] w-full object-cover group-hover:scale-105 transition duration-500"
          />
        </div>

        <div className="mt-3">
          <h3 className="font-medium">{product.name}</h3>
          <p className="text-gray-500">€{product.price}</p>
        </div>
      </div>
    </Link>
  );
}