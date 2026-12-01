
import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    ArrowRight,
    ShoppingBag,
    MoveUpRight,
} from "lucide-react";

const About = () => {
    return (
        <main className="bg-[#f5f4f0] text-[#171717] overflow-hidden">

            {/* HERO - EDITORIAL STYLE */}
            <section className="bg-[#171717] text-white relative">

                <div className="max-w-[1450px] mx-auto px-6 md:px-12 pt-16 pb-20">

                    <div className="flex justify-between items-center border-b border-white/20 pb-5">
                        <p className="text-xs uppercase tracking-[4px] text-gray-400">
                            Independent shopping destination
                        </p>
                        <span className="text-orange-500 text-sm font-bold">
                            EST. SHOPPING DIFFERENTLY
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10 pt-16 items-center">

                        <div className="lg:col-span-7 relative z-10">

                            <p className="text-orange-500 uppercase tracking-[5px] text-xs font-bold mb-8">
                                This is Shopesto.
                            </p>

                            <h1 className="text-[60px] sm:text-[85px] md:text-[110px] font-black leading-[0.88] tracking-[-6px]">
                                SHOP
                                <br />
                                BETTER
                                <span className="text-orange-500">.</span>
                                <br />
                                LIVE
                                <br />
                                <span className="text-transparent"
                                    style={{ WebkitTextStroke: "1px white" }}>
                                    BETTER.
                                </span>
                            </h1>

                            <div className="mt-12 flex flex-col sm:flex-row gap-8 sm:items-end">

                                <p className="text-gray-400 max-w-xs leading-7">
                                    We believe finding what you need
                                    should be easy. Discover a more
                                    convenient way to shop with Shopesto.
                                </p>

                                <Link
                                    to="/product"
                                    className="bg-orange-500 hover:bg-orange-600
                                    px-7 py-4 rounded-full inline-flex
                                    items-center gap-3 w-fit font-bold transition"
                                >
                                    Explore Shopesto
                                    <ArrowUpRight size={19} />
                                </Link>

                            </div>

                        </div>

                        <div className="lg:col-span-5 relative">

                            <div className="relative h-[420px] md:h-[560px]">

                                <img
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200"
                                    alt="Retail shopping environment"
                                    className="w-full h-full object-cover rounded-sm"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                                <div className="absolute bottom-7 left-7">
                                    <p className="text-xs uppercase tracking-[4px] text-orange-400">
                                        Discover more
                                    </p>
                                    <p className="text-3xl font-bold mt-2">
                                        Find your thing.
                                    </p>
                                </div>

                                <div className="absolute -top-5 -right-3 bg-orange-500
                                w-20 h-20 rounded-full flex items-center
                                justify-center rotate-12">
                                    <ShoppingBag size={32} />
                                </div>

                            </div>

                            <p className="text-gray-500 text-xs tracking-[3px] mt-5 text-right uppercase">
                                A new perspective on everyday shopping
                            </p>

                        </div>

                    </div>
                </div>
            </section>


            {/* INTRODUCTION - LARGE TYPOGRAPHY */}
            <section className="py-28 md:py-36 px-6 md:px-12">

                <div className="max-w-6xl mx-auto">

                    <div className="grid md:grid-cols-12 gap-10">

                        <div className="md:col-span-3">
                            <p className="text-xs uppercase tracking-[4px] font-bold text-orange-600">
                                01 / The idea
                            </p>
                        </div>

                        <div className="md:col-span-9">

                            <h2 className="text-4xl md:text-6xl font-bold leading-[1.12] tracking-tight">
                                Shopping is part of everyday life.
                                <span className="text-gray-400">
                                    {" "}We wanted to make that part a little better.
                                </span>
                            </h2>

                            <div className="grid sm:grid-cols-2 gap-10 mt-14">

                                <p className="text-gray-500 leading-8">
                                    Shopesto started with a straightforward
                                    idea: bring products and convenience
                                    together in one place. Less complexity,
                                    more discovery.
                                </p>

                                <p className="text-gray-500 leading-8">
                                    We are building an online destination
                                    where customers can browse different
                                    categories, find useful products and
                                    enjoy a straightforward shopping journey.
                                </p>

                            </div>

                        </div>
                    </div>
                </div>
            </section>


            {/* FULL WIDTH IMAGE */}
            <section className="px-4 md:px-8">

                <div className="relative h-[400px] md:h-[650px] overflow-hidden">

                    <img
                        src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1800"
                        alt="Shopping and lifestyle"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/35" />

                    <div className="absolute bottom-10 left-8 md:left-16 right-8">

                        <p className="text-orange-400 uppercase text-xs tracking-[5px] font-bold">
                            Our perspective
                        </p>

                        <h2 className="text-white text-4xl md:text-7xl
                        font-black tracking-tight mt-5 max-w-4xl">
                            GOOD FINDS.
                            <br />
                            GREAT FEELINGS.
                        </h2>

                    </div>
                </div>
            </section>


            {/* MANIFESTO - NO CARDS */}
            <section className="py-28 md:py-36 px-6 md:px-12">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col md:flex-row
                    justify-between gap-8 mb-20">

                        <div>
                            <p className="text-xs uppercase tracking-[4px]
                            font-bold text-orange-600">
                                02 / What we stand for
                            </p>

                            <h2 className="text-5xl md:text-7xl
                            font-black tracking-tight mt-6">
                                THE WAY
                                <br />
                                WE <span className="text-orange-500">THINK.</span>
                            </h2>
                        </div>

                        <p className="text-gray-500 leading-8 max-w-sm self-end">
                            We're not here to make shopping complicated.
                            These are the principles behind the experience
                            we're working to create.
                        </p>

                    </div>

                    <div className="border-t border-black/20">

                        {[
                            {
                                number: "01",
                                title: "Keep it simple.",
                                text: "Finding products, exploring categories and placing orders should feel effortless."
                            },
                            {
                                number: "02",
                                title: "Value matters.",
                                text: "We believe customers deserve products that make sense for their needs and budget."
                            },
                            {
                                number: "03",
                                title: "People come first.",
                                text: "Every decision should contribute to a better experience for the people who shop with us."
                            },
                            {
                                number: "04",
                                title: "Always improve.",
                                text: "We're continuously working to make the platform more useful, convenient and enjoyable."
                            }
                        ].map((item) => (

                            <div
                                key={item.number}
                                className="grid md:grid-cols-12 gap-5
                                py-10 border-b border-black/20
                                group hover:bg-white transition px-4"
                            >

                                <div className="md:col-span-1 text-orange-500
                                font-bold text-sm">
                                    {item.number}
                                </div>

                                <div className="md:col-span-5">
                                    <h3 className="text-3xl md:text-4xl
                                    font-bold tracking-tight
                                    group-hover:text-orange-500 transition">
                                        {item.title}
                                    </h3>
                                </div>

                                <div className="md:col-span-5">
                                    <p className="text-gray-500 leading-7 max-w-md">
                                        {item.text}
                                    </p>
                                </div>

                                <div className="md:col-span-1 text-right">
                                    <MoveUpRight
                                        className="ml-auto group-hover:text-orange-500 transition"
                                        size={24}
                                    />
                                </div>

                            </div>

                        ))}

                    </div>
                </div>
            </section>


            {/* SHOPPING CATEGORIES / DISCOVERY */}
            <section className="bg-[#eae7e0] py-24 px-6 md:px-12">

                <div className="max-w-7xl mx-auto">

                    <div className="flex flex-col md:flex-row
                    justify-between md:items-end gap-6 mb-12">

                        <div>
                            <p className="text-xs uppercase tracking-[4px]
                            text-orange-600 font-bold">
                                03 / Discover
                            </p>

                            <h2 className="text-4xl md:text-6xl
                            font-black mt-5 tracking-tight">
                                ONE PLACE.
                                <br />
                                MORE TO EXPLORE.
                            </h2>
                        </div>

                        <Link
                            to="/product"
                            className="flex items-center gap-3 font-bold
                            hover:text-orange-600 transition"
                        >
                            Browse all products
                            <ArrowUpRight size={20} />
                        </Link>

                    </div>

                    <div className="grid md:grid-cols-2 gap-5">

                        <div className="relative h-[430px] group overflow-hidden">

                            <img
                                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
                                alt="Fashion collection"
                                className="w-full h-full object-cover
                                group-hover:scale-105 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t
                            from-black/70 to-transparent" />

                            <div className="absolute bottom-8 left-8 text-white">
                                <p className="uppercase text-xs tracking-[4px]
                                text-orange-400">
                                    Discover
                                </p>
                                <h3 className="text-4xl font-bold mt-2">
                                    Your next favourite.
                                </h3>
                            </div>

                        </div>

                        <div className="relative h-[430px] group overflow-hidden">

                            <img
                                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000"
                                alt="Technology products"
                                className="w-full h-full object-cover
                                group-hover:scale-105 transition duration-700"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t
                            from-black/70 to-transparent" />

                            <div className="absolute bottom-8 left-8 text-white">
                                <p className="uppercase text-xs tracking-[4px]
                                text-orange-400">
                                    Explore
                                </p>
                                <h3 className="text-4xl font-bold mt-2">
                                    Something new.
                                </h3>
                            </div>

                        </div>

                    </div>

                </div>
            </section>


            {/* FINAL BRAND STATEMENT */}
            <section className="bg-orange-500 text-black py-24 px-6 md:px-12">

                <div className="max-w-7xl mx-auto">

                    <p className="text-xs uppercase tracking-[5px] font-bold">
                        04 / Your move
                    </p>

                    <div className="flex flex-col md:flex-row
                    justify-between md:items-end gap-10 mt-10">

                        <h2 className="text-6xl md:text-8xl
                        font-black leading-[0.95] tracking-[-5px]">
                            LESS
                            <br />
                            SEARCHING.
                            <br />
                            MORE
                            <br />
                            FINDING.
                        </h2>

                        <div className="max-w-xs">

                            <p className="leading-7 mb-8">
                                There's a whole world of products waiting
                                to be discovered. Let's get shopping.
                            </p>

                            <Link
                                to="/product"
                                className="bg-black text-white px-8 py-4
                                rounded-full inline-flex items-center
                                gap-4 font-bold hover:bg-white
                                hover:text-black transition"
                            >
                                Shop with Shopesto
                                <ArrowRight size={20} />
                            </Link>

                        </div>

                    </div>

                    <div className="border-t border-black/30 mt-20 pt-6
                    flex justify-between text-xs uppercase
                    tracking-[3px] font-bold">
                        <span>SHOPES​TO.</span>
                        <span>MADE FOR EVERYDAY DISCOVERY.</span>
                    </div>

                </div>
            </section>

        </main>
    );
};

export default About;
