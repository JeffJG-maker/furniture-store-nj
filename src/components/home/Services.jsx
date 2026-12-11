import useScrollReveal from "../../hooks/useScrollReveal";

const services = [
    {
        icon: "fas fa-truck",
        title: "Free Delivery",
        description: "Enjoy free delivery on all orders.",
    },
    {
        icon: "fas fa-award",
        title: "High Quality",
        description: "Furniture made with quality materials.",
    },
    {
        icon: "fas fa-tag",
        title: "Best Prices",
        description: "Get stylish furniture at affordable prices.",
    },
];

const Services = () => {
    const { elementRef, isVisible } = useScrollReveal();

    return (
        <section
            ref={elementRef}
            className={`scroll-reveal ${isVisible ? "visible" : ""
                } grid grid-cols-1 gap-6 bg-[#f1ecea] px-[4%] py-16 sm:grid-cols-3`}
        >
            {services.map((service) => (
                <div
                    key={service.title}
                    className="flex flex-col items-center justify-center px-6 py-8 text-center"
                >
                    <i className={`${service.icon} text-[1.7rem] text-[#da7d37]`} />

                    <h3 className="mt-4 text-[1.15rem] font-medium text-[#4d4b4a]">
                        {service.title}
                    </h3>

                    <p className="mt-2 max-w-[250px] text-[0.9rem] leading-7 text-[#817c78]">
                        {service.description}
                    </p>
                </div>
            ))}
        </section>
    );
};

export default Services;