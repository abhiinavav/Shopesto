
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ArrowUpRight,
    Mail,
    MessageCircle,
    Package,
    Clock3,
    MapPin,
    Headphones,
    Plus,
    Minus,
    Send,
    ShoppingBag
} from "lucide-react";

const Contact = () => {
    const [openFaq, setOpenFaq] = useState(0);

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const faqs = [
        {
            question: "How can I track my order?",
            answer: "You can check your order status through your Shopesto account, if order tracking is available for your order."
        },
        {
            question: "What payment methods are available?",
            answer: "Available payment options are displayed during checkout. You can select from the payment methods supported by Shopesto."
        },
        {
            question: "Can I cancel or return an order?",
            answer: "Please contact our support team with your order details to ask about cancellation or return eligibility."
        },
        {
            question: "I have an issue with a product. What should I do?",
            answer: "Send us your order details and a description of the issue. Our team can help you with the next steps."
        }
    ];

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect this form to your backend contact API.
        console.log("Contact form submission:", form);

        alert("Your message has been captured. Connect the contact API to enable delivery.");

        setForm({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <main className="bg-white text-[#171717] overflow-hidden">

            {/* HERO */}
            <section className="bg-[#fff7f0]">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2">

                    <div className="px-6 md:px-12 py-20 lg:py-28 flex flex-col justify-center">

                        <div className="flex items-center gap-3 mb-7">
                            <span className="w-8 h-[2px] bg-orange-500" />
                            <span className="text-xs uppercase tracking-[3px]
                            font-bold text-gray-500">
                                Contact Shopesto
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl
                        font-bold tracking-tight leading-[1.08]">
                            We'd Love
                            <br />
                            to Hear From
                            <br />
                            <span className="text-orange-500">You.</span>
                        </h1>

                        <p className="text-gray-600 text-lg leading-8
                        mt-7 max-w-md">
                            Have a question about an order, a product
                            or your shopping experience? We're here
                            to help make things easier.
                        </p>

                        <a
                            href="#contact-form"
                            className="mt-9 bg-orange-500 hover:bg-orange-600
                            text-white px-8 py-4 rounded-lg flex items-center
                            gap-3 w-fit font-semibold transition shadow-lg
                            shadow-orange-100"
                        >
                            Get in Touch
                            <ArrowRight size={19} />
                        </a>

                    </div>

                    <div className="relative min-h-[360px] lg:min-h-[580px]">

                        <img
                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400"
                            alt="Customer shopping experience"
                            className="absolute inset-0 w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t
                        from-black/50 via-transparent to-transparent" />

                        <div className="absolute bottom-8 left-8 right-8
                        bg-white rounded-xl p-6 shadow-xl max-w-sm">

                            <div className="flex items-center gap-3">
                                <div className="bg-orange-100 text-orange-500
                                p-3 rounded-lg">
                                    <Headphones size={27} />
                                </div>

                                <div>
                                    <h3 className="font-bold text-lg">
                                        We're here to help.
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        Your questions matter to us.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>


            {/* CONTACT CATEGORIES */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">

                <div className="text-center mb-12">
                    <p className="text-orange-500 uppercase
                    tracking-[3px] text-xs font-bold">
                        How can we help?
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mt-4">
                        What do you need assistance with?
                    </h2>

                    <p className="text-gray-500 mt-4">
                        Choose a topic to help us understand your query.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                    {[
                        {
                            icon: Package,
                            title: "Orders",
                            text: "Order status and delivery"
                        },
                        {
                            icon: ShoppingBag,
                            title: "Products",
                            text: "Product information"
                        },
                        {
                            icon: MessageCircle,
                            title: "Returns",
                            text: "Returns and cancellations"
                        },
                        {
                            icon: Mail,
                            title: "General Queries",
                            text: "Other questions"
                        }
                    ].map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={index}
                                onClick={() => {
                                    setForm({
                                        ...form,
                                        subject: item.title
                                    });
                                    document.getElementById("contact-form")
                                        ?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="text-left p-6 md:p-7 rounded-xl
                                border border-gray-200 hover:border-orange-400
                                hover:bg-orange-50/50 transition group"
                            >

                                <div className="w-12 h-12 rounded-xl
                                bg-orange-50 text-orange-500 flex
                                items-center justify-center
                                group-hover:bg-orange-500
                                group-hover:text-white transition">
                                    <Icon size={25} />
                                </div>

                                <h3 className="font-bold text-lg mt-5">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm mt-2">
                                    {item.text}
                                </p>

                                <ArrowUpRight
                                    size={18}
                                    className="mt-5 text-orange-500"
                                />

                            </button>
                        );
                    })}

                </div>
            </section>


            {/* CONTACT FORM */}
            <section id="contact-form"
                className="bg-[#f8f8f8] py-20 md:py-24 scroll-mt-10">

                <div className="max-w-7xl mx-auto px-6 md:px-12">

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">

                        {/* LEFT INFORMATION */}
                        <div>

                            <p className="text-orange-500 uppercase
                            tracking-[3px] text-xs font-bold">
                                Send us a message
                            </p>

                            <h2 className="text-4xl md:text-5xl
                            font-bold mt-5 leading-tight">
                                Let's Start a
                                <br />
                                <span className="text-orange-500">
                                    Conversation.
                                </span>
                            </h2>

                            <p className="text-gray-500 leading-8 mt-6 max-w-md">
                                Tell us what's on your mind. Whether
                                you need help with an order or simply
                                want to share feedback, we'd love
                                to hear from you.
                            </p>

                            <div className="mt-12 space-y-7">

                                <div className="flex gap-5 items-start">
                                    <div className="bg-orange-100 p-3
                                    rounded-xl text-orange-500">
                                        <Mail size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            Email Support
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2">
                                            Use the contact form to send
                                            us your enquiry.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-5 items-start">
                                    <div className="bg-orange-100 p-3
                                    rounded-xl text-orange-500">
                                        <Package size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            Order Assistance
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2">
                                            Include your order information
                                            when asking about an order.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-5 items-start">
                                    <div className="bg-orange-100 p-3
                                    rounded-xl text-orange-500">
                                        <Clock3 size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            We're Listening
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2">
                                            We welcome your questions,
                                            suggestions and feedback.
                                        </p>
                                    </div>
                                </div>

                            </div>

                        </div>


                        {/* FORM */}
                        <div className="bg-white p-6 md:p-10
                        rounded-2xl border border-gray-100 shadow-sm">

                            <h3 className="text-2xl font-bold">
                                Send a Message
                            </h3>

                            <p className="text-gray-500 text-sm mt-2 mb-8">
                                Fields marked with * are required.
                            </p>

                            <form onSubmit={handleSubmit}
                                className="space-y-5">

                                <div className="grid sm:grid-cols-2 gap-5">

                                    <div>
                                        <label className="text-sm font-semibold">
                                            Full Name *
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Your name"
                                            className="w-full mt-2 px-4 py-3.5
                                            rounded-lg border border-gray-200
                                            outline-none focus:border-orange-500
                                            focus:ring-2 focus:ring-orange-100
                                            transition"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-semibold">
                                            Email Address *
                                        </label>

                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="you@example.com"
                                            className="w-full mt-2 px-4 py-3.5
                                            rounded-lg border border-gray-200
                                            outline-none focus:border-orange-500
                                            focus:ring-2 focus:ring-orange-100
                                            transition"
                                        />
                                    </div>

                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        Subject *
                                    </label>

                                    <select
                                        name="subject"
                                        value={form.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full mt-2 px-4 py-3.5
                                        rounded-lg border border-gray-200
                                        bg-white outline-none
                                        focus:border-orange-500 transition"
                                    >
                                        <option value="">Select a topic</option>
                                        <option value="Orders">Orders</option>
                                        <option value="Products">Products</option>
                                        <option value="Payments">Payments</option>
                                        <option value="Returns">Returns</option>
                                        <option value="Feedback">Feedback</option>
                                        <option value="General Queries">General Queries</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="text-sm font-semibold">
                                        Your Message *
                                    </label>

                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        rows="5"
                                        placeholder="Tell us how we can help..."
                                        className="w-full mt-2 px-4 py-3.5
                                        rounded-lg border border-gray-200
                                        outline-none resize-none
                                        focus:border-orange-500
                                        focus:ring-2 focus:ring-orange-100
                                        transition"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-orange-500
                                    hover:bg-orange-600 text-white
                                    rounded-lg py-4 font-bold
                                    flex justify-center items-center
                                    gap-3 transition shadow-lg
                                    shadow-orange-100"
                                >
                                    Send Message
                                    <Send size={18} />
                                </button>

                                <p className="text-xs text-gray-400 text-center">
                                    Your information is used to respond
                                    to your enquiry.
                                </p>

                            </form>

                        </div>

                    </div>
                </div>
            </section>


            {/* FAQ */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-24">

                <div className="grid lg:grid-cols-5 gap-12">

                    <div className="lg:col-span-2">

                        <p className="text-orange-500 uppercase
                        tracking-[3px] text-xs font-bold">
                            Need Answers?
                        </p>

                        <h2 className="text-4xl md:text-5xl
                        font-bold leading-tight mt-5">
                            Frequently
                            <br />
                            Asked
                            <br />
                            Questions.
                        </h2>

                        <p className="text-gray-500 leading-7 mt-5 max-w-sm">
                            Find answers to common questions about
                            shopping, orders and payments.
                        </p>

                        <Link
                            to="/product"
                            className="inline-flex items-center gap-2
                            text-orange-600 font-semibold mt-7
                            hover:gap-4 transition-all"
                        >
                            Explore Shopesto
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                    <div className="lg:col-span-3 space-y-3">

                        {faqs.map((faq, index) => (
                            <div key={index}
                                className="border border-gray-200
                                rounded-xl overflow-hidden">

                                <button
                                    onClick={() => setOpenFaq(
                                        openFaq === index ? -1 : index
                                    )}
                                    className="w-full flex items-center
                                    justify-between gap-4 p-5 md:p-6
                                    text-left hover:bg-orange-50/50 transition"
                                >
                                    <span className="font-semibold">
                                        {faq.question}
                                    </span>

                                    <span className="text-orange-500 shrink-0">
                                        {openFaq === index
                                            ? <Minus size={20} />
                                            : <Plus size={20} />
                                        }
                                    </span>
                                </button>

                                {openFaq === index && (
                                    <div className="px-5 md:px-6 pb-6
                                    text-gray-500 leading-7 text-sm">
                                        {faq.answer}
                                    </div>
                                )}

                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* FINAL CTA */}
            <section className="px-6 md:px-12 pb-20">

                <div className="max-w-7xl mx-auto bg-[#171717]
                text-white rounded-2xl p-8 md:p-14
                flex flex-col md:flex-row justify-between
                items-center gap-8 relative overflow-hidden">

                    <div className="absolute w-72 h-72 rounded-full
                    border-[35px] border-orange-500/10
                    -right-16 -top-28"/>

                    <div className="relative z-10">

                        <div className="flex items-center gap-3">
                            <ShoppingBag className="text-orange-500" size={28}/>
                            <span className="text-orange-500
                            uppercase tracking-[2px] text-xs font-bold">
                                Shopesto Support
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl
                        font-bold mt-5">
                            We're just a message away.
                        </h2>

                        <p className="text-gray-400 mt-3">
                            Let's make your shopping experience better.
                        </p>

                    </div>

                    <a
                        href="#contact-form"
                        className="relative z-10 bg-orange-500
                        hover:bg-orange-600 px-8 py-4 rounded-lg
                        font-bold flex items-center gap-3
                        whitespace-nowrap transition"
                    >
                        Contact Support
                        <ArrowUpRight size={19}/>
                    </a>

                </div>
            </section>

        </main>
    );
};

export default Contact;
