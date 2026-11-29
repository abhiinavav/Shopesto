
import { useAuth } from "../context/useAuth.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import checkAuth from "../context/Authprovider.jsx"

import {
    LogOut,
    ShieldCheck,
    Mail,
    Phone,
    MapPin,
    UserRound,
    Hash,
    ArrowLeft,
    Package,
    CheckCircle2,
    LockKeyhole,
    ChevronDown,
    ChevronUp,
    CreditCard,
    RefreshCw,
    ShoppingBag,
    CalendarDays,
    Truck,
    IndianRupee,
    X, 
    Pencil,
    Plus,
    Save
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const UserProf = () => {
    const { user, logout , checkAuth , setUser } = useAuth();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [ordersError, setOrdersError] = useState("");
    const [expandedOrder, setExpandedOrder] = useState(null);

   const [showAddressForm, setShowAddressForm] = useState(false);
const [savingAddress, setSavingAddress] = useState(false);
const [addressMessage, setAddressMessage] = useState("");

const [addressForm, setAddressForm] = useState({
    fullname: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
}); 

    const fetchOrders = async () => {
        try {
            setOrdersLoading(true);
            setOrdersError("");

            const response = await fetch(`${API}/user-orders`, {
                method: "GET",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Unable to fetch orders");
            }

            setOrders(data.orders || []);

        } catch (error) {
            console.error("Fetch orders error:", error);
            setOrdersError(error.message || "Something went wrong");
        } finally {
            setOrdersLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            fetchOrders();
        }
    }, [user]);

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f5f6f8]">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
            </div>
        );
    }

    const initial = user.name?.charAt(0).toUpperCase() || "U";
    const address = user.address || {};

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

    const statusStyle = (status) => {
        const styles = {
            Pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
            Confirmed: "bg-blue-50 text-blue-700 border-blue-200",
            Processing: "bg-purple-50 text-purple-700 border-purple-200",
            Shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
            Delivered: "bg-green-50 text-green-700 border-green-200",
            Cancelled: "bg-red-50 text-red-700 border-red-200",
            Paid: "bg-green-50 text-green-700 border-green-200",
            Failed: "bg-red-50 text-red-700 border-red-200",
            Refunded: "bg-gray-100 text-gray-700 border-gray-200",
        };

        return styles[status] || "bg-gray-100 text-gray-600 border-gray-200";
    };

        const openAddressForm = () => {
    setAddressForm({
        fullname: address.fullname || user.name || "",
        phone: address.phone || user.phone || "",
        street: address.street || "",
        city: address.city || "",
        state: address.state || "",
        pincode: address.pincode || "",
        country: address.country || "India",
    });

    setAddressMessage("");
    setShowAddressForm(true);
};

const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((prev) => ({
        ...prev,
        [name]: value,
    }));
};

