
import React, { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Package,
    Boxes,
    Star,
    Eye,
    EyeOff
} from "lucide-react";
import toast from "react-hot-toast";

const AdminProduct = () => {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

const [saving, setSaving] = useState(false);

const [formData, setFormData] = useState({
    productName: "",
    description: "",
    price: "",
    discountprice: "",
    category: "",
    images: "",
    stock: 0,
    sizes: "",
    colors: "",
    isFeatured: false,
    isActive: true,
    ratings: 0,
    numReviews: 0,
});

const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
    }));
};
const resetForm = () => {
    setFormData({
        productName: "",
        description: "",
        price: "",
        discountprice: "",
        category: "",
        images: "",
        stock: 0,
        sizes: "",
        colors: "",
        isFeatured: false,
        isActive: true,
        ratings: 0,
        numReviews: 0,
    });
};

    // Fetch Products
    const fetchproducts = async () => {
        try {
            setLoading(true);

            const res = await fetch(`${import.meta.env.VITE_API_URL}/product`, {
                method: "GET",
                credentials: "include"
            });

            const data = await res.json();

            if (data.success) {
                setProducts(data.products || []);
            } else {
                toast.error(data.message || "Failed to fetch products");
            }

        } catch (error) {
            console.log(error);
            toast.error("Failed to fetch products");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchproducts();
    }, []);

    // Search Filter
    const filteredproducts = products.filter((product) =>
        product.productName?.toLowerCase().includes(search.toLowerCase()) ||
        product.category?.toLowerCase().includes(search.toLowerCase())
    );

    // Delete Product
    const deleteproduct = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/product/${id}`, {
                method: "DELETE",
                credentials: "include"
            });

            const data = await res.json();

            if (data.success) {
                toast.success("Product deleted successfully");
                setProducts(prev => prev.filter(product => product._id !== id));
            } else {
                toast.error(data.message || "Failed to delete product");
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        }
    };

    const openEditForm = (product) => {
    setEditingProduct(product);

    setFormData({
        productName: product.productName || "",
        description: product.description || "",
        price: product.price ?? "",
        discountprice: product.discountprice ?? "",
        category: product.category || "",
        images: (product.images || []).join("\n"),
        stock: product.stock ?? 0,
        sizes: (product.sizes || []).join(", "),
        colors: (product.colors || []).join(", "),
        isFeatured: Boolean(product.isFeatured),
        isActive: product.isActive !== false,
        ratings: product.ratings ?? 0,
        numReviews: product.numReviews ?? 0,
    });

    setShowForm(true);
};

const handleproductedit = async (id) => {
    try {
        const productData = {
            ...formData,
            price: Number(formData.price),
            discountprice:
                formData.discountprice === ""
                    ? null
                    : Number(formData.discountprice),
            stock: Number(formData.stock),
            ratings: Number(formData.ratings),
            numReviews: Number(formData.numReviews),

            images: formData.images
                .split(/[\n,]+/)
                .map((url) => url.trim())
                .filter(Boolean),

            sizes: formData.sizes
                .split(",")
                .map((size) => size.trim())
                .filter(Boolean),

            colors: formData.colors
                .split(",")
                .map((color) => color.trim())
                .filter(Boolean),
        };

        setSaving(true);

        const res = await fetch(
            `${import.meta.env.VITE_API_URL}/product/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(productData),
            }
        );

        const data = await res.json();

        if (!res.ok || !data.success) {
            throw new Error(data.message || "Failed to update product");
        }

        toast.success("Product updated successfully!");

        setProducts((prev) =>
            prev.map((product) =>
                product._id === id ? data.product : product
            )
        );

        setShowForm(false);
        setEditingProduct(null);
        resetForm();

    } catch (error) {
        console.log(error);
        toast.error(error.message || "Something went wrong");
    } finally {
        setSaving(false);
    }
};


    const addProduct = async (e) => {
    e.preventDefault();

    if (!formData.productName.trim() ||
        !formData.description.trim() ||
        !formData.category.trim() ||
        formData.price === "") {
        toast.error("Please fill all required fields");
        return;
    }

    const price = Number(formData.price);
    const discountprice =
        formData.discountprice === ""
            ? null
            : Number(formData.discountprice);

    const stock = Number(formData.stock);

    if (price < 0 || !Number.isFinite(price)) {
        toast.error("Enter a valid product price");
        return;
    }

    if (
        discountprice !== null &&
        (!Number.isFinite(discountprice) ||
            discountprice < 0 ||
            discountprice > price)
    ) {
        toast.error("Discount price must be between 0 and the original price");
        return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
        toast.error("Stock must be a valid non-negative number");
        return;
    }

    const productData = {
        productName: formData.productName.trim(),
        description: formData.description.trim(),
        price,
        discountprice,
        category: formData.category.trim(),

        // Convert comma/newline separated URLs into an array
        images: formData.images
            .split(/[\n,]+/)
            .map((url) => url.trim())
            .filter(Boolean),

        stock,

        // Convert comma-separated values into arrays
        sizes: formData.sizes
            .split(",")
            .map((size) => size.trim())
            .filter(Boolean),

        colors: formData.colors
            .split(",")
            .map((color) => color.trim())
            .filter(Boolean),

        isFeatured: formData.isFeatured,
        isActive: formData.isActive,
        ratings: Number(formData.ratings),
        numReviews: Number(formData.numReviews),
    };

    try {
        setSaving(true);

        const res = await fetch(
            `${import.meta.env.VITE_API_URL}/product`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(productData),
            }
        );

        const data = await res.json();

        if (!res.ok || !data.success) {
            throw new Error(data.message || "Failed to add product");
        }

        toast.success("Product added successfully!");

        resetForm();
        setShowForm(false);

        // Refresh the product list
        fetchproducts();

    } catch (error) {
        console.log(error);
        toast.error(error.message || "Something went wrong");
    } finally {
        setSaving(false);
    }
};

    return (
        <div className="min-h-screen bg-[#f5f6fa] p-5 md:p-9">

            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-5 mb-8">

                <div>
                    <p className="text-sm text-gray-400 font-medium mb-2">
                        ADMIN / INVENTORY
                    </p>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Product Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage and monitor your store productss
                    </p>
                </div>

                <button
                    onClick={() => {
                        setEditingProduct(null);
                        resetForm();
                        setShowForm(true);
                    }}
                    className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                    <Plus size={19} />
                   Add New Product
                </button>

            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">

                <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">Total Products</p>
                        <Package className="text-indigo-600" size={25} />
                    </div>
                    <h2 className="text-3xl font-bold mt-3">
                        {products.length}
                    </h2>
                </div>

                <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">In Stock</p>
                        <Boxes className="text-emerald-600" size={25} />
                    </div>
                    <h2 className="text-3xl font-bold mt-3">
                        {products.filter(p => p.stock > 0).length}
                    </h2>
                </div>

                <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">Out of Stock</p>
                        <EyeOff className="text-red-500" size={25} />
                    </div>
                    <h2 className="text-3xl font-bold mt-3">
                        {products.filter(p => p.stock === 0).length}
                    </h2>
                </div>

                <div className="bg-white rounded-xl p-5 border border-gray-100">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-gray-500">Featured</p>
                        <Star className="text-orange-500" size={25} />
                    </div>
                    <h2 className="text-3xl font-bold mt-3">
                        {products.filter(p => p.isFeatured).length}
                    </h2>
                </div>

            </div>


            {/* Add Product Form */}
        {showForm && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-5 md:p-8 scrollbar-none">

        <div className="flex justify-between items-center mb-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">
                    {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                    {editingProduct
                    ? "Update the product details below"
                    : "Enter the product details below"}
                </p>
            </div>

            <button
                type="button"
                onClick={() => {
                    setShowForm(false);
                    resetForm();
                }}
                className="text-gray-500 hover:text-red-500 text-2xl"
            >
                ×
            </button>
        </div>

        <form
    onSubmit={(e) => {
        e.preventDefault();

        if (editingProduct) {
            handleproductedit(editingProduct._id);
        } else {
            addProduct(e);
        }
    }}
    className="space-y-6"
>

            {/* Basic Information */}
            <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                    Basic Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Product Name *
                        </label>
                        <input
                            name="productName"
                            value={formData.productName}
                            onChange={handleFormChange}
                            placeholder="Enter product name"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Category *
                        </label>
                        <input
                            name="category"
                            value={formData.category}
                            onChange={handleFormChange}
                            placeholder="Example: Electronics"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                            required
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-700">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleFormChange}
                            rows={4}
                            placeholder="Describe your product..."
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500 resize-none"
                            required
                        />
                    </div>

                </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Pricing and Stock */}
            <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                    Pricing & Inventory
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Original Price (₹) *
                        </label>
                        <input
                            type="number"
                            name="price"
                            min="0"
                            step="0.01"
                            value={formData.price}
                            onChange={handleFormChange}
                            placeholder="2999"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Discount Price (₹)
                        </label>
                        <input
                            type="number"
                            name="discountprice"
                            min="0"
                            step="0.01"
                            value={formData.discountprice}
                            onChange={handleFormChange}
                            placeholder="1999"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Stock Quantity *
                        </label>
                        <input
                            type="number"
                            name="stock"
                            min="0"
                            value={formData.stock}
                            onChange={handleFormChange}
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                            required
                        />
                    </div>

                </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Images */}
            <div>
                <h3 className="font-semibold text-gray-800 mb-2">
                    Product Images
                </h3>

                <p className="text-xs text-gray-400 mb-3">
                    Enter image URLs separated by commas or new lines.
                </p>

                <textarea
                    name="images"
                    value={formData.images}
                    onChange={handleFormChange}
                    rows={3}
                    placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"}
                    className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500 resize-none"
                />
            </div>

            <div className="border-t border-gray-100" />

            {/* Variants */}
            <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                    Product Variants
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Sizes
                        </label>
                        <input
                            name="sizes"
                            value={formData.sizes}
                            onChange={handleFormChange}
                            placeholder="S, M, L, XL"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">
                            Colors
                        </label>
                        <input
                            name="colors"
                            value={formData.colors}
                            onChange={handleFormChange}
                            placeholder="Black, White, Blue"
                            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
                        />
                    </div>

                </div>
            </div>

            <div className="border-t border-gray-100" />


            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
    <div>
        <label className="text-sm font-medium text-gray-700">
            Initial Rating (0–5)
        </label>
        <input
            type="number"
            name="ratings"
            min="0"
            max="5"
            step="0.1"
            value={formData.ratings}
            onChange={handleFormChange}
            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
        />
    </div>

    <div>
        <label className="text-sm font-medium text-gray-700">
            Number of Reviews
        </label>
        <input
            type="number"
            name="numReviews"
            min="0"
            value={formData.numReviews}
            onChange={handleFormChange}
            className="w-full mt-2 border border-gray-200 rounded-lg p-3 outline-none focus:border-orange-500"
        />
    </div>
</div>

            {/* Product Settings */}
            <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                    Product Settings
                </h3>

                <div className="flex flex-col sm:flex-row gap-5">

                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            name="isFeatured"
                            checked={formData.isFeatured}
                            onChange={handleFormChange}
                            className="w-4 h-4 accent-orange-600"
                        />
                        <span className="text-sm text-gray-700">
                            Mark as Featured
                        </span>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleFormChange}
                            className="w-4 h-4 accent-orange-600"
                        />
                        <span className="text-sm text-gray-700">
                            Product Active
                        </span>
                    </label>

                </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">

                <button
                    type="button"
                    onClick={() => {        
                        setShowForm(false);
                        setEditingProduct(null);
                        resetForm();
                    }}
                    className="px-6 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 font-semibold"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={saving}
                    className="px-7 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold disabled:opacity-50"
                >
                   {saving
                    ? "Saving..."
                    : editingProduct
                        ? "Update Product"
                        : "Save Product"}
                </button>

            </div>

        </form>
    </div>
    </div>
)}

            {/* Product Table */}
            <div className="bg-white rounded-xl border border-gray-100 p-5 md:p-7">

                {/* Search */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">

                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            All Products
                        </h2>

                        <p className="text-sm text-gray-400 mt-1">
                            {filteredproducts.length} products found
                        </p>
                    </div>

                    <div className="relative w-full sm:w-80">
                        <Search
                            size={18}
                            className="absolute left-3 top-3 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search name or category..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2.5 pl-10 pr-4 outline-none focus:border-indigo-500"
                        />
                    </div>

                </div>

                {/* Table Heading */}
                <div className="hidden lg:grid grid-cols-12 gap-4 px-5 py-4 bg-gray-50 rounded-lg text-xs font-semibold uppercase tracking-wide text-gray-500">

                    <div className="col-span-1">Image</div>
                    <div className="col-span-3">Product</div>
                    <div className="col-span-2">Category</div>
                    <div className="col-span-2">Price</div>
                    <div className="col-span-1">Stock</div>
                    <div className="col-span-1">Status</div>
                    <div className="col-span-2 text-center">Actions</div>

                </div>

                {/* Product Rows */}
                <div className="divide-y divide-gray-100">

                    {loading ? (

                        <div className="text-center py-16 text-gray-400">
                            Loading products...
                        </div>

                    ) : filteredproducts.length === 0 ? (

                        <div className="text-center py-16">
                            <Package size={40} className="mx-auto text-gray-300 mb-3" />
                            <p className="text-gray-500 font-medium">
                                No products found
                            </p>
                        </div>

                    ) : (

                        filteredproducts.map((product) => (

                            <div
                                key={product._id}
                                className="grid grid-cols-2 lg:grid-cols-12 gap-4 items-center px-3 lg:px-5 py-5 hover:bg-gray-50 transition"
                            >

                                {/* Image */}
                                <div className="col-span-1 lg:col-span-1">
                                    <img
                                        src={product.images?.[0] || "/placeholder.png"}
                                        alt={product.productName}
                                        className="w-20 h-20 object-contain bg-gray-50 rounded-lg p-2"
                                    />
                                </div>

                                {/* Product */}
                                <div className="col-span-1 lg:col-span-3 min-w-0">
                                    <h3 className="font-semibold text-gray-900 truncate">
                                        {product.productName}
                                    </h3>

                                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                                        {product.description}
                                    </p>

                                    {product.isFeatured && (
                                        <span className="inline-flex items-center gap-1 text-xs text-orange-600 mt-2">
                                            <Star size={12} />
                                            Featured
                                        </span>
                                    )}
                                </div>

                                {/* Category */}
                                <div className="col-span-1 lg:col-span-2">
                                    <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
                                        {product.category}
                                    </span>
                                </div>

                                {/* Price */}
                                <div className="col-span-1 lg:col-span-2">
                                    <p className="font-bold text-gray-900">
                                        ₹{Number(product.discountprice ?? product.price).toLocaleString("en-IN")}
                                    </p>

                                    {product.discountprice != null && (
                                        <p className="text-xs text-gray-400 line-through mt-1">
                                            ₹{Number(product.price).toLocaleString("en-IN")}
                                        </p>
                                    )}
                                </div>

                                {/* Stock */}
                                <div className="col-span-1 lg:col-span-1">
                                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                                        product.stock > 0
                                            ? "bg-emerald-50 text-emerald-600"
                                            : "bg-red-50 text-red-600"
                                    }`}>
                                        {product.stock > 0 ? product.stock : "Out"}
                                    </span>
                                </div>

                                {/* Status */}
                                <div className="col-span-1 lg:col-span-1">
                                    <span className={`text-xs font-semibold px-2 py-1.5 rounded-full ${
                                        product.isActive
                                            ? "bg-blue-50 text-blue-600"
                                            : "bg-gray-100 text-gray-500"
                                    }`}>
                                        {product.isActive ? "Active" : "Inactive"}
                                    </span>
                                </div>

                                {/* Actions */}
                                <div className="col-span-1 lg:col-span-2 flex items-center justify-end lg:justify-center gap-2">

                                    <button
                                        title="Edit Product"
                                        onClick={() => openEditForm(product)}
                                        className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        title="Delete Product"
                                        onClick={() => deleteproduct(product._id)}
                                        className="p-2.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition"
                                    >
                                        <Trash2 size={17} />
                                    </button>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </div>
    );
};

export default AdminProduct;
