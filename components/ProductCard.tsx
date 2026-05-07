import Link from "next/link";

export default function ProductCard({ product }: any) {
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition group">
        
        <img
          src={product.image}
          className="h-64 w-full object-cover group-hover:scale-105 transition duration-500"
        />

        <div className="p-3">
          <h3 className="font-medium">{product.name}</h3>
          <p className="text-gray-500">€{product.price}</p>
        </div>

      </div>
    </Link>
  );
}