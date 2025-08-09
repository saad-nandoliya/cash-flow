import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import MemberName from '../../layout/memberDashboard/MemberName';
import { toast } from "react-toastify";

const API = process.env.REACT_APP_URL;

const EditFund = () => {
    const Collected_By_name = localStorage.getItem("username");

    // edit state 
    const [editFund, setEditFund] = useState({
        amount: "",
        c_id: "",
        m_id: "",
        collected_by: "",
        collected_user: Collected_By_name,
        date: "",
        note: "",
    });

    const [errors, setErrors] = useState({});

    const { id, itemId } = useParams();
    const navigate = useNavigate()

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchFundById(itemId)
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

    // fetch fun by id 
    const fetchFundById = async (itemId) => {
        try {
            const res = await axios.get(`${API}/getFundPaymentById/${itemId}`);
            const FundData = res.data[0];

            // Use FundData.date instead of res.date
            const parsedDate = new Date(FundData.date);
            const localDateString = parsedDate.toLocaleDateString('en-CA');

            setEditFund({
                amount: FundData.amount || "",
                c_id: FundData.c_id || "",
                m_id: FundData.m_id || "",
                collected_by: FundData.collected_by || "",
                collected_user: Collected_By_name,
                date: localDateString,
                note: FundData.note || "",
            });
        } catch (error) {
            console.log(error);
        }
    };

    // handle edit input 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditFund((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        setErrors("")
    };

    // validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!editFund.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(editFund.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(editFund.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (!editFund.collected_by) formErrors.collected_by = "Collected By is required!";
        else if (!editFund.date) formErrors.date = "Date By is required!";
        else if (!editFund.c_id) formErrors.c_id = "Category is required!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle edit
    const handleSubmit = async (e,) => {
        e.preventDefault();
        if (!handleValidation()) return;

        try {
            await axios.put(`${API}/updateFundPayment/${itemId}`, editFund);
            toast.success("Fund Payment updated successfully")

            setEditFund({
                amount: "",
                c_id: "",
                m_id: "",
                collected_by: "", // Reset to localStorage value
                collected_user: Collected_By_name,
                date: "",
                note: "",
            });

            navigate(`/memberDashboard/fund/${id}`)
        } catch (error) {
            console.error('Error adding member:', error);
            toast.error("Failed to Fund Payment. Please try again.")
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Form Container */}
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-money-bill-wave text-[#4C5AE7]"></i> Edit Payment
                </h2>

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
                            value={editFund.amount}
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
                            value={editFund.collected_by}
                            onChange={handleChange}
                        />
                        {errors.collected_by && (
                            <p className="text-red-500 text-xs">{errors.collected_by}</p>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="date"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.date ? 'border-red-500' : ''}`}
                            name="date"
                            value={editFund.date}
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
                            value={editFund.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <label className="text-gray-700 font-medium">Select Category <span className="text-red-500 text-xs">*</span></label>
                    <select
                        name="c_id"
                        value={editFund.c_id}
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

export default EditFund;