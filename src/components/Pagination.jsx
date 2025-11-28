import React, { useMemo } from "react";

export default function Pagination({ page, total, limit, onChange }) {
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const pages = useMemo(
        () => Array.from({ length: totalPages }, (_, i) => i + 1),
        [totalPages]
    );

    return (
        <div className="flex items-center gap-2 mt-6">
            {pages.map((p) => (
                <button
                    key={p}
                    onClick={() => onChange(p)}
                    className={`px-3 py-1 rounded border ${
                        p === page
                            ? "bg-black text-white"
                            : "bg-white text-black hover:bg-gray-100"
                    }`}
                >
                    {p}
                </button>
            ))}
        </div>
    );
}
