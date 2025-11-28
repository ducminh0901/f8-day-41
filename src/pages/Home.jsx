import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import Pagination from "@/components/Pagination";
import ProductModal from "@/components/ProductModal";
import {
    useGetProductsQuery,
    useAddProductMutation,
    useUpdateProductMutation,
    useDeleteProductMutation,
} from "@/services/product";

export default function Home() {
    const [page, setPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [editProduct, setEditProduct] = useState(null);

    const { data, isLoading } = useGetProductsQuery({ page, limit: 9 });
    const [addProduct] = useAddProductMutation();
    const [updateProduct] = useUpdateProductMutation();
    const [deleteProduct] = useDeleteProductMutation();

    const handleSubmit = async (formData) => {
        if (editProduct)
            await updateProduct({ id: editProduct.id, ...formData });
        else await addProduct(formData);
        setModalOpen(false);
        setEditProduct(null);
    };

    return (
        <div className="p-6">
            <button
                onClick={() => setModalOpen(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
                Thêm sản phẩm
            </button>
            <div className="grid grid-cols-3 gap-4 mt-4">
                {data?.data.map((p) => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        onEdit={(p) => {
                            setEditProduct(p);
                            setModalOpen(true);
                        }}
                        onDelete={async (id) => {
                            if (confirm("Bạn có chắc muốn xóa sản phẩm này?"))
                                await deleteProduct(id);
                        }}
                    />
                ))}
            </div>
            <Pagination
                page={page}
                total={data?.total || 0}
                limit={9}
                onChange={setPage}
            />
            <ProductModal
                isOpen={modalOpen}
                onRequestClose={() => {
                    setModalOpen(false);
                    setEditProduct(null);
                }}
                onSubmit={handleSubmit}
                initialData={editProduct}
            />
        </div>
    );
}
