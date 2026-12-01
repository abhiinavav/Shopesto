
// import React from "react";
// import { Link } from "react-router-dom";
// import {
//     ShoppingBag,
//     Truck,
//     ShieldCheck,
//     Headset,
//     Heart,
//     ArrowRight,
//     ArrowUpRight,
//     CheckCircle2
// } from "lucide-react";

// const About = () => {

//     const benefits = [
//         {
//             icon: ShoppingBag,
//             title: "Curated Collection",
//             description: "Discover products across multiple categories in one place."
//         },
//         {
//             icon: Truck,
//             title: "Convenient Delivery",
//             description: "A simple ordering experience with convenient delivery options."
//         },
//         {
//             icon: ShieldCheck,
//             title: "Secure Shopping",
//             description: "Shop through a checkout experience designed with security in mind."
//         },
//         {
//             icon: Headset,
//             title: "Customer Support",
//             description: "We're here to help with questions about your shopping experience."
//         }
//     ];

//     const highlights = [
//         "Products across multiple categories",
//         "Simple browsing and ordering",
//         "Convenient online shopping",
//         "Customer-focused experience"
//     ];

//     return (
//         <main className="bg-white text-[#171717] overflow-hidden">

//             {/* HERO */}
//             <section className="bg-[#fff8f3]">
//                 <div className="max-w-7xl mx-auto grid lg:grid-cols-2 min-h-[580px]">

//                     <div className="px-6 md:px-12 py-20 lg:py-28 flex flex-col justify-center">

//                         <div className="flex items-center gap-3 mb-7">
//                             <span className="w-9 h-[2px] bg-orange-500"/>
//                             <span className="uppercase tracking-[3px] text-xs font-bold text-gray-500">
//                                 About Shopesto
//                             </span>
//                         </div>

//                         <h1 className="text-4xl sm:text-5xl lg:text-[62px]
//                         font-bold leading-[1.12] tracking-tight">
//                             More Than Just
//                             <br />
//                             An <span className="text-orange-500">Online Store.</span>
//                         </h1>

//                         <p className="text-gray-600 leading-8 text-lg mt-7 max-w-lg">
//                             At Shopesto, we believe shopping should be
//                             simple, enjoyable and accessible. Discover
//                             products that fit your everyday needs, all
//                             in one convenient destination.
//                         </p>

//                         <div className="flex flex-wrap gap-4 mt-9">
//                             <Link
//                                 to="/product"
//                                 className="bg-orange-500 hover:bg-orange-600
//                                 text-white px-7 py-4 rounded-lg font-semibold
//                                 flex items-center gap-3 transition shadow-lg
//                                 shadow-orange-200"
//                             >
//                                 Explore Products
//                                 <ArrowRight size={19}/>
//                             </Link>

//                             <Link
//                                 to="/contact"
//                                 className="border border-gray-300 hover:border-orange-500
//                                 px-7 py-4 rounded-lg font-semibold transition"
//                             >
//                                 Contact Us
//                             </Link>
//                         </div>

//                     </div>

//                     <div className="relative min-h-[350px] lg:min-h-full">

//                         <img
//                             src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400"
//                             alt="Retail shopping storefront"
//                             className="absolute inset-0 w-full h-full object-cover"
//                         />

//                         <div className="absolute inset-0 bg-gradient-to-t
//                         from-black/30 via-transparent to-transparent"/>

//                         <div className="absolute bottom-8 right-8 bg-white
//                         p-5 rounded-xl shadow-xl max-w-[230px]">

//                             <ShoppingBag size={29} className="text-orange-500"/>

//                             <p className="font-bold text-lg mt-3">
//                                 Welcome to Shopesto
//                             </p>

//                             <p className="text-gray-500 text-sm mt-1">
//                                 Your everyday shopping destination.
//                             </p>

//                         </div>

//                     </div>
//                 </div>
//             </section>


//             {/* STORY */}
//             <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">

//                 <div className="grid lg:grid-cols-2 gap-16 items-center">

//                     <div className="relative">

//                         <img
//                             src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200"
//                             alt="Retail fashion and product collection"
//                             className="w-full h-[350px] md:h-[470px] object-cover rounded-2xl"
//                         />

