import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useScrollReveal from "../hooks/useScrollReveal";
import { useCart } from "../context/CartContext";

const products = [
    {
        id: 1,
        name: "Modern Sofa",
        price: 450,
        category: "Sofas",
        material: "Premium Fabric",
        description:
            "A beautifully designed modern sofa that combines comfort, simplicity and timeless style. Perfect for creating a warm and inviting living space.",
        images: [
            "/pictures/product1.jpeg",
            "/pictures/product1.jpeg",
            "/pictures/product1.jpeg",
        ],
    },
    {
        id: 2,
        name: "Luxury Chair",
        price: 280,
        category: "Chairs",
        material: "Premium Fabric",
        description:
            "A comfortable luxury chair designed with a clean and elegant appearance that complements both modern and classic interiors.",
        images: [
            "/pictures/product2.jpeg",
            "/pictures/product2.jpeg",
            "/pictures/product2.jpeg",
        ],
    },
    {
        id: 3,
        name: "Wooden Table",
        price: 520,
        category: "Tables",
        material: "Solid Wood",
        description:
            "A strong and beautifully crafted wooden table designed to bring natural warmth and functionality to your home.",
        images: [
            "/pictures/product3.jpeg",
            "/pictures/product3.jpeg",
            "/pictures/product3.jpeg",
        ],
    },
    {
        id: 4,
        name: "Comfort Sofa",
        price: 620,
        category: "Sofas",
        material: "Premium Fabric",
        description:
            "Designed for everyday comfort, this sofa combines a spacious seating experience with a refined modern aesthetic.",
        images: [
            "/pictures/product4.jpeg",
            "/pictures/product4.jpeg",
            "/pictures/product4.jpeg",
        ],
    },
];

