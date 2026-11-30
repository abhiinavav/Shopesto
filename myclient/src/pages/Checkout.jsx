
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    MapPin,
    Truck,
    PackageCheck,
    CreditCard,
    Smartphone,
    Banknote,
    ShieldCheck,
    LockKeyhole,
    X,
    CheckCircle2,
    LoaderCircle,
} from "lucide-react";
import { useAuth } from "../context/useAuth";
import PaymentButton from "../components/Paymentbutton";

const API = import.meta.env.VITE_API_URL;

const Checkout = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [showPayment, setShowPayment] = useState(false);

    const [paymentStage, setPaymentStage] = useState("details");
const [upiId, setUpiId] = useState("");
const [upiVerified, setUpiVerified] = useState(false);

const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
});

const [paymentReference, setPaymentReference] = useState("");
const [paymentError, setPaymentError] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("COD");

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

    // Load cart and customer details
    useEffect(() => {
        if (!user) return;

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
    const items = cart?.items?.filter(
        (item) => item.product
    ) || [];

    // Price calculations
    const subtotal = useMemo(() => {
        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [items]);

    const shipping = Math.round(subtotal * 0.02);
    const tax = 0;
    const total = subtotal + shipping + tax;

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    // Handle address changes
    const handleAddressChange = (e) => {
        const { name, value } = e.target;

        setAddress((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Prepare address for backend
    const getShippingAddress = () => ({
        fullname: `${address.firstname} ${address.lastname}`.trim(),
        phone: address.phone,
        street: address.street,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
        country: address.country,
    });

    // Validate address
    const validateAddress = () => {
        const requiredFields = [
            "firstname",
            "lastname",
            "phone",
            "street",
            "city",
            "state",
            "pincode",
            "country",
        ];

        for (const field of requiredFields) {
            if (!address[field]?.trim()) {
                toast.error(
                    `Please enter your ${field === "firstname"
                        ? "first name"
                        : field === "lastname"
                            ? "last name"
                            : field}.`
                );
                return false;
            }
        }

        if (!/^\d{10}$/.test(address.phone)) {
            toast.error("Enter a valid 10-digit phone number.");
            return false;
        }

        if (!/^\d{6}$/.test(address.pincode)) {
            toast.error("Enter a valid 6-digit PIN code.");
            return false;
        }

        return true;
    };


    // Verify demo UPI ID
const verifyUpi = () => {
    const validUpi = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upiId);

    if (!validUpi) {
        toast.error("Enter a valid UPI ID, e.g. abhi@okaxis");
        return;
    }

    setUpiVerified(true);
    toast.success("Demo UPI ID verified!");
};

// Format card number
const handleCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);

    const formatted = digits.replace(/(.{4})/g, "$1 ").trim();

    setCardDetails((prev) => ({
        ...prev,
        number: formatted,
    }));
};

// Card expiry formatting
const handleExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);

    const formatted =
        digits.length > 2
            ? `${digits.slice(0, 2)}/${digits.slice(2)}`
            : digits;

    setCardDetails((prev) => ({
        ...prev,
        expiry: formatted,
    }));
};

// Validate demo card details
const validateCard = () => {
    const digits = cardDetails.number.replace(/\s/g, "");

    if (!cardDetails.name.trim()) {
        toast.error("Enter cardholder name.");
        return false;
    }

    if (!/^\d{16}$/.test(digits)) {
        toast.error("Enter a valid 16-digit demo card number.");
        return false;
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry)) {
        toast.error("Enter expiry in MM/YY format.");
        return false;
    }

    const [month, year] = cardDetails.expiry.split("/").map(Number);
    const expiryDate = new Date(2000 + year, month);

    if (expiryDate <= new Date()) {
        toast.error("This demo card has expired.");
        return false;
    }

    if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
        toast.error("Enter a valid demo CVV.");
        return false;
    }

    return true;
};

// Start demo payment
const startDemoPayment = () => {
    if (paymentMethod === "UPI") {
        if (!upiVerified) {
            toast.error("Verify your UPI ID first.");
            return;
        }

        setPaymentStage("approval");
        return;
    }

    if (paymentMethod === "CARD") {
        if (!validateCard()) return;

        setPaymentStage("approval");
    }
};

