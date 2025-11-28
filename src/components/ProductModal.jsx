import { useState, useEffect } from "react";
import Modal from "react-modal";

export default function ProductModal({
    isOpen,
    onRequestClose,
    onSubmit,
    initialData,
}) {
    const defaultForm = {
        title: "",
        price: "",
        description: "",
        image: "",
        category: "Uncategorized",
        brand: "No brand",
        discountPercentage: 0,
        minimumOrderQuantity: 1,
        rating: 0,
        sku: "",
        stock: 0,
        tags: [],
        thumbnail: "",
        weight: 0.1,
    };

    const [form, setForm] = useState(defaultForm);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setForm({
            ...defaultForm,
            ...initialData,
            price: initialData?.price || "",
            thumbnail: initialData?.image || initialData?.thumbnail || "",
            sku: initialData?.sku || "SKU-" + Date.now(),
            tags: initialData?.tags || [],
        });
        setErrors({});
    }, [initialData, isOpen]);

    function validate() {
        const e = {};
        if (!form.title?.trim()) e.title = "Tên không được để trống";
        if (form.price === "" || isNaN(Number(form.price)))
            e.price = "Giá phải là số";
        return e;
    }

    // Submit form
    async function handleSubmit(e) {
        e.preventDefault();
        setErrors({});

        const clientErrors = validate();
        if (Object.keys(clientErrors).length) return setErrors(clientErrors);

        try {
            setLoading(true);
            await onSubmit({
                title: form.title,
                price: Number(form.price),
                description: form.description,
                image: form.image,
                thumbnail: form.image?.slice(0, 255) || "",
                category: form.category || "Uncategorized",
                brand: form.brand || "No brand",
                discountPercentage: Number(form.discountPercentage) || 0,
                minimumOrderQuantity: Number(form.minimumOrderQuantity) || 1,
                rating: Number(form.rating) || 0,
                sku: form.sku || "SKU-" + Date.now(),
                stock: Number(form.stock) || 0,
                tags: form.tags.length ? form.tags : ["general"],
                weight: Number(form.weight) || 0.1,
            });
        } catch (error) {
            if (error?.data?.errors) {
                const apiErr = {};
                Object.keys(error.data.errors).forEach((key) => {
                    apiErr[key] = error.data.errors[key][0];
                });
                setErrors(apiErr);
            } else {
                alert("Lỗi server, thử lại sau!");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            ariaHideApp={false}
            className="bg-white max-w-md mx-auto mt-24 rounded-xl p-6 outline-none shadow-lg"
            overlayClassName="fixed inset-0 bg-black/40 flex items-start justify-center z-50"
        >
            <h2 className="text-xl font-semibold mb-4">
                {initialData ? "Sửa sản phẩm" : "Thêm sản phẩm"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Title */}
                <div>
                    <input
                        className="w-full px-3 py-2 border rounded-lg"
                        placeholder="Tên sản phẩm"
                        value={form.title}
                        onChange={(e) =>
                            setForm({ ...form, title: e.target.value })
                        }
                    />
                    {errors.title && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.title}
                        </p>
                    )}
                </div>

                {/* Price */}
                <div>
                    <input
                        className="w-full px-3 py-2 border rounded-lg"
                        placeholder="Giá"
                        value={form.price}
                        onChange={(e) =>
                            setForm({ ...form, price: e.target.value })
                        }
                    />
                    {errors.price && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.price}
                        </p>
                    )}
                </div>

                {/* Image */}
                <div>
                    <input
                        className="w-full px-3 py-2 border rounded-lg"
                        placeholder="URL hình ảnh"
                        value={form.image}
                        onChange={(e) =>
                            setForm({ ...form, image: e.target.value })
                        }
                    />
                    {errors.image && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.image}
                        </p>
                    )}
                </div>

                {/* Description */}
                <div>
                    <textarea
                        className="w-full px-3 py-2 border rounded-lg h-24"
                        placeholder="Mô tả"
                        value={form.description}
                        onChange={(e) =>
                            setForm({ ...form, description: e.target.value })
                        }
                    />
                    {errors.description && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.description}
                        </p>
                    )}
                </div>

                {/* Tags */}
                <div>
                    <input
                        className="w-full px-3 py-2 border rounded-lg"
                        placeholder="Tags (ngăn cách bởi dấu phẩy)"
                        value={form.tags.join(", ")}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                tags: e.target.value
                                    .split(",")
                                    .map((t) => t.trim()),
                            })
                        }
                    />
                    {errors.tags && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.tags}
                        </p>
                    )}
                </div>

                <div className="flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={onRequestClose}
                        className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                        disabled={loading}
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        disabled={loading}
                    >
                        {loading ? "Đang lưu..." : "Lưu"}
                    </button>
                </div>
            </form>
        </Modal>
    );
}
