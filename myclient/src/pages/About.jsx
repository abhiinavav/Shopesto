
import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    ShoppingBag,
    ShieldCheck,
    Truck,
    Headphones,
    Check,
} from "lucide-react";

const About = () => {
    const principles = [
        {
            number: "01",
            title: "Thoughtful Selection",
            description:
                "A diverse collection of products designed to meet different needs, preferences and everyday requirements."
        },
        {
            number: "02",
            title: "A Simpler Experience",
            description:
                "An easy-to-navigate shopping experience that makes discovering and purchasing products straightforward."
        },
        {
            number: "03",
            title: "Customer Confidence",
            description:
                "Clear product information and a shopping journey designed around convenience and transparency."
        }
    ];

    const services = [
        {
            icon: ShoppingBag,
            title: "Curated Discovery",
            description: "Explore products across multiple categories in one place."
        },
        {
            icon: ShieldCheck,
            title: "Secure Shopping",
            description: "A checkout experience designed with customer confidence in mind."
        },
        {
            icon: Truck,
            title: "Order Convenience",
            description: "A straightforward process from placing an order to delivery."
        },
        {
            icon: Headphones,
            title: "Customer Assistance",
            description: "A dedicated contact point for questions and support."
        }
    ];

    return (
        <main className="bg-white text-[#202020]">

            {/* HERO */}
            <section className="bg-[#f7f6f3]">
                <div className="max-w-[1380px] mx-auto px-6 md:px-12 py-16 md:py-24">

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                        <div>
                            <div className="flex items-center gap-3 mb-7">
                                <span className="w-8 h-[2px] bg-orange-500" />
                                <span className="uppercase text-xs tracking-[2.5px] font-semibold text-gray-500">
                                    About Shopesto
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.13] tracking-tight">
                                A more thoughtful
                                <br />
                                way to <span className="text-orange-500">shop.</span>
                            </h1>

                            <p className="text-gray-600 text-base md:text-lg leading-8 mt-7 max-w-lg">
                                Shopesto brings together products from
                                different categories in one convenient
                                online destination. Our focus is simple:
                                make discovering and shopping for
                                everyday products easier.
                            </p>

                            <div className="flex flex-wrap items-center gap-6 mt-9">

                                <Link
                                    to="/product"
                                    className="bg-[#202020] text-white px-7 py-3.5
                                    rounded-md inline-flex items-center gap-3
                                    hover:bg-orange-500 transition duration-300"
                                >
                                    Explore Collection
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    to="/contact"
                                    className="text-sm font-semibold border-b
                                    border-gray-400 pb-1 hover:text-orange-500
                                    hover:border-orange-500 transition"
                                >
                                    Get in touch
                                </Link>

                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
                                alt="Modern retail shopping environment"
                                className="w-full h-[350px] md:h-[480px] object-cover"
                            />

                            <div className="absolute bottom-0 left-0 bg-white p-5 md:p-7 max-w-[270px]">
                                <p className="text-xs text-orange-500 uppercase tracking-[2px] font-semibold">
                                    The Shopesto approach
                                </p>
                                <p className="text-xl font-semibold mt-2">
                                    Convenience in every detail.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* BRAND INTRODUCTION */}
            <section className="max-w-[1380px] mx-auto px-6 md:px-12 py-20 md:py-28">

                <div className="grid md:grid-cols-12 gap-10 md:gap-16">

                    <div className="md:col-span-4">
                        <p className="text-xs uppercase tracking-[2px] font-semibold text-orange-500">
                            Our Story
                        </p>

                        <h2 className="text-3xl md:text-4xl font-semibold leading-tight mt-5">
                            Built around the way people shop today.
                        </h2>
                    </div>

                    <div className="md:col-span-8">

                        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
                            We believe online shopping should be
                            convenient, accessible and enjoyable.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8 mt-9">

                            <p className="text-gray-500 leading-8">
                                Shopesto was developed around the idea
                                of bringing different products together
                                through one accessible platform.
                                Instead of navigating multiple places,
                                customers can explore a variety of
                                products in one destination.
                            </p>

                            <p className="text-gray-500 leading-8">
                                From browsing the collection to placing
                                an order, we aim to provide an experience
                                that feels straightforward and convenient.
                                We're continuously working to improve
                                the way customers interact with our store.
                            </p>

                        </div>
                    </div>

                </div>
            </section>


            {/* LARGE IMAGE STORY */}
            <section className="px-6 md:px-12">
                <div className="max-w-[1380px] mx-auto">

                    <div className="relative overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600"
                            alt="Online retail and shopping"
                            className="w-full h-[300px] md:h-[510px] object-cover"
                        />

                        <div className="absolute inset-0 bg-black/35" />

                        <div className="absolute bottom-8 left-7 md:bottom-14 md:left-14 max-w-2xl">
                            <p className="text-white/80 uppercase tracking-[3px] text-xs font-semibold">
                                Our perspective
                            </p>

                            <h2 className="text-white text-3xl md:text-5xl font-semibold leading-tight mt-4">
                                Better shopping begins with a better experience.
                            </h2>
                        </div>

                    </div>

                </div>
            </section>


            {/* PRINCIPLES */}
            <section className="max-w-[1380px] mx-auto px-6 md:px-12 py-24 md:py-32">

                <div className="grid md:grid-cols-12 gap-12">

                    <div className="md:col-span-4">

                        <p className="text-xs uppercase tracking-[2px] font-semibold text-orange-500">
                            What guides us
                        </p>

                        <h2 className="text-3xl md:text-4xl font-semibold mt-5 leading-tight">
                            The principles behind Shopesto.
                        </h2>

                        <p className="text-gray-500 leading-7 mt-5 max-w-sm">
                            Our approach is built on making the
                            shopping journey useful, convenient
                            and customer-focused.
                        </p>

                    </div>

                    <div className="md:col-span-8">

                        {principles.map((item) => (
                            <div
                                key={item.number}
                                className="grid grid-cols-[45px_1fr] md:grid-cols-[65px_1fr]
                                gap-4 md:gap-7 py-8 border-b border-gray-200
                                first:border-t"
                            >

                                <span className="text-sm font-semibold text-orange-500">
                                    {item.number}
                                </span>

                                <div>
                                    <h3 className="text-xl md:text-2xl font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-500 leading-7 mt-3 max-w-xl">
                                        {item.description}
                                    </p>
                                </div>

                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* SHOPPING EXPERIENCE */}
            <section className="bg-[#f7f6f3] py-20 md:py-28">

                <div className="max-w-[1380px] mx-auto px-6 md:px-12">

                    <div className="max-w-2xl mb-14">

                        <p className="text-xs uppercase tracking-[2px] font-semibold text-orange-500">
                            The Shopesto Experience
                        </p>

                        <h2 className="text-3xl md:text-5xl font-semibold mt-5 leading-tight">
                            Everything you need for a convenient shopping journey.
                        </h2>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4
                    border-t border-gray-200">

                        {services.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className="py-9 pr-6 border-b lg:border-b-0
                                    lg:border-r border-gray-200
                                    lg:last:border-r-0 lg:pl-7
                                    lg:first:pl-0"
                                >

                                    <Icon
                                        size={27}
                                        strokeWidth={1.5}
                                        className="text-orange-500"
                                    />

                                    <h3 className="font-semibold text-lg mt-7">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 leading-7 mt-3 max-w-[250px]">
                                        {item.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>


            {/* CLOSING SECTION */}
            <section className="max-w-[1380px] mx-auto px-6 md:px-12 py-24 md:py-28">

                <div className="flex flex-col md:flex-row justify-between
                gap-10 md:items-end border-b border-gray-200 pb-16">

                    <div className="max-w-2xl">

                        <p className="text-xs uppercase tracking-[2px]
                        font-semibold text-orange-500">
                            Discover Shopesto
                        </p>

                        <h2 className="text-4xl md:text-6xl
                        font-semibold leading-tight mt-5 tracking-tight">
                            Find what you need.
                            <br />
                            Enjoy the experience.
                        </h2>

                        <p className="text-gray-500 leading-7 mt-6 max-w-lg">
                            Explore our collection and discover a more
                            convenient way to shop online.
                        </p>

                    </div>

                    <Link
                        to="/product"
                        className="bg-orange-500 hover:bg-orange-600
                        text-white px-8 py-4 rounded-md
                        flex items-center gap-4 font-semibold
                        w-fit transition shrink-0"
                    >
                        Start Shopping
                        <ArrowUpRight size={19} />
                    </Link>

                </div>

                <div className="flex flex-col sm:flex-row justify-between
                gap-4 pt-7 text-xs text-gray-400 uppercase tracking-[2px]">
                    <span>Shopesto — Everyday Shopping, Simplified.</span>
                    <Link to="/contact" className="hover:text-orange-500 transition">
                        Have a question? Contact us →
                    </Link>
                </div>

            </section>

        </main>
    );
};

export default About;
