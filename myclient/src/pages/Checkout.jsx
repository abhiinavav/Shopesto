
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    MapPin,
    PackageCheck,
    LockKeyhole,
    LoaderCircle,
} from "lucide-react";

import { useAuth } from "../context/useAuth";
import PaymentButton from "../components/Paymentbutton";

const API = import.meta.env.VITE_API_URL;

const Checkout = () => {
    const { user } = useAuth();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    const [address, setAddress] = useState({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
    });

    // Load user address and cart
    useEffect(() => {
        if (!user) {
            setLoading(false);
            return;
        }

        const savedAddress = user.address || {};
        const fullName = savedAddress.fullname || user.name || "";
        const nameParts = fullName.trim().split(/\s+/);

        setAddress({
            firstname: nameParts[0] || "",
            lastname: nameParts.slice(1).join(" ") || "",
            email: user.email || "",
            phone: savedAddress.phone || user.phone || "",
            street: savedAddress.street || "",
            city: savedAddress.city || "",
            state: savedAddress.state || "",
            pincode: savedAddress.pincode || "",
            country: savedAddress.country || "India",
        });

        const fetchCart = async () => {
            try {
                const res = await fetch(`${API}/cart`, {
                    credentials: "include",
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(data.message || "Unable to load cart.");
                }

                setCart(data.cart || null);
            } catch (error) {
                toast.error(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, [user]);

    // Cart items
    const items = cart?.items?.filter((item) => item.product) || [];

    // Subtotal
    const subtotal = useMemo(() => {
        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [items]);

    // Shipping: Free above ₹10,000; otherwise 2%
    const shipping = subtotal > 10000
        ? 0
        : Math.round(subtotal * 0.02);

    const tax = 0;
    const total = subtotal + shipping + tax;

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    // Address input handler
    const handleAddressChange = (e) => {
        const { name, value } = e.target;

        setAddress((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const inputClass =
        "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

    const labelClass = "text-sm font-semibold text-gray-700";

    // Loading
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f8f8f6]">
                <LoaderCircle
                    className="animate-spin text-orange-500"
                    size={36}
                />
            </div>
        );
    }

    // Empty cart
    if (!items.length) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f8f6] px-5 text-center">
                <div className="mb-5 rounded-full bg-orange-50 p-6 text-orange-500">
                    <PackageCheck size={42} />
                </div>

                <h1 className="text-3xl font-bold text-gray-900">
                    Your bag is empty
                </h1>

                <p className="mt-3 text-gray-500">
                    Add some products before proceeding to checkout.
                </p>

                <Link
                    to="/product"
                    className="mt-7 rounded-xl bg-black px-8 py-3 font-semibold text-white transition hover:bg-orange-600"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8f8f6] px-4 py-8 sm:px-8 lg:py-12">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10">
                    <Link
                        to="/cart"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-500"
                    >
                        <ArrowLeft size={17} />
                        Back to shopping bag
                    </Link>

                    <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-500">
                                Shopestoo / Checkout
                            </p>

                            <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 md:text-5xl">
                                Almost yours<span className="text-orange-500">.</span>
                            </h1>

                            <p className="mt-3 text-sm text-gray-500">
                                Confirm your delivery address and order details.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                            <LockKeyhole size={16} className="text-orange-500" />
                            Secure checkout
                        </div>
                    </div>

                    <div className="mt-8 h-px bg-gray-200" />
                </div>

                {/* Checkout Content */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                    {/* LEFT: SHIPPING ADDRESS */}
                    <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:col-span-2">

                        <div className="mb-7 flex items-center gap-4">
                            <div className="rounded-2xl bg-orange-50 p-3 text-orange-500">
                                <MapPin size={23} />
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-gray-900">
                                    Shipping Address
                                </h2>

                                <p className="mt-1 text-sm text-gray-400">
                                    Where should we deliver your order?
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div>
                                <label className={labelClass}>
                                    First Name *
                                </label>
                                <input
                                    name="firstname"
                                    value={address.firstname}
                                    onChange={handleAddressChange}
                                    placeholder="First name"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Last Name *
                                </label>
                                <input
                                    name="lastname"
                                    value={address.lastname}
                                    onChange={handleAddressChange}
                                    placeholder="Last name"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={address.email}
                                    readOnly
                                    className={`${inputClass} cursor-not-allowed bg-gray-50`}
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Phone Number *
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={address.phone}
                                    onChange={handleAddressChange}
                                    placeholder="10-digit mobile number"
                                    maxLength={10}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className={labelClass}>
                                    Street Address *
                                </label>
                                <input
                                    name="street"
                                    value={address.street}
                                    onChange={handleAddressChange}
                                    placeholder="House number, street, area"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    City *
                                </label>
                                <input
                                    name="city"
                                    value={address.city}
                                    onChange={handleAddressChange}
                                    placeholder="City"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    State *
                                </label>
                                <input
                                    name="state"
                                    value={address.state}
                                    onChange={handleAddressChange}
                                    placeholder="State"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    PIN Code *
                                </label>
                                <input
                                    name="pincode"
                                    value={address.pincode}
                                    onChange={handleAddressChange}
                                    placeholder="6-digit PIN code"
                                    maxLength={6}
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Country *
                                </label>
                                <input
                                    name="country"
                                    value={address.country}
                                    onChange={handleAddressChange}
                                    className={inputClass}
                                    required
                                />
                            </div>
                        </div>
                    </section>

                    {/* RIGHT: ORDER SUMMARY */}
                    <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-5 shadow-sm lg:sticky lg:top-8 sm:p-7">

                        <h2 className="text-xl font-bold text-gray-900">
                            Order Summary
                        </h2>

                        <p className="mt-1 text-sm text-gray-400">
                            {items.length} different products
                        </p>

                        {/* Products */}
                        <div className="mt-7 max-h-[360px] space-y-5 overflow-y-auto pr-1">
                            {items.map((item) => (
                                <div
                                    key={item._id}
                                    className="flex gap-4"
                                >
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                                        <img
                                            src={
                                                item.product?.images?.[0] ||
                                                "https://placehold.co/200"
                                            }
                                            alt={item.product?.productName || "Product"}
                                            className="h-full w-full object-cover"
                                        />

                                        <span className="absolute -right-1 -top-1 rounded-full bg-black px-2 py-1 text-[10px] font-bold text-white">
                                            {item.quantity}
                                        </span>
                                    </div>

                                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                                        <p className="line-clamp-2 text-sm font-semibold text-gray-900">
                                            {item.product?.productName}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Qty: {item.quantity}
                                        </p>

                                        <p className="mt-2 text-sm font-bold text-gray-900">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="my-7 border-t border-gray-100" />

                        {/* Price Breakdown */}
                        <div className="space-y-4">
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Subtotal</span>
                                <span className="font-semibold text-gray-900">
                                    {formatPrice(subtotal)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Shipping</span>
                                <span className="font-semibold text-gray-900">
                                    {shipping === 0
                                        ? "FREE"
                                        : formatPrice(shipping)}
                                </span>
                            </div>

                            {shipping === 0 && (
                                <p className="text-xs font-medium text-green-600">
                                    You've unlocked free shipping!
                                </p>
                            )}

                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Taxes</span>
                                <span className="font-semibold text-gray-900">
                                    {formatPrice(tax)}
                                </span>
                            </div>

                            <div className="border-t border-gray-100 pt-5">
                                <div className="flex items-center justify-between">
                                    <span className="font-bold text-gray-900">
                                        Total Amount
                                    </span>

                                    <span className="text-2xl font-bold tracking-tight text-gray-950">
                                        {formatPrice(total)}
                                    </span>
                                </div>

                                <p className="mt-2 text-right text-xs text-gray-400">
                                    Inclusive of all applicable charges
                                </p>
                            </div>
                        </div>

                        {/* Payment Button */}
                        <div className="mt-8">
                            <PaymentButton />
                        </div>

                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                            <LockKeyhole size={14} />
                            Your information is protected
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
