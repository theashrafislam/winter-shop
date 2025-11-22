import { useParams } from "react-router-dom";
import products from "../data/products";
import { useToast } from "../providers/ToastProvider";
import { useState } from "react";

export default function ProductDetails() {
  const { id } = useParams();
  const { showToast } = useToast();
  const product = products.find((p) => p.id == id);

  // Active image state
  const [activeImage, setActiveImage] = useState(
    product.images ? product.images[0] : product.image
  );

  const handleOrder = () => {
    showToast("Order placed successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 px-4">
      
      {/* Left Side – Images */}
      <div>
        {/* Main Image */}
        <img
          className="w-full h-72 md:h-96 object-cover rounded-xl"
          src={activeImage}
          alt={product.name}
        />

        {/* Thumbnails */}
        <div className="grid grid-cols-3 gap-3 mt-3">
          {(product.images || [product.image]).map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setActiveImage(img)}
              className="h-20 w-full object-cover rounded-lg cursor-pointer border hover:opacity-80"
            />
          ))}
        </div>
      </div>

      {/* Right Side – Info */}
      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-gray-600 text-lg font-semibold">${product.price}</p>

        <p className="mt-4 text-gray-700 leading-relaxed">{product.description}</p>

        <div className="mt-6">
          <h3 className="font-semibold text-lg">Features:</h3>
          <ul className="list-disc ml-6 text-gray-600">
            {product.features.map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <p><strong>Material:</strong> {product.material}</p>
          <p className="mt-1"><strong>Sizes:</strong> {product.sizes.join(", ")}</p>
        </div>

        <button
          onClick={handleOrder}
          className="mt-6 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Order Now
        </button>
      </div>
    </div>
  );
}
