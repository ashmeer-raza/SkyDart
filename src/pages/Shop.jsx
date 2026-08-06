import Filter from "../components/Filter";
import ProductCard from "../components/productCard";
import ProductCardSkeleton from "../components/ProductCardSkeleton";
import { useProducApi } from "../hooks/productsHook";

const Shop = () => {
  let { data, isPending } = useProducApi();

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Filter />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isPending
          ? Array.from({ length: 8 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))
          : data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
      </div>
    </div>
  );
};

export default Shop;
