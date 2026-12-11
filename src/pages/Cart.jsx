import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

const formatPrice = (price) => {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 2,
    }).format(price);
};

const Cart = () => {
    const {
        cartItems,
        removeFromCart,
        updateQuantity,
        cartTotal,
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <section className="flex min-h-[70vh] flex-col items-center justify-center px-[4%] text-center">
                <i className="fas fa-shopping-cart text-[3rem] text-[#da7d37]" />

                <h1 className="mt-6 text-[2rem] font-normal text-[#4d4b4a]">
                    Your Cart is Empty
                </h1>

                <p className="mt-3 text-[#817c78]">
                    You haven't added any furniture yet.
                </p>

                <Link
                    to="/shop"
                    className="mt-7 bg-[#da7d37] px-7 py-3 text-sm text-white no-underline"
                >
                    Continue Shopping
                </Link>
            </section>
        );
    }

    return (
        <section className="px-[4%] py-16">
            <div className="mb-10">
                <p className="text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                    Shopping Cart
                </p>

                <h1 className="mt-2 text-[2.5rem] font-normal text-[#4d4b4a]">
                    Your Cart
                </h1>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_350px]">

                <div className="space-y-6">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col gap-5 border-b border-[#e5dfdb] pb-6 sm:flex-row"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="h-[180px] w-full object-cover sm:w-[180px]"
                            />

                            <div className="flex flex-1 flex-col justify-between">
                                <div>
                                    <p className="text-[0.8rem] uppercase tracking-wider text-[#da7d37]">
                                        {item.category}
                                    </p>

                                    <h2 className="mt-1 text-[1.2rem] text-[#4d4b4a]">
                                        {item.name}
                                    </h2>

                                    <p className="mt-2 text-[#817c78]">
                                        {formatPrice(item.price)}
                                    </p>
                                </div>

                                <div className="mt-5 flex items-center justify-between">
                                    <div className="flex items-center border border-[#ded8d4]">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                            disabled={item.quantity <= 1}
                                            className="px-4 py-2 text-[#4d4b4a] disabled:opacity-40"
                                        >
                                            −
                                        </button>

                                        <span className="min-w-[40px] text-center text-sm">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                            disabled={item.quantity >= item.stock}
                                            className="px-4 py-2 text-[#4d4b4a] disabled:opacity-40"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-sm text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="h-fit bg-[#f1ecea] p-7">
                    <h2 className="text-[1.4rem] font-normal text-[#4d4b4a]">
                        Order Summary
                    </h2>

                    <div className="mt-6 flex justify-between border-b border-[#ded8d4] pb-4 text-sm">
                        <span className="text-[#817c78]">
                            Subtotal
                        </span>

                        <span className="text-[#4d4b4a]">
                            {formatPrice(cartTotal)}
                        </span>
                    </div>

                    <div className="mt-4 flex justify-between text-[1.1rem]">
                        <span className="text-[#4d4b4a]">
                            Total
                        </span>

                        <span className="text-[#4d4b4a]">
                            {formatPrice(cartTotal)}
                        </span>
                    </div>

                    <Link
                        to="/checkout"
                        className="mt-7 block w-full bg-[#da7d37] px-6 py-4 text-center text-sm text-white no-underline transition-colors duration-300 hover:bg-[#c96f2f]"
                    >
                        Proceed to Checkout
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default Cart;