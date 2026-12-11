import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { cartCount } = useCart();

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="relative z-50 border-b border-[#f2f0f0] bg-[#fbf6f2]">
            <div className="flex h-[10vh] items-center justify-between px-[4%]">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="text-[2rem] font-normal text-[#4d4b4a] no-underline"
                >
                    Furniture
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-[2.5rem] md:flex">
                    <ul className="flex items-center gap-[2.5rem]">

                        <li>
                            <Link
                                to="/"
                                className="text-sm text-[#4d4b4a] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/about"
                                className="text-sm text-[#4d4b4a] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                About
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/shop"
                                className="text-sm text-[#4d4b4a] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Catalog
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                className="text-sm text-[#4d4b4a] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Contacts
                            </Link>
                        </li>

                    </ul>

                    {/* Cart */}
                    <Link
                        to="/cart"
                        className="relative text-sm text-[#5c5753] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                    >
                        <i className="fas fa-shopping-cart" />

                        {cartCount > 0 && (
                            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#da7d37] px-1 text-[0.65rem] text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </nav>

                {/* Mobile Controls */}
                <div className="flex items-center gap-5 md:hidden">

                    <Link
                        to="/cart"
                        onClick={closeMenu}
                        className="relative text-[1.15rem] text-[#5c5753]"
                    >
                        <i className="fas fa-shopping-cart" />

                        {cartCount > 0 && (
                            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#da7d37] px-1 text-[0.65rem] text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="text-[1.4rem] text-[#4d4b4a]"
                    >
                        <i
                            className={`fas ${menuOpen ? "fa-times" : "fa-bars"
                                }`}
                        />
                    </button>

                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`overflow-hidden border-t border-[#f2f0f0] bg-[#fbf6f2] transition-all duration-300 md:hidden ${menuOpen
                        ? "max-h-[350px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
            >
                <nav className="px-[4%] py-5">
                    <ul className="flex flex-col">

                        <li>
                            <Link
                                to="/"
                                onClick={closeMenu}
                                className="block border-b border-[#eee8e4] py-4 text-[0.95rem] text-[#4d4b4a] no-underline"
                            >
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/about"
                                onClick={closeMenu}
                                className="block border-b border-[#eee8e4] py-4 text-[0.95rem] text-[#4d4b4a] no-underline"
                            >
                                About
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/shop"
                                onClick={closeMenu}
                                className="block border-b border-[#eee8e4] py-4 text-[0.95rem] text-[#4d4b4a] no-underline"
                            >
                                Catalog
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/contact"
                                onClick={closeMenu}
                                className="block py-4 text-[0.95rem] text-[#4d4b4a] no-underline"
                            >
                                Contacts
                            </Link>
                        </li>

                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;