//                         <div className="absolute -bottom-5 -right-5
//                         bg-orange-500 text-white p-6 rounded-xl
//                         shadow-lg hidden md:block">
//                             <ShoppingBag size={35}/>
//                         </div>

//                     </div>

//                     <div>

//                         <p className="text-orange-500 font-bold text-xs
//                         tracking-[3px] uppercase">
//                             Our Story
//                         </p>

//                         <h2 className="text-3xl md:text-5xl font-bold
//                         leading-tight mt-5">
//                             Built for
//                             <br/>
//                             Better <span className="text-orange-500">Shopping.</span>
//                         </h2>

//                         <p className="text-gray-500 leading-8 mt-7">
//                             Shopesto started with a simple idea —
//                             to make online shopping easier, more
//                             convenient and more rewarding.
//                         </p>

//                         <p className="text-gray-500 leading-8 mt-4">
//                             We bring together products from different
//                             categories, helping customers discover
//                             everyday essentials and explore something new.
//                         </p>

//                         <p className="text-gray-500 leading-8 mt-4">
//                             Our goal is to create a shopping destination
//                             where product discovery, ordering and
//                             customer experience come together seamlessly.
//                         </p>

//                         <Link
//                             to="/product"
//                             className="inline-flex items-center gap-2 mt-8
//                             font-semibold text-orange-600 hover:gap-4 transition-all"
//                         >
//                             Discover our collection
//                             <ArrowUpRight size={19}/>
//                         </Link>

//                     </div>

//                 </div>
//             </section>


//             {/* BENEFITS STRIP */}
//             <section className="px-6 md:px-12">
//                 <div className="max-w-7xl mx-auto bg-[#fff5ed]
//                 rounded-2xl grid grid-cols-2 lg:grid-cols-4
//                 divide-x divide-orange-200">

//                     {[
//                         {icon: Truck, title: "Reliable Delivery"},
//                         {icon: ShieldCheck, title: "Secure Shopping"},
//                         {icon: Headset, title: "Customer Support"},
//                         {icon: Heart, title: "Customer First"}
//                     ].map((item, index) => {
//                         const Icon = item.icon;

//                         return (
//                             <div key={index} className="flex items-center
//                             gap-3 md:gap-4 p-5 md:p-7 justify-center">

//                                 <Icon className="text-orange-500 shrink-0"
//                                 size={27}/>

//                                 <span className="font-semibold text-xs md:text-sm">
//                                     {item.title}
//                                 </span>

//                             </div>
//                         );
//                     })}

//                 </div>
//             </section>


//             {/* WHY SHOPES​TO */}
//             <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">

//                 <div className="grid lg:grid-cols-2 gap-14 items-center">

//                     <div>

//                         <p className="text-orange-500 uppercase tracking-[3px]
//                         font-bold text-xs">
//                             Why Shopesto?
//                         </p>

//                         <h2 className="text-4xl md:text-6xl font-bold
//                         leading-tight mt-5">
//                             Shopping
//                             <br/>
//                             Made <span className="text-orange-500">Simple.</span>
//                         </h2>

//                         <p className="text-gray-500 leading-8 mt-6 max-w-md">
//                             We focus on the little things that make a
//                             big difference in your shopping experience.
//                             From product discovery to checkout, convenience
//                             is at the heart of what we do.
//                         </p>

//                         <div className="space-y-4 mt-8">
//                             {highlights.map((item, index) => (
//                                 <div key={index} className="flex gap-3 items-center">
//                                     <CheckCircle2
//                                         size={20}
//                                         className="text-orange-500 shrink-0"
//                                     />
//                                     <span className="text-gray-700 font-medium">
//                                         {item}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>

//                     </div>

//                     <div className="grid grid-cols-2 gap-4">

//                         {benefits.map((item, index) => {
//                             const Icon = item.icon;

//                             return (
//                                 <div
//                                     key={index}
//                                     className="border border-gray-100
//                                     rounded-2xl p-5 md:p-7
//                                     shadow-sm hover:shadow-lg
//                                     hover:border-orange-200 transition"
//                                 >

//                                     <div className="bg-orange-50 text-orange-500
//                                     rounded-xl w-12 h-12 flex items-center
//                                     justify-center">
//                                         <Icon size={25}/>
//                                     </div>

