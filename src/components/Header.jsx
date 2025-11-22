import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">

        <Link className="text-xl font-bold" to="/">Winter Shop</Link>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>

        {/* Menu */}
        <nav
          className={`absolute md:static bg-white md:bg-transparent left-0 w-full md:w-auto 
          md:flex md:space-x-6 px-6 md:px-0 py-6 md:py-0 shadow md:shadow-none
          transition-all duration-300 ease-in-out
          ${open ? "top-16 opacity-100" : "top-[-300px] opacity-0 md:opacity-100"}
          `}
        >
          <NavLink className="block py-2 text-lg" to="/" onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink className="block py-2 text-lg" to="/products" onClick={() => setOpen(false)}>
            Products
          </NavLink>
          <NavLink className="block py-2 text-lg" to="/about" onClick={() => setOpen(false)}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
