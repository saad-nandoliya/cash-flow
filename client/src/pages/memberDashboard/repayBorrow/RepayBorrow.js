import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useParams } from "react-router-dom";
import { useBorrow } from "../../../context/BorrowProvider";
import Pagination from "../../layout/Pagination";
import { toast } from "react-toastify";
import DeleteModal from "../../layout/DeleteModal";

const API = process.env.REACT_APP_URL;

const RepayBorrow = () => {
  const { id } = useParams();
  const [repayBorrow, setRepayBorrow] = useState([]);
  const { borrowAmount, depositedAmount, updateBorrowAmount, updateDepositedAmount } = useBorrow();

  useEffect(() => {
    fetchRepayBorrowByMemberId(id);
    updateBorrowAmount(id);
    updateDepositedAmount(id);
  }, [id]);

  const fetchRepayBorrowByMemberId = async (id) => {
    try {
      const res = await axios.get(`${API}/getRepayBorrowPaymentByMemberId/${id}`);
      setRepayBorrow(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  // delete repay borrow data
  const deleteRepayBorrowData = async (rb_Id) => {
    try {
      await axios.delete(`${API}/deleteRepayBorrowPayment/${rb_Id}`);
      toast.success("RepayBorrow payment deleted successfully!");
      fetchRepayBorrowByMemberId(id);
      updateBorrowAmount(id)
      updateDepositedAmount(id)
    } catch (err) {
      toast.error("Failed to delete RepayBorrow payment!");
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
  const currentCategories = repayBorrow.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    // Update total pages whenever categories array changes
    setTotalPages(Math.ceil(repayBorrow.length / itemsPerPage));
  }, [repayBorrow, itemsPerPage]);

  // Change page
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  return (
    <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
      {/* Heading, Stats & Add Borrow Payment Button */}
      <div className="flex flex-col gap-3 mb-3">
        <div className="flex justify-between items-center">
          <p className="text-base sm:text-lg font-medium flex items-center gap-2 ">
            <i className="fas fa-university text-[#4C5AE7]"></i> Deposit Payments
          </p>

          <NavLink to={`/memberDashboard/add-borrowPayment/${id}`}>
            <button className="w-full sm:w-auto text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-xl">
              <i className="fas fa-plus"></i> Add Deposit
            </button>
          </NavLink>
        </div>

        {/* Stats Display */}
        <div className="bg-white p-3 rounded-md sm:w-auto text-xs sm:text-sm shadow-sm">
          <p className="text-gray-700 text-right ">
            Deposited = {depositedAmount}
            <span className="text-red-500"> | </span> Borrow = {borrowAmount}
            <span className="text-red-500"> | </span> Total =
            <span className="text-red-500">
              {borrowAmount - depositedAmount}
            </span>
          </p>
        </div>
      </div>

      {/* Table Container */}
      <div div className="bg-white border rounded sm:w-auto text-xs sm:text-sm overflow-x-auto" >
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="border-b">
              <th className="py-3 px-6 text-left min-w-[180px]">Transaction ID</th>
              <th className="py-3 px-6 text-left min-w-[100px]">Amount</th>
              <th className="py-3 px-6 text-left min-w-[100px]">Depositor</th>
              <th className="py-3 px-6 text-left min-w-[100px]">Note</th>
              <th className="py-3 px-6 text-left min-w-[170px]">Date</th>
              <th className="py-3 px-6 text-center min-w-[100px]">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {currentCategories.length > 0 ? (
              currentCategories.map((item) => (
                <tr key={item.id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-6 font-medium">{item.id}</td>
                  <td className="py-3 px-6 text-green-600">₹ {item.amount}</td>
                  <td className="py-3 px-6">{item.deposite_by}</td>
                  <td className="py-3 px-6">{item.note}</td>
                  <td className="py-3 px-6">{item.date}</td>
                  <td className="py-3 px-6 flex justify-center gap-2">
                    <NavLink to={`/memberDashboard/edit-borrowPayment/${id}/${item.id}`} className="text-[#4C5AE7] hover:text-blue-700">
                      <i className="fas fa-edit"></i>
                    </NavLink>
                    <DeleteModal onDelete={() => deleteRepayBorrowData(item.id)} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">No records found</td>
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

export default RepayBorrow;