import React from 'react';

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    maxPagesToShow = 3
}) => {
    const getPageNumbers = () => {
        const pageNumbers = [];
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }

        return pageNumbers;
    };

    return (
        <div className="flex justify-center items-center gap-4 m-6">
            <button
                className="px-4 py-2 rounded-[5px] bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                ‹
            </button>

            {getPageNumbers().map(number => (
                <button
                    key={number}
                    className={`px-4 py-2 rounded-[5px] ${currentPage === number
                        ? "bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white"
                        : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                        } transition-all duration-300`}
                    onClick={() => onPageChange(number)}
                >
                    {number}
                </button>
            ))}

            <button
                className="px-4 py-2 rounded-[5px] bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                ›
            </button>
        </div>
    );
};

export default Pagination;