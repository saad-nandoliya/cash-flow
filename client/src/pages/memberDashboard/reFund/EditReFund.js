import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import MemberName from '../../layout/memberDashboard/MemberName';
import { useFund } from '../../../context/FundProvider';
import { toast } from "react-toastify";

const API = process.env.REACT_APP_URL;

const EditReFund = () => {
    const Collected_By_name = localStorage.getItem("username");
    const { fundAmount, reFundAmount } = useFund()

    // edit state
    const [editReFund, setEditReFund] = useState({
        amount: "",
        c_id: "",
        m_id: "",
        return_by: "",
        returned_user: Collected_By_name,
        date: "",
        withdrawer_name: "",
        mobile_no: "",
        note: "",
    });

    const { id, itemId } = useParams();
    const navigate = useNavigate()
    const [originalAmount, setOriginalAmount] = useState(0);
    const [errors, setErrors] = useState({});

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchReFundById(itemId)
        fetchCategoryData();
    }, [itemId]);

    // category data
    const fetchCategoryData = async () => {
        try {
            const res = await axios.get(`${API}/getCategoryData`);
            setCategories(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // fetch refund by id 
    const fetchReFundById = async (itemId) => {
        try {
            const res = await axios.get(`${API}/getReFundPaymentById/${itemId}`);
            const ReFundData = res.data[0];
            const parsedDate = new Date(ReFundData.date);
            const localDateString = parsedDate.toLocaleDateString('en-CA');

            setOriginalAmount(ReFundData.amount || 0)

            setEditReFund({
                amount: ReFundData.amount || "",
                c_id: ReFundData.c_id || "",
                m_id: ReFundData.m_id || "",
                return_by: ReFundData.return_by || "",
                returned_user: Collected_By_name,
                date: localDateString,
                withdrawer_name: ReFundData.withdrawer_name || "",
                mobile_no: ReFundData.mobile_no || "",
                note: ReFundData.note || "",
            });
        } catch (error) {
            console.log(error);
        }
    };

    // handle edit change 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditReFund((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const reFundedAmount = parseFloat(editReFund.amount)
    const totalFundAmount = parseFloat(fundAmount || 0)
    const totalRefundAmount = parseFloat(reFundAmount || 0)
    const remainingAmount = totalFundAmount - (totalRefundAmount - originalAmount)

    // validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!editReFund.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(editReFund.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(editReFund.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (reFundedAmount > remainingAmount) formErrors.amount = `You can only deposit up to ${remainingAmount} INR`;
        else if (!editReFund.return_by) formErrors.return_by = "Collected By is required!";
        else if (!editReFund.withdrawer_name) formErrors.withdrawer_name = "Deposit By is required!";
        else if (!editReFund.date) formErrors.date = "Date By is required!";
        else if (!editReFund.c_id) formErrors.c_id = "Category is required!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle edit refund 
    const handleSubmit = async (e,) => {
        e.preventDefault();
        if (!handleValidation()) return

        try {
            await axios.put(`${API}/updateReFundPayment/${itemId}`, editReFund);
            toast.success("ReFund Payment updated successfully")

            setEditReFund({
                amount: "",
                c_id: "",
                m_id: "",
                return_by: "",
                returned_user: Collected_By_name,
                date: "",
                withdrawer_name: "",
                mobile_no: "",
                note: "",
            });

            navigate(`/memberDashboard/Refund/${id}`)
        } catch (error) {
            console.error('Error adding member:', error);
            toast.error("Failed to ReFund Payment. Please try again.")
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Form Container */}
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6">Edit Return Payment</h2>

                {/*this is input and this is a member*/}
                <MemberName />

                {/* Bank Details Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Amount <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Amount"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.amount ? 'border-red-500' : ''}`}
                            name="amount"
                            value={editReFund.amount}
                            onChange={handleChange}
                        />
                        {errors.amount && (
                            <p className="text-red-500 text-xs">{errors.amount}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Return By <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Return By"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.return_by ? 'border-red-500' : ''}`}
                            name="return_by"
                            value={editReFund.return_by}
                            onChange={handleChange}
                        />
                        {errors.return_by && (
                            <p className="text-red-500 text-xs">{errors.return_by}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Withdrawer Name <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Withdrawer Name"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.withdrawer_name ? 'border-red-500' : ''}`}
                            name="withdrawer_name"
                            value={editReFund.withdrawer_name}
                            onChange={handleChange}
                        />
                        {errors.withdrawer_name && (
                            <p className="text-red-500 text-xs">{errors.withdrawer_name}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Mobile No</label>
                        <input
                            type="text"
                            placeholder="Mobile No"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            name="mobile_no"
                            value={editReFund.mobile_no}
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
                            value={editReFund.date}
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
                            value={editReFund.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <label className="text-gray-700 font-medium">Select Category <span className="text-red-500 text-xs">*</span></label>
                    <select
                        name="c_id"
                        value={editReFund.c_id}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.c_id ? 'border-red-500' : ''}`}
                    >
                        <option value={0}>Null</option>
                        {categories.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.category_name}
                            </option>
                        ))}
                    </select>
                    {errors.c_id && (
                        <p className="text-red-500 text-xs">{errors.c_id}</p>
                    )}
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

export default EditReFund;