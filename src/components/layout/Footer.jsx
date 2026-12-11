const Footer = () => {
    return (
        <footer className="border-t border-[#e9e3df] bg-[#fbf6f2] px-[4%] pt-14 pb-8">
            <div className="flex flex-col justify-between gap-10 md:flex-row">

                {/* Brand */}
                <div>
                    <h2 className="text-[2rem] font-normal text-[#4d4b4a]">
                        Furniture
                    </h2>

                    <p className="mt-4 max-w-[320px] text-[0.95rem] leading-7 text-[#817c78]">
                        Beautiful, comfortable and timeless furniture designed to
                        transform your space.
                    </p>
                </div>

                {/* Navigation */}
                <div>
                    <h3 className="mb-4 text-[1rem] font-medium text-[#4d4b4a]">
                        Quick Links
                    </h3>

                    <ul className="space-y-3">
                        <li>
                            <a
                                href="/"
                                className="text-[0.9rem] text-[#817c78] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Home
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                className="text-[0.9rem] text-[#817c78] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                About
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                className="text-[0.9rem] text-[#817c78] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Catalog
                            </a>
                        </li>

                        <li>
                            <a
                                href="#"
                                className="text-[0.9rem] text-[#817c78] no-underline transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h3 className="mb-4 text-[1rem] font-medium text-[#4d4b4a]">
                        Follow Us
                    </h3>

                    <div className="flex gap-5">
                        <a
                            href="#"
                            aria-label="Instagram"
                            className="text-[1.2rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                        >
                            <i className="fab fa-instagram" />
                        </a>

                        <a
                            href="#"
                            aria-label="Facebook"
                            className="text-[1.2rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                        >
                            <i className="fab fa-facebook-f" />
                        </a>

                        <a
                            href="#"
                            aria-label="Twitter"
                            className="text-[1.2rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                        >
                            <i className="fab fa-twitter" />
                        </a>

                        <a
                            href="#"
                            aria-label="Pinterest"
                            className="text-[1.2rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                        >
                            <i className="fab fa-pinterest-p" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="mt-12 flex flex-col gap-3 border-t border-[#e9e3df] pt-6 text-[0.85rem] text-[#817c78] sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © 2026 Furniture. All rights reserved.
                </p>

                <div className="flex gap-5">
                    <a
                        href="#"
                        className="no-underline transition-colors duration-300 hover:text-[#da7d37]"
                    >
                        Privacy Policy
                    </a>

                    <a
                        href="#"
                        className="no-underline transition-colors duration-300 hover:text-[#da7d37]"
                    >
                        Terms & Conditions
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;