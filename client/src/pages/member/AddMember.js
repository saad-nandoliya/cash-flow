import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_URL;

const AddMember = () => {
    const navigate = useNavigate()
    // add state
    const [addMember, setAddMember] = useState({
        fname: "",
        mname: "",
        lname: "",
        nickname: "",
        address: "",
        mobile_no: "",
        alt_mobile_no: "",
        email: "",
        aadhar_card: "",
        bank_ac: "",
        ifsc: "",
        add_by: "",
        date: "",
        update_by: "",
        update_date: "",
    });

    const [member, setMember] = useState([]);

    // member exists state
    const [validation, setValidation] = useState({
        memberExist: false,
        mobileExist: false,
    });

    const [errors, setErrors] = useState({})

    useEffect(() => {
        fetchMemberData();
    }, []);

    const fetchMemberData = async () => {
        try {
            const res = await axios.get(`${API}/getMemberData`);
            setMember(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        checkMemberExist();
    }, [addMember.fname, addMember.mname, addMember.lname, addMember.mobile_no, member]);

    // Check if member already exists
    const checkMemberExist = () => {
        const { fname, mname, lname, mobile_no } = addMember;
        let memberExist = false;
        let mobileExist = false;

        if (fname && mname && lname) {
            memberExist = member.some(
                (m) =>
                    m.fname.toLowerCase() === fname.toLowerCase() &&
                    m.mname.toLowerCase() === mname.toLowerCase() &&
                    m.lname.toLowerCase() === lname.toLowerCase()
            );
        }

        if (mobile_no) {
            mobileExist = member.some((m) => m.mobile_no === mobile_no);
        }

        setValidation({ memberExist, mobileExist });
    };

    // validation
    const handleValidation = () => {
        let formErrors = {};
        if (!addMember.fname.trim()) formErrors.fname = "First Name is required!";
        else if (!addMember.mname.trim()) formErrors.mname = "Middle Name is required!";
        else if (!addMember.lname.trim()) formErrors.lname = "Last Name is required!";
        else if (validation.memberExist) formErrors.memberExist = "Member already exists. Please try again with a different name..."
        else if (!addMember.mobile_no.trim()) formErrors.mobile_no = "Number is required!";
        else if (!/^\d{10}$/.test(addMember.mobile_no)) formErrors.mobile_no = "Mobile number must be exactly 10 digits!";
        else if (validation.mobileExist) formErrors.mobileExist = "Mobile Number Already Exist..."

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // Handle input changes
    const handleAddChange = (e) => {
        const { name, value } = e.target;
        setAddMember((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors("")
    };

    // handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return

        try {
            await axios.post(`${API}/addMemberData`, addMember);
            toast.success("Member added successfully!");

            setAddMember({
                fname: "",
                mname: "",
                lname: "",
                nickname: "",
                address: "",
                mobile_no: "",
                alt_mobile_no: "",
                email: "",
                aadhar_card: "",
                bank_ac: "",
                ifsc: "",
                add_by: "",
                date: "",
                update_by: "",
                update_date: "",
            });
            setValidation({ memberExist: false, mobileExist: false });
            fetchMemberData();
            navigate("/member")
        } catch (error) {
            console.error('Error adding member:', error);
            toast.error("Failed to AddMember!");
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[45px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Form Container */}
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2">
                    <i className="fas fa-user-gear text-[#4C5AE7]"></i> Add Member
                </h2>

                {/* Full Name Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">First Name <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            name="fname"
                            placeholder="First Name"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.fname ? 'border-red-500' : ''}`}
                            value={addMember.fname}
                            onChange={handleAddChange}
                        />
                        {errors.fname && (
                            <p className="text-red-500 text-xs">{errors.fname}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Middle Name <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            name="mname"
                            placeholder="Middle Name"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.mname ? 'border-red-500' : ''}`}
                            value={addMember.mname}
                            onChange={handleAddChange}
                        />
                        {errors.mname && (
                            <p className="text-red-500 text-xs">{errors.mname}</p>
                        )}

                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Last Name <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            name="lname"
                            placeholder="Last Name"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.lname ? 'border-red-500' : ''}`}
                            value={addMember.lname}
                            onChange={handleAddChange}
                        />
                        {errors.lname && (
                            <p className="text-red-500 text-xs">{errors.lname}</p>
                        )}
                    </div>
                </div>

                {/* Display validation message for member name */}
                {addMember.fname && addMember.mname && addMember.lname && (
                    <div className="mt-[-10px] mb-4">
                        <p className={`px-3 py-2 text-sm rounded-md text-white ${validation.memberExist ? "bg-red-500" : "bg-green-500"}`}>
                            <i className={`fas ${validation.memberExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                            <strong>{addMember.fname} {addMember.mname} {addMember.lname}</strong> {validation.memberExist ? "is already exists" : "not exists"}
                        </p>
                    </div>
                )}

                {/* Full Width Fields */}
                <div className="mb-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Nickname</label>
                        <input
                            type="text"
                            name="nickname"
                            placeholder="Nickname"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            value={addMember.nickname}
                            onChange={handleAddChange}
                        />
                    </div>

                    {/* Contact Information Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium mb-1">Mobile Number <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="text"
                                name="mobile_no"
                                placeholder="Mobile Number"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.mobile_no ? 'border-red-500' : ''}`}
                                value={addMember.mobile_no}
                                onChange={handleAddChange}
                            />

                            {errors.mobile_no && (
                                <p className="text-red-500 text-xs">{errors.mobile_no}</p>
                            )}

                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Alternate Mobile Number</label>
                            <input
                                type="text"
                                name="alt_mobile_no"
                                placeholder="Alternate Mobile Number"
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                                value={addMember.alt_mobile_no}
                                onChange={handleAddChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                                value={addMember.email}
                                onChange={handleAddChange}
                            />
                        </div>
                    </div>

                    {/* Validation Messages */}
                    {addMember.mobile_no && (
                        <div className="mt-[-10px] mb-4">
                            <p className={`px-3 py-2 text-sm rounded-md text-white ${validation.mobileExist ? "bg-red-500" : "bg-green-500"}`}>
                                <i className={`fas ${validation.mobileExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                                <strong>{addMember.mobile_no}</strong> {validation.mobileExist ? "is already exists" : "not exists"}
                            </p>
                        </div>
                    )}
                    
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            value={addMember.address}
                            onChange={handleAddChange}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Aadhar Card Number</label>
                        <input
                            type="text"
                            name="aadhar_card"
                            placeholder="Aadhar Card Number"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            value={addMember.aadhar_card}
                            onChange={handleAddChange}
                        />
                    </div>
                </div>

                {/* Bank Details Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Bank Account Number</label>
                        <input
                            type="text"
                            name="bank_ac"
                            placeholder="Bank Account Number"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            value={addMember.bank_ac}
                            onChange={handleAddChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">IFSC Code</label>
                        <input
                            type="text"
                            name="ifsc"
                            placeholder="IFSC Code"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            value={addMember.ifsc}
                            onChange={handleAddChange}
                        />
                    </div>
                </div>

                {/*member error */}
                {errors.memberExist && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{errors.memberExist}</span>
                    </div>
                )}

                {/*mobile  error */}
                {errors.mobileExist && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{errors.mobileExist}</span>
                    </div>
                )}

                {/* Submit Button */}
                <div className="flex justify-start">
                    <button
                        type="submit"
                        className="bg-[#5F6FFF] text-white px-6 py-2 rounded-md focus:outline-none hover:bg-[#4a5af0] transition"
                        onClick={handleSubmit}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddMember;