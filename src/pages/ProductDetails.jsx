import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import useScrollReveal from "../hooks/useScrollReveal";
import { useCart } from "../context/useCart"

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2,
    }).format(price);
};

const ProductDetails = () => {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const {
        elementRef: productRef,
        isVisible: productVisible,
    } = useScrollReveal();

    const {
        elementRef: descriptionRef,
        isVisible: descriptionVisible,
    } = useScrollReveal();

    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);

                const response = await fetch(`${API_URL}/api/products/${id}`);
                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.message || "Unable to retrieve product."
                    );
                }

                setProduct(result.data);
                setSelectedImage(result.data.image);
                setQuantity(1);
            } catch (error) {
                setError(error.message || "Something went wrong.");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id]);

    const increaseQuantity = () => {
        setQuantity((current) =>
            current < product.stock ? current + 1 : current
        );
    };

    const decreaseQuantity = () => {
        setQuantity((current) => Math.max(1, current - 1));
    };

    const handleAddToCart = () => {
        if (!product || product.stock < 1) return;

        addToCart(
            {
                ...product,
                id: product._id,
            },
            quantity
        );
    };

    if (loading) {
        return (
            <section className="flex min-h-[70vh] flex-col items-center justify-center px-[4%] text-center">
                <i className="fas fa-spinner fa-spin text-[2rem] text-[#da7d37]" />

                <p className="mt-5 text-[#817c78]">
                    Loading product details...
                </p>
            </section>
        );
    }

    if (error || !product) {
        return (
            <section className="flex min-h-[70vh] flex-col items-center justify-center px-[4%] text-center">
                <h1 className="text-[2rem] text-[#4d4b4a]">
                    Product Not Found
                </h1>

                <p className="mt-3 text-[#817c78]">
                    {error || "The product you're looking for doesn't exist."}
                </p>

                <Link
                    to="/shop"
                    className="mt-6 bg-[#da7d37] px-6 py-3 text-white no-underline"
                >
                    Back to Shop
                </Link>
            </section>
        );
    }

    const productImages = product.image ? [product.image] : [];
    const outOfStock = product.stock < 1;

    return (
        <div className="bg-[#fbf6f2]">

            <section
                ref={productRef}
                className={`scroll-reveal ${productVisible ? "visible" : ""
                    } grid grid-cols-1 gap-12 px-[4%] py-16 lg:grid-cols-2`}
            >

                <div>
                    <div className="relative h-[550px] overflow-hidden bg-white">
                        {outOfStock && (
                            <div className="absolute left-5 top-5 z-10 bg-[#4d4b4a] px-4 py-2 text-sm text-white">
                                Out of Stock
                            </div>
                        )}

                        <img
                            src={selectedImage}
                            alt={product.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-4">
                        {productImages.map((image, index) => (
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

                <div className="flex flex-col justify-center">
                    <p className="text-sm uppercase tracking-[0.15em] text-[#da7d37]">
                        {product.category}
                    </p>

                    <h1 className="mt-3 text-[2.8rem] font-normal text-[#4d4b4a]">
                        {product.name}
                    </h1>

                    <p className="mt-5 text-[1.5rem] text-[#4d4b4a]">
                        {formatPrice(product.price)}
                    </p>

                    <p className="mt-6 max-w-[600px] text-[0.95rem] leading-8 text-[#817c78]">
                        {product.description}
                    </p>

                    <div className="mt-8">
                        <h3 className="mb-3 text-[0.95rem] text-[#4d4b4a]">
                            Availability
                        </h3>

                        <p className={`text-sm ${outOfStock ? "text-red-600" : "text-[#817c78]"
                            }`}>
                            {outOfStock
                                ? "Currently unavailable"
                                : `${product.stock} items available`}
                        </p>
                    </div>

                    <div className="mt-7">
                        <h3 className="mb-4 text-[0.95rem] text-[#4d4b4a]">
                            Quantity
                        </h3>

                        <div className="flex w-fit items-center border border-[#ded8d4]">
                            <button
                                type="button"
                                onClick={decreaseQuantity}
                                disabled={quantity <= 1}
                                className="px-4 py-2 text-[#4d4b4a] disabled:opacity-40"
                            >
                                −
                            </button>

                            <span className="min-w-[45px] text-center text-sm">
                                {quantity}
                            </span>

                            <button
                                type="button"
                                onClick={increaseQuantity}
                                disabled={quantity >= product.stock}
                                className="px-4 py-2 text-[#4d4b4a] disabled:opacity-40"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={handleAddToCart}
                            disabled={outOfStock}
                            className="flex-1 bg-[#da7d37] px-7 py-4 text-sm text-white transition-colors duration-300 hover:bg-[#c96f2f] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {outOfStock ? "Out of Stock" : "Add to Cart"}
                        </button>

                        <Link
                            to="/cart"
                            className="flex-1 border border-[#da7d37] px-7 py-4 text-center text-sm text-[#da7d37] no-underline transition-colors duration-300 hover:bg-[#da7d37] hover:text-white"
                        >
                            View Cart
                        </Link>
                    </div>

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