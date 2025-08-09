import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useParams } from "react-router-dom";
import { useFund } from "../../../context/FundProvider";
import Pagination from "../../layout/Pagination";
import { toast } from "react-toastify";
import DeleteModal from "../../layout/DeleteModal";

const API = process.env.REACT_APP_URL;

const Fund = () => {
    const { id } = useParams();
    const [refund, setRefund] = useState([]);
    const { fundAmount, reFundAmount, updateFundAmount, updateReFundAmount } = useFund();

    useEffect(() => {
        fetchReFundByMemberId(id);
        updateFundAmount(id);
        updateReFundAmount(id);
    }, [id]);

    // refund by member id 
    const fetchReFundByMemberId = async (id) => {
        try {
            const res = await axios.get(`${API}/getReFundPaymentByMemberId/${id}`);
            setRefund(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    // delete refund data
    const deleteReFundData = async (rfn_Id) => {
        try {
            await axios.delete(`${API}/deleteReFundPayment/${rfn_Id}`);
            toast.success("ReFund payment deleted successfully!");
            fetchReFundByMemberId(id);
        } catch (err) {
            toast.error("Failed to delete ReFund payment!");
            console.error(err);
        }
    };

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(100);
    const [totalPages, setTotalPages] = useState(1);

    // Get current categories
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCategories = refund.slice(indexOfFirstItem, indexOfLastItem);

    useEffect(() => {
        // Update total pages whenever categories array changes
        setTotalPages(Math.ceil(refund.length / itemsPerPage));
    }, [refund, itemsPerPage]);

    // Change page
    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Heading */}
            <div className="flex justify-between items-center mb-3">
                <p className="text-base sm:text-lg font-medium flex items-center gap-2 ">
                    <i className="fas fa-arrow-right-arrow-left text-[#4C5AE7]"></i> Refund Payments
                </p>

                <NavLink to={`/memberDashboard/add-reFund/${id}`}>
                    <button className="w-full sm:w-auto text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-xl">
                        <i className="fas fa-plus"></i> Return Payment
                    </button>
                </NavLink>
            </div>

            {/* Refund Stats */}
            <div className="bg-white p-3 rounded-md sm:w-auto text-xs sm:text-sm shadow-sm mb-3">
                <p className="text-gray-700 text-right">
                    ReFunded = {reFundAmount}
                    <span className="text-green-500"> | </span> Wallet = {fundAmount}
                    <span className="text-green-500"> | </span> Total =
                    <span className="text-green-500"> {fundAmount - reFundAmount} </span>
                </p>
            </div>

            {/* Table Container */}
            <div className="bg-white border rounded sm:w-auto text-xs sm:text-sm overflow-x-auto">
                <table className="w-full">
                    {/* Table Header */}
                    <thead>
                        <tr className="border-b">
                            <th className="py-3 px-6 text-left min-w-[145px]">Transaction ID</th>
                            <th className="py-3 px-6 text-left min-w-[0px]">Amount</th>
                            <th className="py-3 px-6 text-left min-w-[0px]">Withdrawer</th>
                            <th className="py-3 px-6 text-left min-w-[120px]">Returner</th>
                            <th className="py-3 px-6 text-left min-w-[147px]">Note</th>
                            <th className="py-3 px-6 text-left min-w-[130px]">Date</th>
                            <th className="py-3 px-6 text-center min-w-[100px]">Action</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>
                        {currentCategories.length > 0 ? (
                            refund.map((item) => (
                                <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                                    <td className="py-3 px-6 font-medium text-gray-700">{item.id}</td>
                                    <td className="py-3 px-6 text-green-600">₹ {item.amount}</td>
                                    <td className="py-3 px-6">{item.withdrawer_name}</td>
                                    <td className="py-3 px-6">{item.return_by}</td>
                                    <td className="py-3 px-6">{item.note}</td>
                                    <td className="py-3 px-6">{item.date}</td>
                                    <td className="py-3 px-6 flex justify-center gap-2">
                                        <NavLink
                                            to={`/memberDashboard/edit-refund/${id}/${item.id}`}
                                            className="text-[#4D5BE9] hover:text-blue-700 transition"
                                        >
                                            <i className="fas fa-edit"></i>
                                        </NavLink>
                                        <DeleteModal onDelete={() => deleteReFundData(item.id)} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center py-4 text-gray-500">No records found</td>
                            </tr>
                        )}
                    </tbody>
                </table>


                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            </div>
        </div>
    );
};

export default Fund;