// Approve or decline demo payment
const finishDemoPayment = async (result) => {
    if (result === "failed") {
        setPaymentReference(
            `MOCK-FAIL-${Date.now()}`
        );

        setPaymentStage("failed");
        return;
    }

    setPaymentStage("processing");

    // Simulate gateway processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setPaymentReference(
        `MOCK-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 8)
            .toUpperCase()}`
    );

    await submitOrder("success");
};

    // Place order through backend
    const submitOrder = async (simulateResult = null) => {
        if (!validateAddress()) return;

        setPlacingOrder(true);

        try {
            const isOnline = paymentMethod !== "COD";

            const endpoint = isOnline
                ? "/mock-payment"
                : "/placeorder";

            const body = {
                shippingAddress: getShippingAddress(),
            };

            if (isOnline) {
                body.paymentMethod = paymentMethod;
                body.simulateResult = simulateResult;
            }

            const res = await fetch(`${API}${endpoint}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(body),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data.message || "Unable to place order."
                );
            }

            setPaymentStage("success");

            toast.success(data.message || "Order placed successfully!");

            // Backend clears the cart after successful order creation
            setCart({ items: [] });

            navigate("/", { replace: true });

        } catch (error) {
             setPaymentError(error.message);
                setPaymentStage("failed");
                toast.error(error.message);
        } finally {
            setPlacingOrder(false);
        }
    };

    // Checkout button
    const handleCheckout = (e) => {
        e.preventDefault();

        if (!items.length) {
            toast.error("Your cart is empty.");
            return;
        }

        if (!validateAddress()) return;

        if (paymentMethod === "COD") {
            submitOrder();
        } else {
            setPaymentStage("details");
            setPaymentError("");
            setUpiId("");
            setUpiVerified(false);

            setCardDetails({
                name: "",
                number: "",
                expiry: "",
                cvv: "",
            });

            setShowPayment(true);
        }
    };

    // Loading screen
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f8f8f6]">
                <LoaderCircle className="animate-spin text-orange-500" size={36} />
            </div>
        );
    }

    // Empty cart
    if (!items.length) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#f8f8f6] px-5 text-center">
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
                    className="mt-7 rounded-xl bg-black px-8 py-3 font-semibold text-white hover:bg-orange-600 transition"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const inputClass =
        "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

    const labelClass =
        "text-sm font-semibold text-gray-700";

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
                                Complete your details and place your order.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                            <LockKeyhole size={16} className="text-orange-500" />
                            Secure checkout
                        </div>

                    </div>

                    <div className="mt-8 h-px bg-gray-200" />

                </div>

                <form onSubmit={handleCheckout}>

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                        {/* LEFT: ADDRESS AND PAYMENT */}
                        <div className="space-y-7 lg:col-span-2">

                            {/* Shipping Address */}
                            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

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

                            {/* Delivery Information */}
                            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

                                <div className="flex items-center gap-4">

                                    <div className="rounded-2xl bg-orange-50 p-3 text-orange-500">
                                        <Truck size={23} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            Delivery Method
                                        </h2>

                                        <p className="mt-1 text-sm text-gray-400">
                                            Standard home delivery
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-6 flex items-center justify-between rounded-2xl border border-orange-200 bg-orange-50/50 p-5">

                                    <div className="flex items-center gap-3">
                                        <PackageCheck className="text-orange-500" size={23} />

                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Standard Delivery
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Delivered to your shipping address
                                            </p>
                                        </div>
                                    </div>

                                    <span className="text-sm font-bold text-gray-900">
                                        2% of subtotal
                                    </span>

                                </div>

                            </section>

                            {/* Payment Method */}
                            {/* <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">

                                <div className="mb-7 flex items-center gap-4">

                                    <div className="rounded-2xl bg-orange-50 p-3 text-orange-500">
                                        <CreditCard size={23} />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">
                                            Payment Method
                                        </h2>

                                        <p className="mt-1 text-sm text-gray-400">
                                            Choose how you want to pay.
                                        </p>
                                    </div>

                                </div>

                                <div className="space-y-3">

                                    
                                    <label
                                        className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                                            paymentMethod === "COD"
                                                ? "border-orange-400 bg-orange-50/50"
                                                : "border-gray-200 hover:border-gray-300"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="COD"
                                            checked={paymentMethod === "COD"}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            className="h-4 w-4 accent-orange-500"
                                        />

                                        <Banknote className="text-gray-700" size={23} />

                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900">
                                                Cash on Delivery
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Pay when your order arrives.
                                            </p>
                                        </div>

                                        {paymentMethod === "COD" && (
                                            <CheckCircle2 className="text-orange-500" size={21} />
                                        )}

                                    </label>

                                    
                                    <label
                                        className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                                            paymentMethod === "UPI"
                                                ? "border-orange-400 bg-orange-50/50"
                                                : "border-gray-200 hover:border-gray-300"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="UPI"
                                            checked={paymentMethod === "UPI"}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            className="h-4 w-4 accent-orange-500"
                                        />

                                        <Smartphone className="text-gray-700" size={23} />

                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900">
                                                UPI Payment
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Demo UPI payment simulation.
                                            </p>
                                        </div>

                                        {paymentMethod === "UPI" && (
                                            <CheckCircle2 className="text-orange-500" size={21} />
                                        )}

                                    </label>

                                 
                                    <label
                                        className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                                            paymentMethod === "CARD"
                                                ? "border-orange-400 bg-orange-50/50"
                                                : "border-gray-200 hover:border-gray-300"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="payment"
                                            value="CARD"
                                            checked={paymentMethod === "CARD"}
                                            onChange={(e) => setPaymentMethod(e.target.value)}
                                            className="h-4 w-4 accent-orange-500"
                                        />

                                        <CreditCard className="text-gray-700" size={23} />

                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900">
                                                Credit / Debit Card
                                            </p>
                                            <p className="mt-1 text-xs text-gray-500">
                                                Demo card payment simulation.
                                            </p>
                                        </div>

                                        {paymentMethod === "CARD" && (
                                            <CheckCircle2 className="text-orange-500" size={21} />
                                        )}

                                    </label>

                                </div>

                                <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-gray-400">
                                    <ShieldCheck size={16} className="mt-0.5 shrink-0 text-green-600" />
                                    UPI and card payments are simulated for this local demo. No real payment is processed.
                                </p>

                            </section> */}

                        </div>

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
                                    <span>Shipping (2%)</span>
                                    <span className="font-semibold text-gray-900">
                                        {formatPrice(shipping)}
                                    </span>
                                </div>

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

                            {/* Place Order */}
                            {/* <button
                                type="submit"
                                disabled={placingOrder}
                                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#171717] py-4 text-sm font-bold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {placingOrder ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    paymentMethod === "COD"
                                        ? "Place Order"
                                        : "Continue to Payment"
                                )}
                            </button> */}

                            <PaymentButton/>

                            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-400">
                                <LockKeyhole size={14} />
                                Your information is protected
                            </div>

                        </aside>

                    </div>

                </form>

            </div>

           
{/* DEMO PAYMENT MODAL */}
{showPayment && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm overflow-y-auto">

        <div className="relative my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

            <button
                type="button"
                onClick={() => {
                    setShowPayment(false);
                    setPaymentStage("details");
                }}
                disabled={placingOrder || paymentStage === "processing"}
                className="absolute right-5 top-5 rounded-full p-2 text-gray-400 hover:bg-gray-100"
            >
                <X size={20} />
            </button>

            {/* GATEWAY HEADER */}
            <div className="text-center">

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                    {paymentMethod === "UPI"
                        ? <Smartphone size={28} />
                        : <CreditCard size={28} />
                    }
                </div>

                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-orange-500">
                    Shopestoo Demo Gateway
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {paymentStage === "details" && "Payment Details"}
                    {paymentStage === "approval" && "Authorize Payment"}
                    {paymentStage === "processing" && "Processing Payment"}
                    {paymentStage === "success" && "Payment Successful"}
                    {paymentStage === "failed" && "Payment Failed"}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    {paymentStage === "details" &&
                        "Enter your demo payment details below."}
                    {paymentStage === "approval" &&
                        "Review and approve your demo payment."}
                    {paymentStage === "processing" &&
                        "Please wait while we process your payment."}
                    {paymentStage === "success" &&
                        "Your demo payment has been completed."}
                    {paymentStage === "failed" &&
                        "Your payment was not completed. No order was created."}
                </p>

            </div>

            {/* AMOUNT */}
            <div className="mt-6 rounded-2xl bg-gray-50 p-5 text-center">

                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Amount to pay
                </p>

                <p className="mt-2 text-3xl font-bold text-gray-950">
                    {formatPrice(total)}
                </p>

                <p className="mt-2 text-xs text-gray-400">
                    Shopestoo order payment · {paymentMethod}
                </p>

            </div>

            {/* DEMO WARNING */}
            {paymentStage !== "success" && (
                <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-3">
                    <p className="text-xs font-bold text-orange-700">
                        DEMO MODE ONLY
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-orange-700">
                        No real money is charged. Use fictional test details only.
                        Never enter a real card, CVV, UPI PIN or banking password.
                    </p>
                </div>
            )}

            {/* UPI DETAILS */}
            {paymentStage === "details" && paymentMethod === "UPI" && (
                <div className="mt-6 space-y-4">

                    <div>
                        <label className="text-sm font-semibold text-gray-700">
                            UPI ID / VPA
                        </label>

                        <input
                            type="text"
                            value={upiId}
                            onChange={(e) => {
                                setUpiId(e.target.value);
                                setUpiVerified(false);
                            }}
                            placeholder="yourname@okaxis"
                            className={inputClass}
                        />

                        <p className="mt-2 text-xs text-gray-400">
                            Example: abhi@okaxis or 9876543210@ybl
                        </p>
                    </div>

                    {upiVerified && (
                        <div className="flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-700">
                            <CheckCircle2 size={18} />
                            Demo UPI ID verified
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={verifyUpi}
                        disabled={upiVerified}
                        className="w-full rounded-xl border border-orange-300 py-3 font-semibold text-orange-600 hover:bg-orange-50 disabled:opacity-50"
                    >
                        {upiVerified ? "UPI ID Verified" : "Verify UPI ID"}
                    </button>

                    <button
                        type="button"
                        onClick={startDemoPayment}
                        disabled={!upiVerified}
                        className="w-full rounded-xl bg-black py-4 font-bold text-white hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Continue to Pay {formatPrice(total)}
                    </button>

                </div>
            )}

            {/* CARD DETAILS */}
            {paymentStage === "details" && paymentMethod === "CARD" && (
                <div className="mt-6 space-y-4">

                    <div>
                        <label className="text-sm font-semibold text-gray-700">
                            Cardholder Name
                        </label>

                        <input
                            type="text"
                            value={cardDetails.name}
                            onChange={(e) =>
                                setCardDetails((prev) => ({
                                    ...prev,
                                    name: e.target.value,
                                }))
                            }
                            placeholder="Name on card"
                            className={inputClass}
                            autoComplete="off"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-gray-700">
                            Card Number
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            value={cardDetails.number}
                            onChange={(e) => handleCardNumber(e.target.value)}
                            placeholder="1234 5678 9012 3456"
                            className={inputClass}
                            autoComplete="off"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div>
                            <label className="text-sm font-semibold text-gray-700">
                                Expiry Date
                            </label>

                            <input
                                type="text"
                                inputMode="numeric"
                                value={cardDetails.expiry}
                                onChange={(e) => handleExpiry(e.target.value)}
                                placeholder="MM/YY"
                                className={inputClass}
                                autoComplete="off"
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700">
                                CVV
                            </label>

                            <input
                                type="password"
                                inputMode="numeric"
                                maxLength={4}
                                value={cardDetails.cvv}
                                onChange={(e) =>
                                    setCardDetails((prev) => ({
                                        ...prev,
                                        cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                                    }))
                                }
                                placeholder="123"
                                className={inputClass}
                                autoComplete="off"
                            />
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={startDemoPayment}
                        className="w-full rounded-xl bg-black py-4 font-bold text-white hover:bg-orange-500"
                    >
                        Continue to Pay {formatPrice(total)}
                    </button>

                </div>
            )}

            {/* APPROVAL SCREEN */}
            {paymentStage === "approval" && (
                <div className="mt-6 space-y-4">

                    <div className="rounded-2xl border border-gray-200 p-5 text-center">

                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                            {paymentMethod === "UPI"
                                ? <Smartphone size={24} />
                                : <CreditCard size={24} />
                            }
                        </div>

                        <h3 className="mt-4 font-bold text-gray-900">
                            {paymentMethod === "UPI"
                                ? "Demo UPI payment request"
                                : "Confirm demo card payment"}
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            {paymentMethod === "UPI"
                                ? `Payment request for ${upiId}`
                                : `Card ending in ${cardDetails.number.slice(-4)}`}
                        </p>

                        <p className="mt-4 text-2xl font-bold text-gray-900">
                            {formatPrice(total)}
                        </p>

                    </div>

                    {paymentMethod === "UPI" && (
                        <p className="text-xs leading-relaxed text-gray-500">
                            In a real UPI payment, you would approve the request
                            in your UPI app. This is a local demonstration only.
                            No UPI PIN is requested.
                        </p>
                    )}

                    <button
                        type="button"
                        disabled={placingOrder}
                        onClick={() => finishDemoPayment("success")}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-bold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                        <CheckCircle2 size={18} />
                        Approve Demo Payment
                    </button>

                    <button
                        type="button"
                        disabled={placingOrder}
                        onClick={() => finishDemoPayment("failed")}
                        className="w-full rounded-xl border border-red-200 py-3 font-semibold text-red-600 hover:bg-red-50"
                    >
                        Decline Demo Payment
                    </button>

                    <button
                        type="button"
                        onClick={() => setPaymentStage("details")}
                        className="w-full py-2 text-sm font-semibold text-gray-400 hover:text-gray-700"
                    >
                        Go Back
                    </button>

                </div>
            )}

            {/* PROCESSING */}
            {paymentStage === "processing" && (
                <div className="py-10 text-center">

                    <LoaderCircle
                        size={48}
                        className="mx-auto animate-spin text-orange-500"
                    />

                    <p className="mt-5 font-bold text-gray-900">
                        Processing your payment...
                    </p>

                    <p className="mt-2 text-sm text-gray-500">
                        Please do not close this window.
                    </p>

                </div>
            )}

            {/* SUCCESS */}
            {paymentStage === "success" && (
                <div className="mt-6 text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <CheckCircle2 size={42} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-green-700">
                        Payment Completed!
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        Your Shopestoo order has been confirmed.
                    </p>

                    <div className="mt-5 rounded-xl bg-gray-50 p-4 text-left">

                        <p className="text-xs text-gray-400">
                            DEMO TRANSACTION REFERENCE
                        </p>

                        <p className="mt-2 break-all text-sm font-bold text-gray-900">
                            {paymentReference}
                        </p>

                        <p className="mt-3 text-xs text-gray-400">
                            Amount paid
                        </p>

                        <p className="mt-1 text-xl font-bold text-gray-900">
                            {formatPrice(total)}
                        </p>

                    </div>

                    <p className="mt-4 text-xs text-gray-400">
                        This is a simulated payment receipt, not a bank transaction receipt.
                    </p>

                </div>
            )}

            {/* FAILURE */}
            {paymentStage === "failed" && (
                <div className="mt-6 text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <X size={42} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-red-600">
                        Payment Failed
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        {paymentError || "The demo payment was declined."}
                    </p>

                    <p className="mt-3 text-xs text-gray-400">
                        No confirmed order was created. Your cart remains unchanged.
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            setPaymentError("");
                            setPaymentStage("details");
                        }}
                        className="mt-6 w-full rounded-xl bg-black py-4 font-bold text-white hover:bg-orange-500"
                    >
                        Try Again
                    </button>

                </div>
            )}

        </div>
    </div>
)}


        </div>
    );
};

export default Checkout;
