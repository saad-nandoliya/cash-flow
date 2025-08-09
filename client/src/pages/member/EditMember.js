import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_URL;

const EditMember = () => {
    const { id } = useParams();
    const navigate = useNavigate()

    // edit state
    const [editMember, setEditMember] = useState({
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
        mobileExist: false
    });
    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditMember((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        setErrors("")
    };

    useEffect(() => {
        fetchMemberData();
        if (id) {
            fetchMemberById(id);
        }
    }, [id]);

    // member data
    const fetchMemberData = async () => {
        try {
            const res = await axios.get(`${API}/getMemberData`);
            setMember(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // memberById
    const fetchMemberById = async (id) => {
        try {
            const res = await axios.get(`${API}/getMemberById/${id}`);
            setEditMember(res.data[0]);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        checkMemberExist();
    }, [editMember.fname, editMember.mname, editMember.lname, editMember.mobile_no, member]);

    // Check if member already exists
    const checkMemberExist = () => {
        const { fname, mname, lname, mobile_no } = editMember;
        let memberExist = false;
        let mobileExist = false;

        if (fname && mname && lname) {
            memberExist = member.some(
                (m) =>
                    m.fname.toLowerCase() === fname.toLowerCase() &&
                    m.mname.toLowerCase() === mname.toLowerCase() &&
                    m.lname.toLowerCase() === lname.toLowerCase() &&
                    m.id !== parseInt(id)
            );
        }

        if (mobile_no) {
            mobileExist = member.some((m) => m.mobile_no === mobile_no && m.id !== parseInt(id));
        }

        setValidation({ memberExist, mobileExist });
    };

    // validation
    const handleValidation = () => {
        let formErrors = {};
        if (!editMember.fname.trim()) formErrors.fname = "First Name is required!";
        else if (!editMember.mname.trim()) formErrors.mname = "Middle Name is required!";
        else if (!editMember.lname.trim()) formErrors.lname = "Last Name is required!";
        else if (validation.memberExist) formErrors.memberExist = "Member already exists. Please try again with a different name..."
        else if (!editMember.mobile_no.trim()) formErrors.mobile_no = "Number is required!";
        else if (!/^\d{10}$/.test(editMember.mobile_no)) formErrors.mobile_no = "Mobile number must be exactly 10 digits!";
        else if (validation.mobileExist) formErrors.mobileExist = "Mobile Number Already Exist..."

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return

        try {
            await axios.put(`${API}/updateMemberData/${id}`, editMember);
            toast.success("Member updated successfully!");
            setEditMember({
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
            console.error('Error updating member:', error);
            toast.error("Failed to EditMember!");
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[45px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Form Container */}
            <div className="bg-white border rounded-md  p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-user-edit text-[#4C5AE7]"></i> Edit Member
                </h2>

                {/* Full Name Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">First Name <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            name="fname"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.fname ? 'border-red-500' : ''}`}
                            placeholder="First Name"
                            value={editMember.fname}
                            onChange={handleChange}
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
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.mname ? 'border-red-500' : ''}`}
                            placeholder="Middle Name"
                            value={editMember.mname}
                            onChange={handleChange}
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
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.lname ? 'border-red-500' : ''}`}
                            placeholder="Last Name"
                            value={editMember.lname}
                            onChange={handleChange}
                        />
                        {errors.lname && (
                            <p className="text-red-500 text-xs">{errors.lname}</p>
                        )}
                    </div>
                </div>

                {/* Validation Messages */}
                {editMember.fname && editMember.mname && editMember.lname && (
                    <div className="mt-[-10px] mb-4">
                        <p className={`px-3 py-2 text-sm rounded-md text-white ${validation.memberExist ? "bg-red-500" : "bg-green-500"}`}>
                            <i className={`fas ${validation.memberExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                            <strong>{editMember.fname} {editMember.mname} {editMember.lname}</strong> {validation.memberExist ? "is already exists" : "not exists"}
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
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            placeholder="Nickname"
                            value={editMember.nickname}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Contact Information Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium mb-1">Mobile Number <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="text"
                                name="mobile_no"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.mobile_no ? 'border-red-500' : ''}`}
                                placeholder="Mobile Number"
                                value={editMember.mobile_no}
                                onChange={handleChange}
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
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                                placeholder="Alternate Mobile Number"
                                value={editMember.alt_mobile_no}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                                placeholder="Email"
                                value={editMember.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Validation Messages */}
                    {editMember.mobile_no && (
                        <div className="mt-[-10px] mb-4">
                            <p className={`px-3 py-2 text-sm rounded-md text-white ${validation.mobileExist ? "bg-red-500" : "bg-green-500"}`}>
                                <i className={`fas ${validation.mobileExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                                <strong>{editMember.mobile_no}</strong> {validation.mobileExist ? "is already exists" : "not exists"}
                            </p>
                        </div>
                    )}

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <input
                            type="text"
                            name="address"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            placeholder="Address"
                            value={editMember.address}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Aadhar Card Number</label>
                        <input
                            type="text"
                            name="aadhar_card"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            placeholder="Aadhar Card Number"
                            value={editMember.aadhar_card}
                            onChange={handleChange}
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
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            placeholder="Bank Account Number"
                            value={editMember.bank_ac}
                            onChange={handleChange}
                        />
                    </div>



                    <div>
                        <label className="block text-sm font-medium mb-1">IFSC Code</label>
                        <input
                            type="text"
                            name="ifsc"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            placeholder="IFSC Code"
                            value={editMember.ifsc}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {errors.memberExist && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{errors.memberExist}</span>
                    </div>
                )}

                {errors.mobileExist && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded relative mb-4" role="alert">
                        <span className="block sm:inline">{errors.mobileExist}</span>
                    </div>
                )}

                {/* Submit Button */}
                <div className="flex justify-start">
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className="bg-[#5F6FFF] text-white px-6 py-2 rounded-md hover:bg-[#4a5af0] transition"
                    >
                        Submit
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditMember;