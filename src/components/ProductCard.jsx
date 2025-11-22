import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 flex flex-col">
      <img className="h-48 w-full object-cover rounded" src={product.image} alt="" />

      <h3 className="font-semibold mt-3">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.short}</p>

      <div className="flex justify-between items-center mt-auto">
        <p className="font-bold">${product.price}</p>
        <Link
          to={`/products/${product.id}`}
          className="px-3 py-1 bg-blue-600 text-white text-sm rounded"
        >
          View
        </Link>
      </div>
    </div>
  );
}