//                                     <h3 className="font-bold text-base md:text-lg mt-5">
//                                         {item.title}
//                                     </h3>

//                                     <p className="text-gray-500 text-xs md:text-sm
//                                     leading-6 mt-3">
//                                         {item.description}
//                                     </p>

//                                 </div>
//                             );
//                         })}

//                     </div>

//                 </div>
//             </section>


//             {/* PRODUCT EXPERIENCE IMAGE SECTION */}
//             <section className="bg-[#f7f7f7] py-20 px-6 md:px-12">

//                 <div className="max-w-7xl mx-auto">

//                     <div className="grid md:grid-cols-2 gap-12 items-center">

//                         <div className="order-2 md:order-1">

//                             <p className="text-orange-500 text-xs
//                             font-bold tracking-[3px] uppercase">
//                                 Our Commitment
//                             </p>

//                             <h2 className="text-3xl md:text-5xl font-bold
//                             leading-tight mt-5">
//                                 Every detail
//                                 <br/>
//                                 <span className="text-orange-500">
//                                     matters.
//                                 </span>
//                             </h2>

//                             <p className="text-gray-500 leading-8 mt-6">
//                                 A good shopping experience is about more
//                                 than finding a product. It's about having
//                                 the information, convenience and support
//                                 you need throughout your journey.
//                             </p>

//                             <p className="text-gray-500 leading-8 mt-4">
//                                 That's the experience we're working to
//                                 deliver through Shopesto.
//                             </p>

//                             <Link
//                                 to="/contact"
//                                 className="inline-flex items-center gap-3
//                                 mt-8 bg-black text-white px-7 py-4
//                                 rounded-lg font-semibold hover:bg-orange-500
//                                 transition"
//                             >
//                                 Talk to Us
//                                 <ArrowRight size={18}/>
//                             </Link>

//                         </div>

//                         <div className="order-1 md:order-2">
//                             <img
//                                 src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200"
//                                 alt="Carefully presented retail product"
//                                 className="w-full h-[350px] md:h-[470px]
//                                 object-cover rounded-2xl"
//                             />
//                         </div>

//                     </div>
//                 </div>
//             </section>


//             {/* FINAL CTA */}
//             <section className="px-6 md:px-12 py-20">

//                 <div className="max-w-7xl mx-auto bg-[#171717]
//                 text-white rounded-2xl overflow-hidden relative">

//                     <div className="grid md:grid-cols-2">

//                         <div className="p-8 md:p-14 lg:p-16 flex
//                         flex-col justify-center">

//                             <p className="text-orange-500 text-xs
//                             tracking-[3px] font-bold uppercase">
//                                 Your next discovery awaits
//                             </p>

//                             <h2 className="text-3xl md:text-5xl
//                             font-bold leading-tight mt-5">
//                                 Ready to shop
//                                 <span className="text-orange-500">
//                                     {" "}with Shopesto?
//                                 </span>
//                             </h2>

//                             <p className="text-gray-400 leading-7 mt-5">
//                                 Discover products you'll love and enjoy
//                                 a convenient shopping experience.
//                             </p>

//                             <Link
//                                 to="/product"
//                                 className="mt-8 bg-orange-500 hover:bg-orange-600
//                                 text-white px-8 py-4 rounded-lg font-semibold
//                                 flex items-center gap-3 w-fit transition"
//                             >
//                                 Shop Now
//                                 <ArrowUpRight size={19}/>
//                             </Link>

//                         </div>

//                         <div className="min-h-[280px] md:min-h-[400px]">

//                             <img
//                                 src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200"
//                                 alt="Modern fashion shopping"
//                                 className="w-full h-full object-cover"
//                             />

//                         </div>

//                     </div>

//                 </div>
//             </section>

//         </main>
//     );
// };

// export default About;



import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    ShoppingBag,
    Gem,
    Truck,
    ShieldCheck,
    Headset,
    Check,
} from "lucide-react";