const ProductDetails = () => {
    const { id } = useParams();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    const [selectedImage, setSelectedImage] = useState(
        product?.images[0]
    );

    const [selectedColor, setSelectedColor] = useState("Beige");
    const [selectedMaterial, setSelectedMaterial] = useState(
        product?.material || ""
    );
    const [quantity, setQuantity] = useState(1);

    const {
        elementRef: productRef,
        isVisible: productVisible,
    } = useScrollReveal();

    const {
        elementRef: descriptionRef,
        isVisible: descriptionVisible,
    } = useScrollReveal();

    const { addToCart } = useCart();

    if (!product) {
        return (
            <section className="flex min-h-[70vh] flex-col items-center justify-center px-[4%] text-center">
                <h1 className="text-[2rem] text-[#4d4b4a]">
                    Product Not Found
                </h1>

                <Link
                    to="/shop"
                    className="mt-6 bg-[#da7d37] px-6 py-3 text-white no-underline"
                >
                    Back to Shop
                </Link>
            </section>
        );
    }

    const increaseQuantity = () => {
        setQuantity((current) => current + 1);
    };

    const decreaseQuantity = () => {
        setQuantity((current) =>
            current > 1 ? current - 1 : 1
        );
    };

    return (
        <div className="bg-[#fbf6f2]">

            {/* Product Area */}
            <section
                ref={productRef}
                className={`scroll-reveal ${productVisible ? "visible" : ""
                    } grid grid-cols-1 gap-12 px-[4%] py-16 lg:grid-cols-2`}
            >

                {/* Gallery */}
                <div>
                    <div className="relative h-[550px] overflow-hidden bg-white">
                        <div className="absolute left-5 top-5 z-10 bg-[#da7d37] px-4 py-2 text-sm text-white">
                            15% OFF
                        </div>

                        <img
                            src={selectedImage}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-4">
                        {product.images.map((image, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setSelectedImage(image)}
                                className={`h-[110px] overflow-hidden border bg-white ${selectedImage === image
                                    ? "border-[#da7d37]"
                                    : "border-transparent"
                                    }`}
                            >
                                <img
                                    src={image}
                                    alt={`${product.name} view ${index + 1}`}
                                    className="h-full w-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Information */}
                <div className="flex flex-col justify-center">
                    <p className="text-sm uppercase tracking-[0.15em] text-[#da7d37]">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-[2.8rem] font-normal text-[#4d4b4a]">
                        {product.name}
                    </h1>

                    <p className="mt-5 text-[1.5rem] text-[#4d4b4a]">
                        ${product.price}
                    </p>

                    <p className="mt-6 max-w-[600px] text-[0.95rem] leading-8 text-[#817c78]">
                        {product.description}
                    </p>

                    {/* Color */}
                    <div className="mt-8">
                        <h3 className="mb-4 text-[0.95rem] text-[#4d4b4a]">
                            Color: {selectedColor}
                        </h3>

                        <div className="flex gap-3">
                            {["Beige", "Brown", "Grey"].map((color) => (
                                <button
                                    key={color}
                                    type="button"
                                    onClick={() => setSelectedColor(color)}
                                    className={`border px-4 py-2 text-sm ${selectedColor === color
                                        ? "border-[#da7d37] text-[#da7d37]"
                                        : "border-[#ded8d4] text-[#817c78]"
                                        }`}
                                >
                                    {color}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Material */}
                    <div className="mt-7">
                        <h3 className="mb-4 text-[0.95rem] text-[#4d4b4a]">
                            Material
                        </h3>

                        <button
                            type="button"
                            onClick={() => setSelectedMaterial(product.material)}
                            className="border border-[#da7d37] px-5 py-2 text-sm text-[#da7d37]"
                        >
                            {selectedMaterial}
                        </button>
                    </div>

                    {/* Quantity */}
                    <div className="mt-7">
                        <h3 className="mb-4 text-[0.95rem] text-[#4d4b4a]">
                            Quantity
                        </h3>

                        <div className="flex w-fit items-center border border-[#ded8d4]">
                            <button
                                type="button"
                                onClick={decreaseQuantity}
                                className="px-4 py-2 text-[#4d4b4a]"
                            >
                                −
                            </button>

                            <span className="min-w-[45px] text-center text-sm">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                onClick={increaseQuantity}
                                className="px-4 py-2 text-[#4d4b4a]"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={() => addToCart(product, quantity)}
                            className="flex-1 bg-[#da7d37] px-7 py-4 text-sm text-white transition-colors duration-300 hover:bg-[#c96f2f]"
                        >
                            Add to Cart
                        </button>

                        <button
                            type="button"
                            className="flex-1 border border-[#da7d37] px-7 py-4 text-sm text-[#da7d37] transition-colors duration-300 hover:bg-[#da7d37] hover:text-white"
                        >
                            Buy Now
                        </button>
                    </div>

                    {/* Services */}
                    <div className="mt-10 grid grid-cols-3 border-t border-[#e5dfdb] pt-7">
                        <div className="text-center">
                            <i className="fas fa-truck text-[#da7d37]" />
                            <p className="mt-2 text-[0.75rem] text-[#817c78]">
                                Free Delivery
                            </p>
                        </div>

                        <div className="border-x border-[#e5dfdb] text-center">
                            <i className="fas fa-shield-alt text-[#da7d37]" />
                            <p className="mt-2 text-[0.75rem] text-[#817c78]">
                                Quality Guaranteed
                            </p>
                        </div>

                        <div className="text-center">
                            <i className="fas fa-undo text-[#da7d37]" />
                            <p className="mt-2 text-[0.75rem] text-[#817c78]">
                                Easy Returns
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description */}
            <section
                ref={descriptionRef}
                className={`scroll-reveal ${descriptionVisible ? "visible" : ""
                    } border-t border-[#e5dfdb] px-[4%] py-16`}
            >
                <div className="max-w-[850px]">
                    <h2 className="text-[1.7rem] font-normal text-[#4d4b4a]">
                        Product Description
                    </h2>

                    <p className="mt-5 text-[0.95rem] leading-8 text-[#817c78]">
                        {product.description}
                    </p>
                </div>
            </section>
        </div>
    );
};

export default ProductDetails;