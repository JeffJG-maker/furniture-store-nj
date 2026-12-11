import useScrollReveal from "../hooks/useScrollReveal";

const About = () => {
    const {
        elementRef: introRef,
        isVisible: introVisible,
    } = useScrollReveal();

    const {
        elementRef: valuesRef,
        isVisible: valuesVisible,
    } = useScrollReveal();

    return (
        <div className="min-h-screen bg-[#fbf6f2]">

            {/* Intro */}
            <section
                ref={introRef}
                className={`scroll-reveal ${introVisible ? "visible" : ""
                    } px-[4%] py-20`}
            >
                <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-2">

                    <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                            About Us
                        </p>

                        <h1 className="mt-3 text-[2.8rem] font-normal leading-tight text-[#4d4b4a]">
                            Furniture Made for Beautiful Spaces
                        </h1>

                        <p className="mt-6 text-[1rem] leading-8 text-[#817c78]">
                            We believe furniture should be more than something you place
                            inside your home. It should bring comfort, personality and
                            beauty into the spaces where life happens.
                        </p>

                        <p className="mt-4 text-[1rem] leading-8 text-[#817c78]">
                            Our collection brings together modern designs, quality
                            materials and timeless pieces created to complement the way
                            you live.
                        </p>
                    </div>

                    <div className="h-[500px] overflow-hidden">
                        <img
                            src="/pictures/backgroundfurniture.jpeg"
                            alt="Furniture interior"
                            className="h-full w-full object-cover"
                        />
                    </div>

                </div>
            </section>

            {/* Values */}
            <section
                ref={valuesRef}
                className={`scroll-reveal ${valuesVisible ? "visible" : ""
                    } bg-[#f1ecea] px-[4%] py-20`}
            >
                <div className="mx-auto max-w-[1200px]">

                    <div className="text-center">
                        <p className="text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                            What We Stand For
                        </p>

                        <h2 className="mt-3 text-[2.2rem] font-normal text-[#4d4b4a]">
                            Designed Around You
                        </h2>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">

                        <div className="bg-[#fbf6f2] px-7 py-10 text-center">
                            <i className="fas fa-gem text-[1.8rem] text-[#da7d37]" />

                            <h3 className="mt-5 text-[1.15rem] text-[#4d4b4a]">
                                Quality
                            </h3>

                            <p className="mt-3 text-[0.9rem] leading-7 text-[#817c78]">
                                We focus on quality materials and thoughtful designs that
                                are made to last.
                            </p>
                        </div>

                        <div className="bg-[#fbf6f2] px-7 py-10 text-center">
                            <i className="fas fa-couch text-[1.8rem] text-[#da7d37]" />

                            <h3 className="mt-5 text-[1.15rem] text-[#4d4b4a]">
                                Comfort
                            </h3>

                            <p className="mt-3 text-[0.9rem] leading-7 text-[#817c78]">
                                Every piece is selected with everyday comfort and usability
                                in mind.
                            </p>
                        </div>

                        <div className="bg-[#fbf6f2] px-7 py-10 text-center">
                            <i className="fas fa-leaf text-[1.8rem] text-[#da7d37]" />

                            <h3 className="mt-5 text-[1.15rem] text-[#4d4b4a]">
                                Timeless Style
                            </h3>

                            <p className="mt-3 text-[0.9rem] leading-7 text-[#817c78]">
                                We choose designs that can remain beautiful as your space
                                evolves.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
};

export default About;