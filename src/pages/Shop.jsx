import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useScrollReveal from "../hooks/useScrollReveal";

const products = [
    {
        id: 1,
        name: "Modern Sofa",
        category: "Sofas",
        price: "$450",
        image: "/pictures/product1.jpeg",
    },
    {
        id: 2,
        name: "Luxury Chair",
        category: "Chairs",
        price: "$280",
        image: "/pictures/product2.jpeg",
    },
    {
        id: 3,
        name: "Wooden Table",
        category: "Tables",
        price: "$520",
        image: "/pictures/product3.jpeg",
    },
    {
        id: 4,
        name: "Comfort Sofa",
        category: "Sofas",
        price: "$620",
        image: "/pictures/product4.jpeg",
    },
];

const categories = ["All", "Sofas", "Chairs", "Tables"];

const Shop = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const { elementRef, isVisible } = useScrollReveal();

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [selectedCategory, searchTerm]);

    return (
        <div className="min-h-screen bg-[#fbf6f2]">

            {/* Page Header */}
            <section className="px-[4%] pb-10 pt-16 text-center">
                <p className="mb-3 text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                    Our Collection
                </p>

                <h1 className="text-[2.8rem] font-normal text-[#4d4b4a]">
                    Shop Furniture
                </h1>

                <p className="mx-auto mt-4 max-w-[600px] text-[1rem] leading-7 text-[#817c78]">
                    Discover furniture designed to bring comfort, beauty and character
                    into your space.
                </p>
            </section>

            {/* Search & Categories */}
            <section className="px-[4%] pb-12">
                <div className="flex flex-col gap-6 border-y border-[#e9e3df] py-6 md:flex-row md:items-center md:justify-between">

                    <div className="relative w-full md:max-w-[320px]">
                        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-[0.9rem] text-[#817c78]" />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search furniture..."
                            className="w-full border border-[#ded8d4] bg-transparent py-3 pl-11 pr-4 text-[0.9rem] text-[#4d4b4a] outline-none transition-colors duration-300 focus:border-[#da7d37]"
                        />
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setSelectedCategory(category)}
                                className={`border px-5 py-2.5 text-[0.9rem] transition-all duration-300 ${selectedCategory === category
                                        ? "border-[#da7d37] bg-[#da7d37] text-white"
                                        : "border-[#ded8d4] bg-transparent text-[#817c78] hover:border-[#da7d37] hover:text-[#da7d37]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                </div>
            </section>

            {/* Products */}
            <section
                ref={elementRef}
                className="px-[4%] pb-20"
            >
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {filteredProducts.map((product, index) => (
                            <Link
                                key={product.id}
                                to={`/product/${product.id}`}
                                className={`group block no-underline transition-all duration-700 ${isVisible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-10 opacity-0"
                                    }`}
                                style={{
                                    transitionDelay: `${index * 120}ms`,
                                }}
                            >
                                <div className="h-[360px] overflow-hidden bg-white">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="pt-4">
                                    <p className="text-[0.8rem] uppercase tracking-wider text-[#da7d37]">
                                        {product.category}
                                    </p>

                                    <h2 className="mt-1 text-[1.1rem] font-normal text-[#4d4b4a]">
                                        {product.name}
                                    </h2>

                                    <p className="mt-2 text-[0.95rem] text-[#817c78]">
                                        {product.price}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center">
                        <i className="fas fa-search text-[2rem] text-[#da7d37]" />

                        <h2 className="mt-5 text-[1.5rem] text-[#4d4b4a]">
                            No furniture found
                        </h2>

                        <p className="mt-2 text-[#817c78]">
                            Try another search or category.
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Shop;