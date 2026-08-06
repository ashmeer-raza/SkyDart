import { useState } from "react";

const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden shadow-md hover:border-amber-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="bg-zinc-950 p-6 flex justify-center">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-44 object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h2 className="text-white font-semibold text-lg line-clamp-2 h-14">
          {product.title}
        </h2>

        <div className="flex justify-between items-center mt-3">
          <span className="text-2xl font-bold text-amber-400">
            ${product.price}
          </span>

          <span className="text-zinc-400 text-sm">⭐ {product.rating}</span>
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-10 h-10 rounded-lg bg-zinc-800 text-white hover:bg-amber-400 hover:text-black transition"
          >
            −
          </button>

          <span className="text-xl font-semibold text-white">{quantity}</span>

          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="w-10 h-10 rounded-lg bg-zinc-800 text-white hover:bg-amber-400 hover:text-black transition"
          >
            +
          </button>
        </div>

        <button className="mt-6 w-full py-3 rounded-xl bg-amber-400 text-black font-semibold hover:bg-amber-300 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
