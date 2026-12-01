
import React from "react";
import {
    ShoppingBag,
    Heart,
    ShieldCheck,
    Truck,
    Headphones,
    Target,
    Users,
    Sparkles,
} from "lucide-react";

const About = () => {
    const features = [
        {
            icon: ShieldCheck,
            title: "Quality Products",
            description:
                "We focus on bringing you carefully selected products that offer quality and value."
        },
        {
            icon: Truck,
            title: "Reliable Delivery",
            description:
                "We aim to make every order simple and convenient with a smooth delivery experience."
        },
        {
            icon: Heart,
            title: "Customer First",
            description:
                "Your satisfaction matters. We strive to make every shopping experience better."
        },
        {
            icon: Headphones,
            title: "Customer Support",
            description:
                "We're here to help you with your questions, orders, and shopping experience."
        }
    ];

    return (
        <div className="bg-white text-gray-900">

            {/* HERO SECTION */}
            <section className="bg-gray-50 px-6 py-20 md:py-28">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                    <div>
                        <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                            About Shopesto
                        </span>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-5">
                            Shopping Made
                            <span className="text-orange-500"> Simple.</span>
                            <br />
                            Life Made Better.
                        </h1>

                        <p className="text-gray-500 text-lg mt-6 leading-8 max-w-xl">
                            Welcome to Shopesto, your destination for discovering
                            great products at great value. We believe online
                            shopping should be simple, enjoyable, and accessible
                            to everyone.
                        </p>

                        <a
                            href="/product"
                            className="inline-flex items-center gap-2 bg-orange-500
                            hover:bg-orange-600 text-white px-7 py-3.5 rounded-lg
                            font-semibold mt-8 transition"
                        >
                            <ShoppingBag size={19} />
                            Explore Products
                        </a>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                            alt="Shopesto shopping experience"
                            className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-xl"
                        />

                        <div className="absolute -bottom-6 -left-5 bg-white shadow-xl rounded-xl p-5">
                            <p className="text-3xl font-bold text-orange-500">
                                Shopesto
                            </p>
                            <p className="text-gray-500 text-sm mt-1">
                                Your everyday shopping destination.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* OUR STORY */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
                            alt="Online shopping"
                            className="w-full h-[380px] object-cover rounded-2xl"
                        />
                    </div>

                    <div>
                        <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                            Our Story
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            More Than Just
                            <span className="text-orange-500"> Shopping.</span>
                        </h2>

                        <p className="text-gray-500 leading-8 mt-6">
                            Shopesto was created with a simple idea: make
                            online shopping easier and more convenient.
                            We bring together products across different
                            categories in one place, helping customers
                            discover what they need without the hassle.
                        </p>

                        <p className="text-gray-500 leading-8 mt-4">
                            From browsing products to placing an order,
                            we want every step of your shopping journey
                            to feel effortless.
                        </p>
                    </div>

                </div>
            </section>

            {/* MISSION & VISION */}
            <section className="bg-gray-50 py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">
                        <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                            What Drives Us
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-3">
                            Our Mission & Vision
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-lg transition">
                            <div className="bg-orange-100 text-orange-500 w-14 h-14 rounded-xl flex items-center justify-center">
                                <Target size={28} />
                            </div>

                            <h3 className="text-2xl font-bold mt-6">
                                Our Mission
                            </h3>

                            <p className="text-gray-500 leading-7 mt-4">
                                To make online shopping convenient,
                                accessible, and enjoyable by offering
                                a simple platform where customers can
                                discover products that suit their needs.
                            </p>
                        </div>

                        <div className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-lg transition">
                            <div className="bg-orange-100 text-orange-500 w-14 h-14 rounded-xl flex items-center justify-center">
                                <Sparkles size={28} />
                            </div>

                            <h3 className="text-2xl font-bold mt-6">
                                Our Vision
                            </h3>

                            <p className="text-gray-500 leading-7 mt-4">
                                To build a trusted online shopping
                                destination where great products,
                                customer satisfaction, and innovation
                                come together.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* WHY SHOP WITH US */}
            <section className="max-w-7xl mx-auto px-6 py-24">

                <div className="text-center mb-14">
                    <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                        Why Shopesto?
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mt-3">
                        Shopping You Can Enjoy
                    </h2>

                    <p className="text-gray-500 mt-4 max-w-xl mx-auto">
                        We focus on the little things that make a big
                        difference in your shopping experience.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="p-7 border border-gray-100 rounded-2xl
                                hover:border-orange-300 hover:shadow-lg
                                transition group"
                            >
                                <div className="w-14 h-14 bg-orange-50
                                text-orange-500 rounded-xl flex items-center
                                justify-center group-hover:bg-orange-500
                                group-hover:text-white transition">
                                    <Icon size={27} />
                                </div>

                                <h3 className="font-bold text-xl mt-6">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-500 text-sm leading-7 mt-3">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gray-950 text-white px-6 py-20">
                <div className="max-w-5xl mx-auto text-center">

                    <ShoppingBag
                        size={42}
                        className="text-orange-500 mx-auto"
                    />

                    <h2 className="text-3xl md:text-5xl font-bold mt-6">
                        Ready to Start Shopping?
                    </h2>

                    <p className="text-gray-400 mt-5">
                        Discover products you'll love with Shopesto.
                    </p>

                    <a
                        href="/product"
                        className="inline-block mt-8 bg-orange-500
                        hover:bg-orange-600 px-8 py-4 rounded-lg
                        font-semibold transition"
                    >
                        Shop Now →
                    </a>

                </div>
            </section>

        </div>
    );
};

export default About;
