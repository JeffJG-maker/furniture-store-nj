import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Hero = () => {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoaded(true);
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="grid min-h-[90vh] grid-cols-1 items-center gap-10 overflow-hidden px-[4%] py-[5%] lg:grid-cols-2">

            {/* Hero Content */}
            <div
                className={`max-w-[600px] transition-all duration-1000 ease-out ${loaded
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-12 opacity-0"
                    }`}
            >
                <p className="text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                    Modern Living
                </p>

                <h1
                    className={`mt-3 text-[clamp(2.8rem,5vw,5rem)] font-light leading-[1.1] text-[#4d4b4a] transition-all duration-1000 ease-out ${loaded
                            ? "translate-y-0 opacity-100"
                            : "translate-y-6 opacity-0"
                        }`}
                    style={{ transitionDelay: "150ms" }}
                >
                    Stunning & Modern Furniture
                </h1>

                <p
                    className={`mt-6 max-w-[500px] text-[1.05rem] leading-[1.8] text-[#817c78] transition-all duration-1000 ease-out ${loaded
                            ? "translate-y-0 opacity-100"
                            : "translate-y-6 opacity-0"
                        }`}
                    style={{ transitionDelay: "300ms" }}
                >
                    Create your perfect space with our stylish and comfortable designs.
                </p>

                <Link
                    to="/shop"
                    className={`mt-8 inline-block rounded-[4px] bg-[#da7d37] px-7 py-3 text-[1rem] text-white no-underline transition-all duration-1000 ease-out hover:-translate-y-1 hover:bg-[#c96f2f] ${loaded
                            ? "translate-y-0 opacity-100"
                            : "translate-y-6 opacity-0"
                        }`}
                    style={{ transitionDelay: "450ms" }}
                >
                    Shop Now
                </Link>
            </div>

            {/* Hero Image */}
            <div
                className={`h-full min-h-[450px] overflow-hidden transition-all duration-[1200ms] ease-out ${loaded
                        ? "translate-x-0 scale-100 opacity-100"
                        : "translate-x-12 scale-105 opacity-0"
                    }`}
                style={{ transitionDelay: "100ms" }}
            >
                <img
                    src="/pictures/backgroundfurniture.jpeg"
                    alt="Modern furniture"
                    className="h-full w-full object-cover"
                />
            </div>

        </section>
    );
};

export default Hero;