const About = () => {

    const benefits = [
        { icon: Gem, title: "Premium Quality", subtitle: "Only the best for you." },
        { icon: Truck, title: "Fast Delivery", subtitle: "Shop without the wait." },
        { icon: ShieldCheck, title: "Secure Payments", subtitle: "Shop with confidence." },
        { icon: Headset, title: "Dedicated Support", subtitle: "We're here to help." },
    ];

    const highlights = [
        "Wide range of products",
        "Easy and secure checkout",
        "Customer-focused shopping",
    ];

    return (
        <main className="bg-white text-[#171717] overflow-hidden">

            {/* HERO */}
            <section className="relative bg-[#fff7f0]">

                <div className="max-w-[1450px] mx-auto grid lg:grid-cols-2">

                    <div className="px-6 md:px-12 lg:px-16 py-20
                    md:py-24 flex flex-col justify-center relative z-10">

                        <span className="text-orange-600 uppercase
                        tracking-[3px] text-xs font-bold mb-6">
                            About Shopesto
                        </span>

                        <h1 className="text-5xl md:text-6xl lg:text-[76px]
                        font-bold leading-[1.04] tracking-tight">
                            Shopping
                            <br />
                            Smarter,
                            <br />
                            <span className="text-orange-500">
                                Living Better.
                            </span>
                        </h1>

                        <p className="text-gray-600 text-base md:text-lg
                        leading-8 mt-7 max-w-md">
                            At Shopesto, we're on a mission to make online
                            shopping simple, convenient and enjoyable
                            for everyone.
                        </p>

                        <Link
                            to="/product"
                            className="mt-8 bg-orange-500 hover:bg-orange-600
                            text-white px-7 py-4 rounded-full flex
                            items-center gap-3 w-fit font-semibold
                            transition shadow-lg shadow-orange-200"
                        >
                            Explore Products
                            <ArrowRight size={19} />
                        </Link>

                    </div>

                    <div className="relative min-h-[380px] lg:min-h-[610px]">

                        <img
                            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400"
                            alt="Shopping experience"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r
                        from-[#fff7f0]/30 to-transparent" />

                        <div className="absolute bottom-7 right-7 bg-white
                        rounded-2xl p-5 shadow-xl max-w-[220px]">
                            <ShoppingBag className="text-orange-500" size={29} />
                            <h3 className="font-bold mt-3 text-lg">
                                Discover Shopesto
                            </h3>
                            <p className="text-gray-500 text-sm mt-1">
                                Your everyday shopping destination.
                            </p>
                        </div>

                    </div>
                </div>
            </section>


            {/* OUR STORY */}
            <section className="max-w-7xl mx-auto px-6 md:px-12
            py-20 md:py-28">

                <div className="grid md:grid-cols-2 gap-14 items-center">

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200"
                            alt="Modern retail store"
                            className="w-full h-[350px] md:h-[470px]
                            object-cover rounded-2xl"
                        />

                        <div className="absolute -top-4 -left-4
                        bg-orange-500 w-20 h-20 rounded-2xl
                        flex items-center justify-center shadow-lg">
                            <ShoppingBag size={34} className="text-white" />
                        </div>
                    </div>

                    <div>
                        <span className="text-orange-500 uppercase
                        tracking-[3px] text-xs font-bold">
                            Our Story
                        </span>

                        <h2 className="text-4xl md:text-5xl
                        font-bold leading-tight mt-5">
                            More Than Just
                            <br />
                            a Store.
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6">
                            Shopesto was born from a simple idea —
                            to bring great products and a better shopping
                            experience together.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            We believe everyone deserves access to a
                            convenient online shopping destination.
                            From everyday essentials to products that
                            inspire something new, we're creating a
                            place where discovery feels effortless.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-3
                            mt-8 font-semibold text-orange-600
                            hover:gap-5 transition-all"
                        >
                            Discover our collection
                            <ArrowUpRight size={19} />
                        </Link>
                    </div>

                </div>
            </section>


            {/* BENEFITS STRIP */}
            <section className="px-6 md:px-12">
                <div className="max-w-7xl mx-auto bg-[#fff3e9]
                rounded-2xl grid grid-cols-2 lg:grid-cols-4
                divide-x divide-orange-200">

                    {benefits.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div key={index} className="p-5 md:p-7
                            flex items-center gap-3 md:gap-4">

                                <Icon size={30}
                                    className="text-orange-500 shrink-0" />

                                <div>
                                    <h3 className="font-bold text-sm">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-500 text-xs mt-1">
                                        {item.subtitle}
                                    </p>
                                </div>

                            </div>
                        );
                    })}

                </div>
            </section>


            {/* WHY SHOPES​TO */}
            <section className="max-w-7xl mx-auto px-6 md:px-12
            py-24 md:py-28">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    <div>
                        <span className="text-orange-500 uppercase
                        tracking-[3px] text-xs font-bold">
                            Why Shopesto?
                        </span>

                        <h2 className="text-4xl md:text-6xl
                        font-bold leading-tight mt-5">
                            A Better
                            <br />
                            Shopping
                            <br />
                            <span className="text-orange-500">
                                Experience.
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6 max-w-md">
                            From browsing to checkout, we focus on the
                            little details that make a big difference
                            in your shopping experience.
                        </p>

                        <div className="space-y-4 mt-7">
                            {highlights.map((item, index) => (
                                <div key={index} className="flex gap-3 items-center">
                                    <Check size={20}
                                        className="text-orange-500 shrink-0" />
                                    <span className="text-gray-700 font-medium">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>


                    {/* IMAGE COLLAGE */}
                    <div className="grid grid-cols-2 gap-3">

                        <div className="col-span-2 h-[220px] overflow-hidden
                        rounded-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000"
                                alt="Headphones and electronics"
                                className="w-full h-full object-cover
                                hover:scale-105 transition duration-700"
                            />
                        </div>

                        <div className="h-[200px] overflow-hidden rounded-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
                                alt="Fashion collection"
                                className="w-full h-full object-cover
                                hover:scale-105 transition duration-700"
                            />
                        </div>

                        <div className="h-[200px] overflow-hidden rounded-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800"
                                alt="Lifestyle products"
                                className="w-full h-full object-cover
                                hover:scale-105 transition duration-700"
                            />
                        </div>

                    </div>
                </div>
            </section>


            {/* BRAND STATEMENT */}
            <section className="bg-[#171717] text-white
            px-6 md:px-12 py-20">

                <div className="max-w-7xl mx-auto grid
                md:grid-cols-2 gap-10 items-center">

                    <div>
                        <span className="text-orange-500 uppercase
                        tracking-[3px] text-xs font-bold">
                            Our Philosophy
                        </span>

                        <h2 className="text-4xl md:text-6xl
                        font-bold leading-tight mt-5">
                            Good products.
                            <br />
                            <span className="text-orange-500">
                                Better experiences.
                            </span>
                        </h2>
                    </div>

                    <div>
                        <p className="text-gray-400 leading-8 max-w-lg">
                            We believe shopping should be more than
                            a transaction. It should be a convenient
                            experience that helps you find what you need
                            and discover what you love.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-3
                            mt-8 bg-orange-500 hover:bg-orange-600
                            px-7 py-4 rounded-lg font-semibold transition"
                        >
                            Start Exploring
                            <ArrowRight size={19} />
                        </Link>
                    </div>

                </div>
            </section>


            {/* FINAL CTA */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-20">

                <div className="relative overflow-hidden rounded-2xl
                bg-[#fff3e9] grid md:grid-cols-2 items-center">

                    <div className="p-8 md:p-14 relative z-10">

                        <span className="text-orange-600 uppercase
                        tracking-[3px] font-bold text-xs">
                            Your journey starts here
                        </span>

                        <h2 className="text-3xl md:text-5xl
                        font-bold leading-tight mt-5">
                            Discover more
                            <br />
                            with <span className="text-orange-500">
                                Shopesto.
                            </span>
                        </h2>

                        <p className="text-gray-600 leading-7 mt-5">
                            Explore our collection and find products
                            that fit your everyday life.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-3
                            bg-orange-500 hover:bg-orange-600
                            text-white px-8 py-4 rounded-lg
                            font-semibold mt-8 transition"
                        >
                            Shop Now
                            <ArrowRight size={19} />
                        </Link>

                    </div>

                    <div className="h-[300px] md:h-[400px]">
                        <img
                            src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200"
                            alt="Shopping destination"
                            className="w-full h-full object-cover"
                        />
                    </div>

                </div>
            </section>

        </main>
    );
};

export default About;

