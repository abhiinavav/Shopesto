
import React, { useEffect, useMemo, useState } from "react";
import {
    Boxes,
    Package,
    AlertTriangle,
    XCircle,
    Search,
    RefreshCw,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const AdminInventory = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const LOW_STOCK_LIMIT = 5;

    // Fetch products from the existing Product collection
    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(`${API}/product`, {
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch inventory");
            }

            setProducts(data.products || []);
        } catch (err) {
            console.error("Inventory fetch error:", err);
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Calculate inventory statistics
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0),
        0
    );

    const lowStockProducts = products.filter(
        (product) =>
            Number(product.stock) > 0 &&
            Number(product.stock) <= LOW_STOCK_LIMIT
    );

    const outOfStockProducts = products.filter(
        (product) => Number(product.stock) === 0
    );

    const inStockProducts = products.filter(
        (product) => Number(product.stock) > LOW_STOCK_LIMIT
    );

    // Search and filter products
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch =
                product.productName
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||
                product.category
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const stock = Number(product.stock || 0);

            let matchesFilter = true;

            if (filter === "low") {
                matchesFilter =
                    stock > 0 && stock <= LOW_STOCK_LIMIT;
            } else if (filter === "out") {
                matchesFilter = stock === 0;
            } else if (filter === "in") {
                matchesFilter = stock > LOW_STOCK_LIMIT;
            }

            return matchesSearch && matchesFilter;
        });
    }, [products, search, filter]);

    const stats = [
        {
            title: "Total Products",
            value: totalProducts,
            icon: Package,
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            title: "Total Stock Units",
            value: totalStock,
            icon: Boxes,
            color: "text-purple-600",
            bg: "bg-purple-50",
        },
        {
            title: "Low Stock",
            value: lowStockProducts.length,
            icon: AlertTriangle,
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
        {
            title: "Out of Stock",
            value: outOfStockProducts.length,
            icon: XCircle,
            color: "text-red-600",
            bg: "bg-red-50",
        },
    ];

    return (
        <div className="min-h-screen p-5 md:p-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Inventory Management
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        Monitor and manage your product stock.
                    </p>
                </div>

                <button
                    onClick={fetchProducts}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                {stats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.title}
                            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        {item.title}
                                    </p>

                                    <h2 className="text-3xl font-bold mt-2 text-gray-900">
                                        {loading ? "—" : item.value}
                                    </h2>
                                </div>

                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg}`}>
                                    <Icon size={23} className={item.color} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Stock summary */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-8 shadow-sm">
                <h2 className="font-semibold text-gray-900 mb-4">
                    Stock Overview
                </h2>

                <div className="flex flex-wrap gap-6 text-sm">
                    <div>
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 mr-2" />
                        In Stock: <strong>{loading ? "—" : inStockProducts.length}</strong>
                    </div>

                    <div>
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-orange-500 mr-2" />
                        Low Stock: <strong>{loading ? "—" : lowStockProducts.length}</strong>
                    </div>

                    <div>
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-500 mr-2" />
                        Out of Stock: <strong>{loading ? "—" : outOfStockProducts.length}</strong>
                    </div>
                </div>
            </div>

            {/* Inventory table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

                <div className="p-5 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900">
                        Stock Details
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        View stock availability for all products.
                    </p>

                    <div className="flex flex-col lg:flex-row gap-3 mt-5">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search product or category..."
                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500 text-sm"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex gap-2 flex-wrap">
                            {[
                                { label: "All", value: "all" },
                                { label: "In Stock", value: "in" },
                                { label: "Low Stock", value: "low" },
                                { label: "Out of Stock", value: "out" },
                            ].map((item) => (
                                <button
                                    key={item.value}
                                    onClick={() => setFilter(item.value)}
                                    className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                                        filter === item.value
                                            ? "bg-[#F97316] text-white"
                                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                    }`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="p-12 text-center text-gray-500">
                        Loading inventory...
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="p-8 text-center">
                        <p className="text-red-500 mb-3">{error}</p>
                        <button
                            onClick={fetchProducts}
                            className="text-orange-600 font-semibold"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Table */}
                {!loading && !error && (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">Product</th>
                                    <th className="px-5 py-4 font-semibold">Category</th>
                                    <th className="px-5 py-4 font-semibold">Price</th>
                                    <th className="px-5 py-4 font-semibold">Available Stock</th>
                                    <th className="px-5 py-4 font-semibold">Status</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {filteredProducts.map((product) => {
                                    const stock = Number(product.stock || 0);

                                    const status =
                                        stock === 0
                                            ? {
                                                label: "Out of Stock",
                                                style: "bg-red-50 text-red-600",
                                            }
                                            : stock <= LOW_STOCK_LIMIT
                                                ? {
                                                    label: "Low Stock",
                                                    style: "bg-orange-50 text-orange-600",
                                                }
                                                : {
                                                    label: "In Stock",
                                                    style: "bg-green-50 text-green-600",
                                                };

                                    return (
                                        <tr key={product._id} className="hover:bg-gray-50">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3 min-w-[200px]">
                                                    <img
                                                        src={
                                                            product.images?.[0] ||
                                                            "https://placehold.co/50x50?text=No+Image"
                                                        }
                                                        alt={product.productName}
                                                        className="w-11 h-11 rounded-lg object-cover bg-gray-100"
                                                    />

                                                    <span className="font-semibold text-gray-800">
                                                        {product.productName}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-gray-600">
                                                {product.category}
                                            </td>

                                            <td className="px-5 py-4 text-gray-700">
                                                ₹{product.discountprice || product.price}
                                            </td>

                                            <td className="px-5 py-4 font-semibold text-gray-900">
                                                {stock} units
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${status.style}`}>
                                                    {status.label}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {filteredProducts.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="text-center py-12 text-gray-500"
                                        >
                                            No inventory products found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminInventory;
