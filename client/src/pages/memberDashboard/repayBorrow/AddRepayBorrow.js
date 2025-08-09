import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import MemberName from '../../layout/memberDashboard/MemberName';
import { useBorrow } from '../../../context/BorrowProvider';
import { toast } from "react-toastify";


const API = process.env.REACT_APP_URL;

const AddRepayBorrow = () => {
    const Collected_By_name = localStorage.getItem("username");
    const today = new Date().toISOString().split("T")[0];
    const { borrowAmount, depositedAmount } = useBorrow();

    // add state 
    const [addRepayBorrow, setAddRepayBorrow] = useState({
        amount: "",
        deposite_by: "",
        mobile_no: "",
        m_id: "",
        collected_by: Collected_By_name,
        collected_user: Collected_By_name,
        date: today,
        note: "",
    });
    const [errors, setErrors] = useState({});

    const { id } = useParams();
    const navigate = useNavigate();

    // handle add repay borrow  
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddRepayBorrow((prevData) => ({
            ...prevData,
            [name]: value,
            m_id: id,
        }));

        setErrors("");
    };

    const depositAmount = parseFloat(addRepayBorrow.amount);
    const totalBorrowAmount = parseFloat(borrowAmount || 0);
    const totalDepositedAmount = parseFloat(depositedAmount || 0);
    const remainingAmount = totalBorrowAmount - totalDepositedAmount;

    // handle validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!addRepayBorrow.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(addRepayBorrow.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(addRepayBorrow.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (depositAmount > remainingAmount) formErrors.amount = `You can only deposit up to ${remainingAmount} INR`;
        else if (!addRepayBorrow.collected_by) formErrors.collected_by = "Collected By is required!";
        else if (!addRepayBorrow.deposite_by) formErrors.deposite_by = "Deposit By is required!";
        else if (!addRepayBorrow.date) formErrors.date = "Date By is required!";
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle add repay borrow 
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return

        const collectedBy = addRepayBorrow.collected_by || Collected_By_name;

        try {
            await axios.post(`${API}/addRepayBorrowPayment`, {
                ...addRepayBorrow, collected_by: collectedBy,
            });
            toast.success("Repay Borrow Payment added successfully")
            setAddRepayBorrow({
                amount: "",
                deposite_by: "",
                mobile_no: "",
                m_id: "",
                collected_by: Collected_By_name,
                collected_user: Collected_By_name,
                date: today,
                note: "",
            });

            navigate(`/memberDashboard/borrowPayment/${id}`);
        } catch (error) {
            console.error('Error adding deposit:', error);
            toast.error("Failed to add RepayBorrow Payment. Please try again.")
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-wallet text-[#4C5AE7]"></i> Add Borrow Deposit
                </h2>

                {/*this is input and this is a member*/}
                <MemberName />

                {/* Amount and Collected By */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Amount <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Amount"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.amount ? 'border-red-500' : ''}`}
                            name="amount"
                            value={addRepayBorrow.amount}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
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
                            value={addRepayBorrow.collected_by}
                            onChange={handleChange}
                        />
                        {errors.collected_by && (
                            <p className="text-red-500 text-xs">{errors.collected_by}</p>
                        )}
                    </div>
                </div>

                {/* Deposit By and Mobile No */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Deposit By <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Deposit By"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.deposite_by ? 'border-red-500' : ''}`}
                            name="deposite_by"
                            value={addRepayBorrow.deposite_by}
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
                            value={addRepayBorrow.mobile_no}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Date and Note */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="date"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.date ? 'border-red-500' : ''}`}
                            name="date"
                            value={addRepayBorrow.date}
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
                            value={addRepayBorrow.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Submit Button */}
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

export default AddRepayBorrow;