export default function ProductCard({ product, onEdit, onDelete }) {
    return (
        <div className="bg-white shadow rounded-lg overflow-hidden border border-gray-200">
            <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-40 object-cover"
            />
            <div className="p-4">
                <h3 className="font-semibold text-lg truncate">
                    {product.title}
                </h3>
                <p className="text-green-600 font-bold mt-1">
                    {product.price} VNĐ
                </p>
                <p className="text-gray-500 text-sm mt-2">
                    {(product.description || "").slice(0, 80)}
                    {(product.description || "").length > 80 ? "..." : ""}
                </p>

                <div className="flex gap-2 mt-4">
                    <button
                        onClick={() => onEdit(product)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Sửa
                    </button>
                    <button
                        onClick={() => onDelete(product.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
