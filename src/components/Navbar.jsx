import React from "react";
import { NavLink } from "react-router";
import { LogOut } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#111111]  border-zinc-800 backdrop-blur-xl bg-zinc-950/60">
      <div className="max-w-7xl mx-auto h-16 px-8 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide text-white cursor-pointer">
          Sky<span className="text-amber-400">Dart</span>
        </h1>

        {/* Links */}
        <div className="flex items-center gap-10 font-medium">
          <NavLink
            to="/main"
            end
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                  : "text-zinc-400 hover:text-white"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/main/shop"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                  : "text-zinc-400 hover:text-white"
              }`
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/main/about"
            className={({ isActive }) =>
              `transition duration-300 ${
                isActive
                  ? "text-amber-400 border-b-2 border-amber-400 pb-1"
                  : "text-zinc-400 hover:text-white"
              }`
            }
          >
            About
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <p className="text-white font-medium">
            Hey <strong className="text-amber-400">Bro</strong>
          </p>

          <button className="px-5 py-2 rounded-lg bg-amber-400 text-black font-semibold hover:bg-amber-300 transition">
            Cart
          </button>
          <LogOut size={18} className="cursor-pointer" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
