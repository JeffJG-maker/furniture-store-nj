import { Link } from "react-router-dom";
import useScrollReveal from "../../hooks/useScrollReveal";

const TransformHome = () => {
    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section
            ref={elementRef}
            className={`scroll-reveal ${isVisible ? "visible" : ""
                } px-[4%] py-20`}
        >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                <div className="relative min-h-[420px] overflow-hidden">
                    <img
                        src="/pictures/new-arrivals.jpeg"
                        alt="New arrivals"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/25" />

                    <div className="relative flex h-full flex-col justify-end p-8">
                        <p className="mb-2 text-sm uppercase tracking-[0.15em] text-white">
                            Discover
                        </p>

                        <h3 className="text-[2rem] font-normal text-white">
                            New Arrivals
                        </h3>

                        <Link
                            to="/shop"
                            className="mt-5 w-fit text-[0.95rem] text-white underline underline-offset-4"
                        >
                            Shop Collection
                        </Link>
                    </div>
                </div>

                <div className="relative min-h-[420px] overflow-hidden">
                    <img
                        src="/pictures/minimalist-design.jpeg"
                        alt="Minimalist furniture design"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/25" />

                    <div className="relative flex h-full flex-col justify-end p-8">
                        <p className="mb-2 text-sm uppercase tracking-[0.15em] text-white">
                            Style
                        </p>

                        <h3 className="text-[2rem] font-normal text-white">
                            Minimalist Design
                        </h3>

                        <Link
                            to="/shop"
                            className="mt-5 w-fit text-[0.95rem] text-white underline underline-offset-4"
                        >
                            Explore More
                        </Link>
                    </div>
                </div>

                <div className="relative min-h-[420px] overflow-hidden">
                    <img
                        src="/pictures/special-offers.jpeg"
                        alt="Special furniture offers"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/25" />

                    <div className="relative flex h-full flex-col justify-end p-8">
                        <p className="mb-2 text-sm uppercase tracking-[0.15em] text-white">
                            Don't Miss Out
                        </p>

                        <h3 className="text-[2rem] font-normal text-white">
                            Special Offers
                        </h3>

                        <Link
                            to="/shop"
                            className="mt-5 w-fit text-[0.95rem] text-white underline underline-offset-4"
                        >
                            View Offers
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TransformHome;