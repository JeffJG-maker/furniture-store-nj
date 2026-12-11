import { Link } from "react-router-dom";
import useScrollReveal from "../../hooks/useScrollReveal";

const products = [
    {
        id: 1,
        name: "Modern Sofa",
        price: "$450",
        image: "/pictures/product1.jpeg",
    },
    {
        id: 2,
        name: "Luxury Chair",
        price: "$280",
        image: "/pictures/product2.jpeg",
    },
    {
        id: 3,
        name: "Wooden Table",
        price: "$520",
        image: "/pictures/product3.jpeg",
    },
    {
        id: 4,
        name: "Comfort Sofa",
        price: "$620",
        image: "/pictures/product4.jpeg",
    },
];

const PopularProducts = () => {
    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section
            ref={elementRef}
            className={`scroll-reveal ${isVisible ? "visible" : ""
                } px-[4%] py-20`}
        >
            <div className="mb-10 flex items-end justify-between">
                <div>
                    <p className="mb-2 text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                        Our Collection
                    </p>

                    <h2 className="text-[2.3rem] font-normal text-[#4d4b4a]">
                        Popular Products
                    </h2>
                </div>

                <Link
                    to="/shop"
                    className="text-[0.95rem] text-[#817c78] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                >
                    View All →
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="group block overflow-hidden bg-white no-underline"
                    >
                        <div className="h-[350px] overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>

                        <div className="px-5 py-5">
                            <h3 className="text-[1.05rem] text-[#4d4b4a]">
                                {product.name}
                            </h3>

                            <p className="mt-2 text-[0.95rem] text-[#817c78]">
                                {product.price}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default PopularProducts;