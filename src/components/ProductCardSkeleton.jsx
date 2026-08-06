const ProductCardSkeleton = () => {
  return (
    <div className="animate-pulse rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900">
      {/* Image */}
      <div className="h-56 bg-zinc-800"></div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Title */}
        <div className="space-y-2">
          <div className="h-5 w-4/5 rounded bg-zinc-700"></div>
          <div className="h-5 w-2/3 rounded bg-zinc-700"></div>
        </div>

        {/* Price & Rating */}
        <div className="flex justify-between items-center">
          <div className="h-7 w-20 rounded bg-zinc-700"></div>
          <div className="h-5 w-12 rounded bg-zinc-700"></div>
        </div>

        {/* Quantity */}
        <div className="flex justify-center items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-zinc-700"></div>
          <div className="h-6 w-6 rounded bg-zinc-700"></div>
          <div className="h-10 w-10 rounded-lg bg-zinc-700"></div>
        </div>

        {/* Button */}
        <div className="h-11 w-full rounded-xl bg-zinc-700"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
