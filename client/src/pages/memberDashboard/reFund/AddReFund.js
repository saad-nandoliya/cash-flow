import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import MemberName from '../../layout/memberDashboard/MemberName';
import { useFund } from '../../../context/FundProvider';
import { toast } from "react-toastify";

const API = process.env.REACT_APP_URL;

const AddReFund = () => {
    const Collected_By_name = localStorage.getItem("username");
    const Withdrawer_by_name = "Self"
    const today = new Date().toISOString().split("T")[0];
    const { fundAmount, reFundAmount } = useFund()

    // add state 
    const [addReFund, setAddReFund] = useState({
        amount: "",
        c_id: "",
        m_id: "",
        return_by: "",
        returned_user: Collected_By_name,
        date: today,
        withdrawer_name: Withdrawer_by_name,
        mobile_no: "",
        note: "",
    });

    const { id } = useParams();
    const navigate = useNavigate()
    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchCategoryData();
    }, []);

    // fetch category data
    const fetchCategoryData = async () => {
        try {
            const res = await axios.get(`${API}/getCategoryData`);
            setCategories(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // handle add input change 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddReFund((prevData) => ({
            ...prevData,
            [name]: value,
            m_id: id,
        }));

        setErrors("")
    };

    const reFundedAmount = parseFloat(addReFund.amount)
    const totalFundAmount = parseFloat(fundAmount || 0)
    const totalRefundAmount = parseFloat(reFundAmount || 0)
    const remainingAmount = totalFundAmount - totalRefundAmount

    // validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!addReFund.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(addReFund.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(addReFund.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (reFundedAmount > remainingAmount) formErrors.amount = `You can only deposit up to ${remainingAmount} INR`;
        else if (!addReFund.return_by) formErrors.return_by = "Collected By is required!";
        else if (!addReFund.withdrawer_name) formErrors.withdrawer_name = "Deposit By is required!";
        else if (!addReFund.date) formErrors.date = "Date By is required!";
        else if (!addReFund.c_id) formErrors.c_id = "Category is required!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle add refund 
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!handleValidation()) return
        const withdrawerBy = addReFund.withdrawer_name || Withdrawer_by_name;

        try {
            await axios.post(`${API}/addReFundPayment`, {
                ...addReFund,
                withdrawer_name: withdrawerBy,
            });
            toast.success("ReFund Payment added successfully")

            setAddReFund({
                amount: "",
                c_id: "",
                m_id: "",
                return_by: "",
                returned_user: Collected_By_name,
                date: today,
                withdrawer_name: Withdrawer_by_name,
                mobile_no: "",
                note: "",
            });

            navigate(`/memberDashboard/refund/${id}`)
        } catch (error) {
            console.error('Error adding member:', error);
            toast.error("Failed to ReFund Payment. Please try again.")
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Form Container */}
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-undo-alt text-[#4C5AE7]"></i> Add Return Payment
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
                            value={addReFund.amount}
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
                            value={addReFund.return_by}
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
                            value={addReFund.withdrawer_name}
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
                            value={addReFund.mobile_no}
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
                            value={addReFund.date}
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
                            value={addReFund.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="mb-4">
                    <label className="text-gray-700 font-medium">Select Category <span className="text-red-500 text-xs">*</span></label>
                    <select
                        name="c_id"
                        value={addReFund.c_id}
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

export default AddReFund;