import { useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const Contact = () => {
    const { elementRef, isVisible } = useScrollReveal();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Contact form submitted:", formData);
    };

    return (
        <div className="min-h-screen bg-[#fbf6f2]">

            {/* Header */}
            <section className="px-[4%] pb-10 pt-16 text-center">
                <p className="text-sm uppercase tracking-[0.2em] text-[#da7d37]">
                    Get In Touch
                </p>

                <h1 className="mt-3 text-[2.8rem] font-normal text-[#4d4b4a]">
                    Contact Us
                </h1>

                <p className="mx-auto mt-4 max-w-[600px] text-[1rem] leading-7 text-[#817c78]">
                    Have a question about our furniture? We'd love to hear from you.
                </p>
            </section>

            {/* Contact Content */}
            <section
                ref={elementRef}
                className={`scroll-reveal ${isVisible ? "visible" : ""
                    } px-[4%] pb-20`}
            >
                <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 lg:grid-cols-2">

                    {/* Contact Information */}
                    <div className="bg-[#f1ecea] p-8 md:p-10">
                        <p className="text-sm uppercase tracking-[0.15em] text-[#da7d37]">
                            Let's Talk
                        </p>

                        <h2 className="mt-3 text-[2rem] font-normal text-[#4d4b4a]">
                            We'd love to hear from you.
                        </h2>

                        <p className="mt-5 max-w-[500px] text-[0.95rem] leading-8 text-[#817c78]">
                            Whether you need help choosing a piece, have a question about
                            an order, or simply want to learn more about us, feel free to
                            reach out.
                        </p>

                        <div className="mt-10 space-y-7">

                            <div className="flex gap-4">
                                <i className="fas fa-envelope mt-1 text-[#da7d37]" />

                                <div>
                                    <h3 className="text-[0.95rem] text-[#4d4b4a]">
                                        Email
                                    </h3>

                                    <p className="mt-1 text-[0.9rem] text-[#817c78]">
                                        hello@furniture.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <i className="fas fa-phone mt-1 text-[#da7d37]" />

                                <div>
                                    <h3 className="text-[0.95rem] text-[#4d4b4a]">
                                        Phone
                                    </h3>

                                    <p className="mt-1 text-[0.9rem] text-[#817c78]">
                                        +234 800 000 0000
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <i className="fas fa-map-marker-alt mt-1 text-[#da7d37]" />

                                <div>
                                    <h3 className="text-[0.95rem] text-[#4d4b4a]">
                                        Address
                                    </h3>

                                    <p className="mt-1 text-[0.9rem] text-[#817c78]">
                                        Lagos, Nigeria
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-10 flex gap-5">
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="text-[1.1rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                <i className="fab fa-instagram" />
                            </a>

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="text-[1.1rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                <i className="fab fa-facebook-f" />
                            </a>

                            <a
                                href="#"
                                aria-label="Twitter"
                                className="text-[1.1rem] text-[#817c78] transition-colors duration-300 hover:text-[#da7d37]"
                            >
                                <i className="fab fa-twitter" />
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white p-8 md:p-10"
                    >
                        <h2 className="text-[1.7rem] font-normal text-[#4d4b4a]">
                            Send Us a Message
                        </h2>

                        <div className="mt-8 space-y-5">

                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-[0.85rem] text-[#4d4b4a]"
                                >
                                    Your Name
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full border border-[#ded8d4] bg-transparent px-4 py-3 text-[0.9rem] text-[#4d4b4a] outline-none transition-colors duration-300 focus:border-[#da7d37]"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-[0.85rem] text-[#4d4b4a]"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full border border-[#ded8d4] bg-transparent px-4 py-3 text-[0.9rem] text-[#4d4b4a] outline-none transition-colors duration-300 focus:border-[#da7d37]"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="subject"
                                    className="mb-2 block text-[0.85rem] text-[#4d4b4a]"
                                >
                                    Subject
                                </label>

                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this about?"
                                    required
                                    className="w-full border border-[#ded8d4] bg-transparent px-4 py-3 text-[0.9rem] text-[#4d4b4a] outline-none transition-colors duration-300 focus:border-[#da7d37]"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-[0.85rem] text-[#4d4b4a]"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message..."
                                    rows="6"
                                    required
                                    className="w-full resize-none border border-[#ded8d4] bg-transparent px-4 py-3 text-[0.9rem] text-[#4d4b4a] outline-none transition-colors duration-300 focus:border-[#da7d37]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#da7d37] px-6 py-4 text-sm text-white transition-colors duration-300 hover:bg-[#c96f2f]"
                            >
                                Send Message
                            </button>

                        </div>
                    </form>

                </div>
            </section>
        </div>
    );
};

export default Contact;