const handleAddressSubmit = async (e) => {
    e.preventDefault();

    try {
        setSavingAddress(true);
        setAddressMessage("");

        const response = await fetch(
            `${import.meta.env.VITE_API_URL}/shipping-address`,
            {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(addressForm),
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Unable to save address");
        }

        // Update React user context immediately
        setUser(data.user);

        setAddressMessage("Address saved successfully!");
        setShowAddressForm(false);

    } catch (error) {
        setAddressMessage(error.message);
    } finally {
        setSavingAddress(false);
    }
};


    const InfoCard = ({ icon: Icon, title, value }) => (
        <div className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 transition hover:border-orange-200 hover:shadow-sm">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
                <Icon size={20} />
            </div>

            <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    {title}
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                    {value || "Not provided"}
                </p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f5f6f8] px-4 py-10 sm:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Top Navigation */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <button
                            onClick={() => navigate(-1)}
                            className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-orange-500"
                        >
                            <ArrowLeft size={16} />
                            Back
                        </button>

                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                            My Account
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage your personal information and account.
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 rounded-xl border border-red-100 bg-white px-4 py-3 text-sm font-semibold text-red-500 shadow-sm transition hover:bg-red-50"
                    >
                        <LogOut size={17} />
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>

                {/* Profile Hero */}
                <div className="relative overflow-hidden rounded-3xl bg-[#171717] p-7 text-white shadow-xl sm:p-10">

                    <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
                    <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl" />

                    <div className="relative flex flex-col items-center gap-6 sm:flex-row">

                        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border border-white/20 bg-gradient-to-br from-orange-400 to-orange-600 text-5xl font-bold shadow-lg">
                            {initial}
                        </div>

                        <div className="flex-1 text-center sm:text-left">
                            <div className="mb-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
                                    MY ACCOUNT
                                </span>

                                {user.isverified && (
                                    <span className="flex items-center gap-1 rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold text-green-400">
                                        <CheckCircle2 size={13} />
                                        Verified
                                    </span>
                                )}
                            </div>

                            <h2 className="text-3xl font-bold capitalize">
                                {user.name || "Customer"}
                            </h2>

                            <p className="mt-2 text-sm text-gray-400">
                                {user.email}
                            </p>

                            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm capitalize text-gray-300">
                                <ShieldCheck size={16} className="text-orange-400" />
                                {user.role || "User"} Account
                            </div>
                        </div>

                        <div className="hidden lg:block">
                            <UserRound size={90} className="text-white/10" />
                        </div>
                    </div>
                </div>

                {/* Account Overview */}
                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-500">
                                Account Role
                            </p>
                            <ShieldCheck className="text-orange-500" size={22} />
                        </div>
                        <h3 className="mt-3 text-xl font-bold capitalize text-gray-900">
                            {user.role || "User"}
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                            Your account permissions
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-500">
                                Verification
                            </p>
                            <CheckCircle2 className="text-green-500" size={22} />
                        </div>
                        <h3 className="mt-3 text-xl font-bold text-gray-900">
                            {user.isverified ? "Verified" : "Not Verified"}
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                            Email/account verification status
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-500">
                                Account Status
                            </p>
                            <LockKeyhole className="text-orange-500" size={22} />
                        </div>
                        <h3 className={`mt-3 text-xl font-bold ${user.isblocked ? "text-red-500" : "text-green-600"}`}>
                            {user.isblocked ? "Blocked" : "Active"}
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                            Current account status
                        </p>
                    </div>
                </div>

                {/* Personal Information */}
                <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-7 flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">
                                Personal Information
                            </h3>
                            <p className="mt-1 text-sm text-gray-400">
                                Your registered account details
                            </p>
                        </div>

                        <UserRound size={25} className="text-orange-500" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <InfoCard icon={Hash} title="Account ID" value={user._id} />
                        <InfoCard icon={UserRound} title="Full Name" value={user.name} />
                        <InfoCard icon={Mail} title="Email Address" value={user.email} />
                        <InfoCard icon={Phone} title="Phone Number" value={user.phone} />

                    </div>
                </div>

                {/* Address Information */}
                {Object.values(address).some(Boolean) ? (
    <div className="rounded-2xl border border-orange-100 bg-orange-50/50 p-6">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">

            <div className="flex items-start gap-3">

                <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                    <MapPin size={22} />
                </div>

                <div>
                    <h4 className="font-bold text-gray-900">
                        {address.fullname || user.name}
                    </h4>

                    <p className="mt-1 text-sm text-gray-600">
                        {address.street}
                    </p>

                    <p className="text-sm text-gray-600">
                        {[address.city, address.state, address.pincode]
                            .filter(Boolean)
                            .join(", ")}
                    </p>

                    <p className="text-sm text-gray-600">
                        {address.country}
                    </p>

                    <p className="mt-2 text-sm font-medium text-gray-800">
                        Phone: {address.phone || user.phone || "Not provided"}
                    </p>
                </div>

            </div>

            <button
                onClick={openAddressForm}
                className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-500 hover:text-white"
            >
                <Pencil size={16} />
                Edit Address
            </button>

        </div>
    </div>
) : (
    <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-10 text-center">

        <MapPin className="mx-auto text-gray-300" size={35} />

        <p className="mt-3 font-semibold text-gray-700">
            No address added yet
        </p>

        <p className="mt-1 text-sm text-gray-400">
            Add your shipping address for faster checkout.
        </p>

        <button
            onClick={openAddressForm}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
            <Plus size={17} />
            Add Shipping Address
        </button>

    </div>
)}


{/* ADD / EDIT ADDRESS MODAL */}

{showAddressForm && (
    <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
        onClick={() => !savingAddress && setShowAddressForm(false)}
    >
        <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
        >

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5 sm:px-8">

                <div>
                    <div className="flex items-center gap-2">
                        <div className="rounded-xl bg-orange-100 p-2 text-orange-500">
                            <MapPin size={20} />
                        </div>

                        <h3 className="text-xl font-bold text-gray-900">
                            {Object.values(address).some(Boolean)
                                ? "Edit Shipping Address"
                                : "Add Shipping Address"}
                        </h3>
                    </div>

                    <p className="mt-2 text-sm text-gray-400">
                        Enter your delivery details below.
                    </p>
                </div>

                <button
                    type="button"
                    disabled={savingAddress}
                    onClick={() => setShowAddressForm(false)}
                    className="rounded-xl bg-gray-100 p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                >
                    <X size={20} />
                </button>

            </div>

            {/* Address Form */}
            <form onSubmit={handleAddressSubmit} className="p-6 sm:p-8">

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* Full Name */}
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name *
                        </label>

                        <input
                            type="text"
                            name="fullname"
                            value={addressForm.fullname}
                            onChange={handleAddressChange}
                            placeholder="Enter full name"
                            required
                            maxLength={100}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Phone Number *
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            value={addressForm.phone}
                            onChange={handleAddressChange}
                            placeholder="10-digit phone number"
                            pattern="[0-9]{10}"
                            maxLength={10}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Pincode */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Pincode *
                        </label>

                        <input
                            type="text"
                            name="pincode"
                            value={addressForm.pincode}
                            onChange={handleAddressChange}
                            placeholder="Enter pincode"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Street */}
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Street Address *
                        </label>

                        <textarea
                            name="street"
                            value={addressForm.street}
                            onChange={handleAddressChange}
                            placeholder="House number, street, area, landmark..."
                            rows={3}
                            maxLength={250}
                            required
                            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* City */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            City *
                        </label>

                        <input
                            type="text"
                            name="city"
                            value={addressForm.city}
                            onChange={handleAddressChange}
                            placeholder="Enter city"
                            maxLength={100}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* State */}
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            State *
                        </label>

                        <input
                            type="text"
                            name="state"
                            value={addressForm.state}
                            onChange={handleAddressChange}
                            placeholder="Enter state"
                            maxLength={100}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                    {/* Country */}
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Country *
                        </label>

                        <input
                            type="text"
                            name="country"
                            value={addressForm.country}
                            onChange={handleAddressChange}
                            required
                            maxLength={100}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                    </div>

                </div>

                {/* Error Message */}
                {addressMessage && (
                    <div className="mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                        {addressMessage}
                    </div>
                )}

                {/* Footer Buttons */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                    <button
                        type="button"
                        disabled={savingAddress}
                        onClick={() => setShowAddressForm(false)}
                        className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={savingAddress}
                        className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {savingAddress ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save size={17} />
                                Save Address
                            </>
                        )}
                    </button>

                </div>

            </form>
        </div>
    </div>
)}


                {/* MY ORDERS */}
                <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">

                    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <div className="flex items-center gap-3">
                                <h3 className="text-xl font-bold text-gray-900">
                                    My Orders
                                </h3>

                                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
                                    {orders.length} Orders
                                </span>
                            </div>

                            <p className="mt-1 text-sm text-gray-400">
                                Track and manage your purchases.
                            </p>
                        </div>

                        <button
                            onClick={fetchOrders}
                            disabled={ordersLoading}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-orange-300 hover:text-orange-500 disabled:opacity-50"
                        >
                            <RefreshCw size={15} className={ordersLoading ? "animate-spin" : ""} />
                            Refresh Orders
                        </button>
                    </div>

                    {/* Loading */}
                    {ordersLoading && (
                        <div className="flex flex-col items-center py-12">
                            <div className="h-9 w-9 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
                            <p className="mt-4 text-sm text-gray-400">
                                Loading your orders...
                            </p>
                        </div>
                    )}

                    {/* Error */}
                    {!ordersLoading && ordersError && (
                        <div className="rounded-xl border border-red-100 bg-red-50 p-6 text-center">
                            <p className="font-semibold text-red-600">
                                {ordersError}
                            </p>

                            <button
                                onClick={fetchOrders}
                                className="mt-3 text-sm font-semibold text-orange-600 hover:underline"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty Orders */}
                    {!ordersLoading && !ordersError && orders.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-14 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-400">
                                <ShoppingBag size={30} />
                            </div>

                            <h4 className="mt-4 text-lg font-bold text-gray-800">
                                No Orders Yet
                            </h4>

                            <p className="mt-2 text-sm text-gray-400">
                                Your purchases will appear here once you place an order.
                            </p>

                            <button
                                onClick={() => navigate("/product")}
                                className="mt-5 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                            >
                                Start Shopping
                            </button>
                        </div>
                    )}

                    {/* Order List */}
                    {!ordersLoading && !ordersError && orders.length > 0 && (
                        <div className="space-y-5">

                            {orders.map((order) => {
                                const isExpanded = expandedOrder === order._id;

                                return (
                                    <div
                                        key={order._id}
                                        className="overflow-hidden rounded-2xl border border-gray-200 transition hover:border-orange-200"
                                    >

                                        {/* Order Header */}
                                        <div className="p-5 sm:p-6">

                                            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                                                <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">

                                                    <div>
                                                        <p className="text-xs text-gray-400">
                                                            ORDER NUMBER
                                                        </p>
                                                        <p className="mt-1 break-all text-sm font-bold text-gray-900">
                                                            {order.orderNumber}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-gray-400">
                                                            ORDER DATE
                                                        </p>
                                                        <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                                            <CalendarDays size={15} className="text-orange-500" />
                                                            {formatDate(order.createdAt)}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-xs text-gray-400">
                                                            TOTAL AMOUNT
                                                        </p>
                                                        <p className="mt-1 flex items-center gap-1 text-lg font-bold text-gray-900">
                                                            <IndianRupee size={17} />
                                                            {Number(order.totalAmount || 0).toLocaleString("en-IN")}
                                                        </p>
                                                    </div>

                                                </div>

                                                <button
                                                    onClick={() =>
                                                        setExpandedOrder(
                                                            isExpanded ? null : order._id
                                                        )
                                                    }
                                                    className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-600"
                                                >
                                                    {isExpanded ? "Hide Details" : "View Details"}
                                                    {isExpanded
                                                        ? <ChevronUp size={17} />
                                                        : <ChevronDown size={17} />
                                                    }
                                                </button>

                                            </div>

                                            {/* Status and Payment */}
                                            <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">

                                                <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle(order.orderStatus)}`}>
                                                    Order: {order.orderStatus}
                                                </span>

                                                <span className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle(order.paymentStatus)}`}>
                                                    Payment: {order.paymentStatus}
                                                </span>

                                                <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-600">
                                                    {order.paymentMethod}
                                                </span>

                                            </div>
                                        </div>

                                        {/* Expanded Order Details */}
                                        {isExpanded && (
                                            <div className="border-t border-gray-100 bg-gray-50/70 p-5 sm:p-6">

                                                {/* Products */}
                                                <h4 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                                                    <Package size={18} className="text-orange-500" />
                                                    Ordered Products
                                                </h4>

                                                <div className="space-y-3">

                                                    {order.items?.map((item, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center"
                                                        >

                                                            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                                                                {item.image ? (
                                                                    <img
                                                                        src={item.image}
                                                                        alt={item.productName}
                                                                        className="h-full w-full object-contain"
                                                                    />
                                                                ) : (
                                                                    <div className="flex h-full items-center justify-center text-gray-300">
                                                                        <Package size={28} />
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="min-w-0 flex-1">
                                                                <h5 className="font-semibold text-gray-900">
                                                                    {item.productName}
                                                                </h5>

                                                                <p className="mt-1 text-sm text-gray-400">
                                                                    Quantity: {item.quantity}
                                                                </p>

                                                                <p className="mt-1 text-sm text-gray-500">
                                                                    Unit Price: {formatPrice(item.unitPrice)}
                                                                </p>
                                                            </div>

                                                            <p className="font-bold text-gray-900">
                                                                {formatPrice(item.lineTotal)}
                                                            </p>

                                                        </div>
                                                    ))}

                                                </div>

                                                {/* Price Summary */}
                                                <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">

                                                    <div className="rounded-xl border border-gray-100 bg-white p-5">

                                                        <h4 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                                                            <Truck size={18} className="text-orange-500" />
                                                            Shipping Address
                                                        </h4>

                                                        <div className="space-y-1 text-sm text-gray-600">
                                                            <p className="font-semibold text-gray-900">
                                                                {order.shippingAddress?.fullname}
                                                            </p>

                                                            <p>{order.shippingAddress?.phone}</p>
                                                            <p>{order.shippingAddress?.street}</p>

                                                            <p>
                                                                {[
                                                                    order.shippingAddress?.city,
                                                                    order.shippingAddress?.state,
                                                                    order.shippingAddress?.pincode
                                                                ].filter(Boolean).join(", ")}
                                                            </p>

                                                            <p>{order.shippingAddress?.country}</p>
                                                        </div>

                                                    </div>

                                                    <div className="rounded-xl border border-gray-100 bg-white p-5">

                                                        <h4 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                                                            <CreditCard size={18} className="text-orange-500" />
                                                            Payment Summary
                                                        </h4>

                                                        <div className="space-y-3 text-sm">

                                                            <div className="flex justify-between text-gray-500">
                                                                <span>Subtotal</span>
                                                                <span>{formatPrice(order.subtotal)}</span>
                                                            </div>

                                                            <div className="flex justify-between text-gray-500">
                                                                <span>Shipping Charge</span>
                                                                <span>{formatPrice(order.shippingCharge)}</span>
                                                            </div>

                                                            <div className="flex justify-between text-gray-500">
                                                                <span>Tax</span>
                                                                <span>{formatPrice(order.tax)}</span>
                                                            </div>

                                                            <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-bold text-gray-900">
                                                                <span>Total</span>
                                                                <span>{formatPrice(order.totalAmount)}</span>
                                                            </div>

                                                        </div>

                                                        <div className="mt-5 rounded-lg bg-orange-50 p-3">
                                                            <p className="text-xs text-gray-500">
                                                                Payment Method
                                                            </p>
                                                            <p className="mt-1 font-bold text-orange-600">
                                                                {order.paymentMethod}
                                                            </p>
                                                        </div>

                                                        {order.paymentReference && (
                                                            <p className="mt-3 break-all text-xs text-gray-400">
                                                                Payment Reference: {order.paymentReference}
                                                            </p>
                                                        )}

                                                    </div>

                                                </div>

                                            </div>
                                        )}

                                    </div>
                                );
                            })}

                        </div>
                    )}

                </div>

                {/* Bottom Section */}
                <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#171717] p-6 text-center text-white sm:flex-row sm:text-left">
                    <div className="flex items-center gap-3">
                        <Package className="text-orange-400" size={25} />
                        <div>
                            <h4 className="font-semibold">
                                Ready to shop?
                            </h4>
                            <p className="text-xs text-gray-400">
                                Explore our latest collection.
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate("/product")}
                        className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                    >
                        Explore Products
                    </button>
                </div>

            </div>
        </div>
    );
};

export default UserProf;
