
import React from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    ArrowUpRight,
    ShieldCheck,
    Truck,
    Heart,
    Gem,
    PackageCheck,
    Headset,
    ArrowRight
} from "lucide-react";

const About = () => {

    const values = [
        {
            icon: Gem,
            title: "Quality First",
            description:
                "We focus on bringing together products that offer quality, usefulness and value."
        },
        {
            icon: Truck,
            title: "Convenient Shopping",
            description:
                "Discover products, compare options and shop from wherever you are."
        },
        {
            icon: ShieldCheck,
            title: "Shopping Confidence",
            description:
                "We aim to make every step of your shopping journey clear and straightforward."
        },
        {
            icon: Heart,
            title: "Customer Focus",
            description:
                "Your experience matters. We continuously work to make shopping better."
        }
    ];

    return (
        <main className="bg-white text-[#171717] overflow-hidden">

            {/* HERO SECTION */}
            <section className="bg-[#faf7f3]">
                <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">

                    <div className="max-w-xl">

                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-[2px] bg-orange-500"></span>
                            <span className="text-orange-600 font-semibold uppercase tracking-[3px] text-xs">
                                Get to know us
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] tracking-tight">
                            A better way
                            <br />
                            to <span className="text-orange-500">shop.</span>
                        </h1>

                        <p className="text-gray-600 text-base md:text-lg leading-8 mt-7 max-w-md">
                            Welcome to Shopesto. A place where discovering
                            everyday products feels simple, convenient
                            and enjoyable.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">

                            <Link
                                to="/product"
                                className="bg-orange-500 hover:bg-orange-600 text-white
                                px-7 py-4 rounded-full font-semibold flex items-center
                                gap-3 transition shadow-lg shadow-orange-200"
                            >
                                Explore Products
                                <ArrowUpRight size={19} />
                            </Link>

                            <Link
                                to="/contact"
                                className="border border-gray-300 hover:border-orange-500
                                px-7 py-4 rounded-full font-semibold transition"
                            >
                                Contact Us
                            </Link>

                        </div>

                        <div className="flex items-center gap-3 mt-12">
                            <div className="flex -space-x-2">
                                <span className="w-9 h-9 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center">
                                    <ShoppingBag size={16} className="text-orange-600" />
                                </span>
                                <span className="w-9 h-9 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                                    <Heart size={16} />
                                </span>
                                <span className="w-9 h-9 rounded-full bg-orange-200 border-2 border-white flex items-center justify-center">
                                    <PackageCheck size={16} className="text-orange-700" />
                                </span>
                            </div>

                            <p className="text-sm text-gray-500">
                                Discover more. Shop better.
                            </p>
                        </div>

                    </div>

                    <div className="relative">

                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
                            alt="Modern shopping store"
                            className="w-full h-[400px] md:h-[540px] object-cover rounded-[28px]"
                        />

                        <div className="absolute -bottom-5 -left-4 md:-left-8 bg-white p-5 md:p-7 rounded-2xl shadow-xl max-w-[230px]">
                            <ShoppingBag className="text-orange-500 mb-3" size={28} />
                            <h3 className="font-bold text-xl">
                                Welcome to Shopesto.
                            </h3>
                            <p className="text-gray-500 text-sm mt-2">
                                Your everyday shopping destination.
                            </p>
                        </div>

                        <div className="absolute top-6 right-6 bg-orange-500 text-white rounded-full w-20 h-20 flex items-center justify-center rotate-12 shadow-lg">
                            <span className="font-bold text-sm text-center">
                                SHOP
                                <br />
                                SMART
                            </span>
                        </div>

                    </div>
                </div>
            </section>


            {/* BRAND STORY */}
            <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">

                <div className="grid md:grid-cols-2 gap-14 items-center">

                    <div className="relative">

                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
                            alt="Shopping and online retail"
                            className="w-full h-[350px] md:h-[460px] object-cover rounded-2xl"
                        />

                        <div className="absolute bottom-5 right-5 bg-orange-500 text-white p-5 rounded-xl">
                            <ShoppingBag size={32} />
                        </div>

                    </div>

                    <div>

                        <span className="text-orange-500 uppercase tracking-[3px] text-xs font-bold">
                            Our Story
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold leading-tight mt-5">
                            More than just
                            <br />
                            an online <span className="text-orange-500">store.</span>
                        </h2>

                        <p className="text-gray-500 leading-8 mt-7">
                            Shopesto is built around a simple idea:
                            shopping online should not be complicated.
                        </p>

                        <p className="text-gray-500 leading-8 mt-4">
                            We bring products from different categories
                            together in one convenient place, making it
                            easier to explore, discover and find what
                            you're looking for.
                        </p>

                        <p className="text-gray-500 leading-8 mt-4">
                            Whether you're looking for everyday essentials
                            or something new, Shopesto is here to make
                            your online shopping journey more enjoyable.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-3 text-orange-600
                            font-semibold border-b-2 border-orange-500 pb-2 mt-8
                            hover:gap-5 transition-all"
                        >
                            Discover our collection
                            <ArrowRight size={19} />
                        </Link>

                    </div>
                </div>
            </section>


            {/* BRAND STATEMENT */}
            <section className="bg-[#171717] text-white py-20 md:py-28 px-6">

                <div className="max-w-5xl mx-auto text-center">

                    <span className="text-orange-400 uppercase tracking-[4px] text-xs font-bold">
                        What we believe
                    </span>

                    <h2 className="text-3xl md:text-6xl font-bold leading-tight mt-7">
                        Great shopping
                        <span className="text-orange-500"> isn't complicated.</span>
                        <br />
                        It just needs to feel right.
                    </h2>

                    <p className="text-gray-400 max-w-2xl mx-auto leading-8 mt-8">
                        From discovering products to completing your order,
                        every interaction should feel convenient, clear
                        and effortless.
                    </p>

                    <div className="w-16 h-1 bg-orange-500 mx-auto mt-10 rounded-full"></div>

                </div>
            </section>


            {/* OUR VALUES */}
            <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">

                <div className="max-w-2xl mb-14">

                    <span className="text-orange-500 uppercase tracking-[3px] text-xs font-bold">
                        The Shopesto difference
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold mt-5">
                        What matters
                        <span className="text-orange-500"> to us.</span>
                    </h2>

                    <p className="text-gray-500 leading-8 mt-5">
                        The principles behind the shopping experience
                        we're building.
                    </p>

                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    {values.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="group border border-gray-200 rounded-2xl
                                p-7 hover:border-orange-300 hover:shadow-xl
                                transition duration-300"
                            >

                                <div className="w-14 h-14 bg-orange-50
                                text-orange-500 rounded-2xl flex items-center
                                justify-center group-hover:bg-orange-500
                                group-hover:text-white transition duration-300">

                                    <Icon size={27} />

                                </div>

                                <h3 className="text-xl font-bold mt-7">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-7 mt-4">
                                    {item.description}
                                </p>

                                <div className="mt-7 text-orange-500">
                                    <ArrowUpRight size={22} />
                                </div>

                            </div>
                        );
                    })}

                </div>
            </section>


            {/* SHOPPING EXPERIENCE */}
            <section className="bg-[#faf7f3] py-24 px-6">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                    <div>

                        <span className="text-orange-500 uppercase tracking-[3px] text-xs font-bold">
                            The experience
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold mt-5 leading-tight">
                            Everything you need.
                            <br />
                            <span className="text-orange-500">
                                One destination.
                            </span>
                        </h2>

                        <p className="text-gray-500 leading-8 mt-6">
                            Shopping should give you more time for what
                            matters. That's why we're focused on making
                            product discovery, ordering and shopping
                            convenient from one place.
                        </p>

                        <div className="space-y-6 mt-9">

                            <div className="flex gap-4 items-start">
                                <div className="bg-white p-3 rounded-xl text-orange-500 shadow-sm">
                                    <ShoppingBag size={23} />
                                </div>
                                <div>
                                    <h3 className="font-bold">
                                        Discover Products
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Explore products across different categories.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="bg-white p-3 rounded-xl text-orange-500 shadow-sm">
                                    <PackageCheck size={23} />
                                </div>
                                <div>
                                    <h3 className="font-bold">
                                        Easy Ordering
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Add your favourites to your cart and checkout.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 items-start">
                                <div className="bg-white p-3 rounded-xl text-orange-500 shadow-sm">
                                    <Headset size={23} />
                                </div>
                                <div>
                                    <h3 className="font-bold">
                                        We're Here to Help
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Get in touch whenever you need assistance.
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="relative">

                        <img
                            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1200"
                            alt="Online shopping experience"
                            className="w-full h-[400px] md:h-[550px] object-cover rounded-3xl"
                        />

                        <div className="absolute bottom-6 left-6 right-6
                        bg-white/95 backdrop-blur-sm rounded-xl p-6">

                            <p className="text-xs text-orange-500 font-bold uppercase tracking-widest">
                                Shopesto
                            </p>

                            <h3 className="text-2xl font-bold mt-2">
                                Find what you love.
                            </h3>

                            <p className="text-gray-500 text-sm mt-2">
                                Your next favourite product is waiting.
                            </p>

                        </div>

                    </div>

                </div>
            </section>


            {/* FINAL CTA */}
            <section className="px-6 py-20 md:py-28">

                <div className="max-w-7xl mx-auto bg-[#171717] text-white
                rounded-[28px] px-8 py-14 md:p-16 relative overflow-hidden">

                    <div className="absolute -right-20 -top-32 w-96 h-96
                    bg-orange-500/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 flex flex-col md:flex-row
                    items-center justify-between gap-10">

                        <div className="max-w-xl">

                            <div className="flex items-center gap-3 text-orange-400">
                                <ShoppingBag size={25} />
                                <span className="uppercase tracking-[3px] text-xs font-bold">
                                    Your shopping journey starts here
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-5xl font-bold mt-6 leading-tight">
                                Ready to explore
                                <span className="text-orange-500"> Shopesto?</span>
                            </h2>

                            <p className="text-gray-400 mt-5 leading-7">
                                Discover products, find your favourites
                                and enjoy a convenient shopping experience.
                            </p>

                        </div>

                        <Link
                            to="/product"
                            className="shrink-0 bg-orange-500 hover:bg-orange-600
                            text-white px-9 py-4 rounded-full font-semibold
                            flex items-center gap-3 transition shadow-lg
                            shadow-orange-900/30"
                        >
                            Start Shopping
                            <ArrowUpRight size={20} />
                        </Link>

                    </div>

                </div>
            </section>

        </main>
    );
};

export default About;
