import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useBorrow } from '../../../context/BorrowProvider';
import MemberName from '../../layout/memberDashboard/MemberName';
import { toast } from "react-toastify";


const API = process.env.REACT_APP_URL;

const EditRepayBorrow = () => {
    const Collected_By_name = localStorage.getItem("username");
    const { id, itemId } = useParams();
    const { borrowAmount, depositedAmount } = useBorrow();
    const [originalAmount, setOriginalAmount] = useState(0);
    const [editRepayBorrow, setEditRepayBorrow] = useState({
        amount: "",
        deposite_by: "",
        mobile_no: "",
        m_id: "",
        collected_by: "",
        collected_user: Collected_By_name,
        date: "",
        note: "",
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        fetchRepayBorrowById(itemId)
    }, [itemId]);

    // handle edit repay borrow 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditRepayBorrow((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors("")
    };

    // repay borrow by id 
    const fetchRepayBorrowById = async (itemId) => {
        try {
            const res = await axios.get(`${API}/getRepayBorrowPaymentById/${itemId}`);
            const repayBorrowData = res.data[0];

            const parsedDate = new Date(repayBorrowData.date);
            const localDateString = parsedDate.toLocaleDateString('en-CA');

            setOriginalAmount(repayBorrowData.amount || 0);
            setEditRepayBorrow({
                amount: repayBorrowData.amount || "",
                deposite_by: repayBorrowData.deposite_by || "",
                mobile_no: repayBorrowData.mobile_no || "",
                m_id: repayBorrowData.m_id || "",
                collected_by: repayBorrowData.collected_by || "",
                collected_user: Collected_By_name,
                date: localDateString,
                note: repayBorrowData.note || "",
            });
        } catch (error) {
            console.log(error);
        }
    };

    const depositAmount = parseFloat(editRepayBorrow.amount || 0);
    const totalBorrowAmount = parseFloat(borrowAmount || 0);
    const totalDepositedAmount = parseFloat(depositedAmount || 0);
    const remainingAvailable = totalBorrowAmount - (totalDepositedAmount - originalAmount);

    // handle validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!editRepayBorrow.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(editRepayBorrow.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(editRepayBorrow.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (depositAmount > remainingAvailable) formErrors.amount = `You can only deposit up to ${remainingAvailable} INR`;
        else if (!editRepayBorrow.collected_by) formErrors.collected_by = "Collected By is required!";
        else if (!editRepayBorrow.deposite_by) formErrors.deposite_by = "Deposit By is required!";
        else if (!editRepayBorrow.date) formErrors.date = "Date is required!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle add submit 
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return

        try {
            await axios.put(`${API}/updateRepayBorrowPayment/${itemId}`, editRepayBorrow);
            toast.success("Repay Borrow Payment Updated successfully")

            setEditRepayBorrow({
                amount: "",
                deposite_by: "",
                mobile_no: "",
                m_id: "",
                collected_by: "",
                collected_user: Collected_By_name,
                date: "",
                note: "",
            });

            navigate(`/memberDashboard/borrowPayment/${id}`)
        } catch (error) {
            console.error('Error updating repayment:', error);
            toast.error('Failed to update Repay Borrow Payment. Please try again.');
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="bg-white border rounded-md  p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-wallet text-[#4C5AE7]"></i> Edit Borrow Deposit
                </h2>

                {/*this is input and this is a member*/}
                <MemberName />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Amount <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Amount"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.amount ? 'border-red-500' : ''}`}
                            name="amount"
                            value={editRepayBorrow.amount}
                            onChange={handleChange}
                        />
                        {errors.amount && (
                            <p className="text-red-500 text-xs">{errors.amount}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Collected By <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Collected By"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.collected_by ? 'border-red-500' : ''}`}
                            name="collected_by"
                            value={editRepayBorrow.collected_by}
                            onChange={handleChange}
                        />
                        {errors.collected_by && (
                            <p className="text-red-500 text-xs">{errors.collected_by}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Deposit By <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Deposit By"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.deposite_by ? 'border-red-500' : ''}`}
                            name="deposite_by"
                            value={editRepayBorrow.deposite_by}
                            onChange={handleChange}
                        />
                        {errors.deposite_by && (
                            <p className="text-red-500 text-xs">{errors.deposite_by}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Mobile No</label>
                        <input
                            type="text"
                            placeholder="Mobile No"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            name="mobile_no"
                            value={editRepayBorrow.mobile_no}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="date"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.date ? 'border-red-500' : ''}`}
                            name="date"
                            value={editRepayBorrow.date}
                            onChange={handleChange}
                        />
                        {errors.date && (
                            <p className="text-red-500 text-xs">{errors.date}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Note</label>
                        <input
                            type="text"
                            placeholder="Note"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            name="note"
                            value={editRepayBorrow.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="flex justify-start">
                    <button
                        type="submit"
                        className="bg-[#5F6FFF] text-white px-6 py-2 rounded-md hover:bg-[#4a5af0] transition"
                        onClick={handleSubmit}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditRepayBorrow;