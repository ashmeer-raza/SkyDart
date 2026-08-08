import React from "react";
import { Search } from "lucide-react";
import { useProducApi } from "../hooks/productsHook";

const Filter = () => {

  let {filterProducts} = useProducApi()

  return (
    <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-5 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
      {/* Search */}
      <div className="relative w-full md:w-96">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
        />

        <input
        onChange={(e)=>filterProducts(e.target.value)}
          type="text"
          placeholder="Search products..."
          className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-3 pl-11 pr-4 text-white outline-none transition focus:border-amber-400"
        />
      </div>

      {/* Category */}
      <div className="flex w-full md:w-auto items-center gap-3">
        <label className="font-medium text-zinc-300">Category</label>

        <select className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-white outline-none transition focus:border-amber-400">
          <option value="">All</option>
          <option value="beauty">Beauty</option>
          <option value="groceries">Groceries</option>
          <option value="furniture">Furniture</option>
        </select>
        <button className="w-full md:w-auto rounded-xl bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300">
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default Filter;
