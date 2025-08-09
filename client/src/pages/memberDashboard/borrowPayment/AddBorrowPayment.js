import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MemberName from "../../../pages/layout/memberDashboard/MemberName";
import { toast } from "react-toastify";

const API = process.env.REACT_APP_URL;

const AddBorrowPayment = () => {
    const given_By_name = localStorage.getItem("username");
    const today = new Date().toISOString().split("T")[0];

    // add state 
    const [addBorrowPayment, setAddBorrowPayment] = useState({
        amount: "",
        date: today,
        note: "",
        m_id: "",
        bail_m_id: "",
        bail_m_id2: "",
        given_by: given_By_name,
        given_user: given_By_name,
    });

    const { id } = useParams();
    const navigate = useNavigate();
    const [allMember, setAllMember] = useState([]);
    const [searchTerm1, setSearchTerm1] = useState("");
    const [searchTerm2, setSearchTerm2] = useState("");
    const [selectedBail1, setSelectedBail1] = useState({ id: "", name: "" });
    const [selectedBail2, setSelectedBail2] = useState({ id: "", name: "" });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchMember();
    }, []);

    // member data
    const fetchMember = async () => {
        try {
            const res = await axios.get(`${API}/getMemberData`);
            setAllMember(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // handle input change 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddBorrowPayment((prevData) => ({
            ...prevData,
            m_id: id,
            [name]: value,
        }));
        setErrors("")
    };

    // validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!addBorrowPayment.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(addBorrowPayment.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(addBorrowPayment.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (!addBorrowPayment.date) formErrors.date = "Date is required!";
        else if (!selectedBail1.id) formErrors.bail_m_id = "Bail Member 1 is required!";
        else if (addBorrowPayment.bail_m_id === addBorrowPayment.m_id) formErrors.bail_m_id = "Member cannot be own bail!";
        else if (addBorrowPayment.bail_m_id2 === addBorrowPayment.m_id) formErrors.bail_m_id2 = "Member cannot be own bail!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // add borrow data
    const handleSubmit = async (e) => {
        e.preventDefault();

        const givenBy = addBorrowPayment.given_by || given_By_name;
        if (!handleValidation()) return;

        try {
            await axios.post(`${API}/addBorrowPaymentData`, { ...addBorrowPayment, given_by: givenBy });
            setAddBorrowPayment({
                amount: "",
                date: today,
                note: "",
                m_id: "",
                bail_m_id: "",
                bail_m_id2: "",
                given_by: given_By_name,
                given_user: given_By_name,
            });
            navigate(`/memberDashboard/borrows/${id}`);
            toast.success("Borrow Payment added successfully!");

        } catch (error) {
            console.error("Error adding payment:", error.response?.data || error.message);
            toast.error("Failed to add Borrow Payment. Please try again.");
        }
    };

    // bail m1 input filter member 
    const filteredMembers1 = allMember.filter(member =>
        `${member.fname} ${member.mname || ''} ${member.lname}`
            .toLowerCase()
            .includes(searchTerm1.toLowerCase()) && member.id !== selectedBail2.id && member.id
    );

    // bail m2 input filter member
    const filteredMembers2 = allMember.filter(member =>
        `${member.fname} ${member.mname || ''} ${member.lname}`
            .toLowerCase()
            .includes(searchTerm2.toLowerCase())
        && member.id !== selectedBail1.id
        // && member.id !== id
    );

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-credit-card text-[#4C5AE7]"></i> Add Borrow Payment
                </h2>
                {/*this is input and this is a member*/}
                <MemberName />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Amount <span className="text-red-500 text-xs">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Amount"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.amount ? 'border-red-500' : ''}`}
                            name="amount"
                            value={addBorrowPayment.amount}
                            onChange={handleChange}
                        />
                        {errors.amount && <p className="text-red-500 text-xs">{errors.amount}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            given By <span className="text-red-500 text-xs">*</span>
                        </label>
                        <input
                            type="text"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.given_by ? 'border-red-500' : ''}`}
                            name="given_by"
                            value={addBorrowPayment.given_by}
                            onChange={handleChange}
                        />
                        {errors.given_by && <p className="text-red-500 text-xs">{errors.given_by}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Date <span className="text-red-500 text-xs">*</span>
                        </label>
                        <input
                            type="date"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.date ? 'border-red-500' : ''}`}
                            name="date"
                            value={addBorrowPayment.date}
                            onChange={handleChange}
                        />
                        {errors.date && <p className="text-red-500 text-xs">{errors.date}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Note</label>
                        <input
                            type="text"
                            placeholder="Note"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF]"
                            name="note"
                            value={addBorrowPayment.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="relative">
                        <label className="block text-sm font-medium mb-1">
                            Select Bail Member - 1 <span className="text-red-500 text-xs">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Search Member"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.bail_m_id ? 'border-red-500' : ''}`}
                            value={selectedBail1.name || searchTerm1}
                            onChange={(e) => {
                                setSearchTerm1(e.target.value);
                                setSelectedBail1({ id: "", name: "" });
                                setAddBorrowPayment(prev => ({ ...prev, bail_m_id: "" }));
                            }}
                        />
                        {errors.bail_m_id && <p className="text-red-500 text-xs">{errors.bail_m_id}</p>}

                        {searchTerm1 && filteredMembers1.length > 0 && (
                            <div className="absolute z-10 bg-white border rounded-md mt-1 w-full max-h-60 overflow-auto">
                                {filteredMembers1.map(member => {
                                    const fullName = `${member.fname} ${member.mname || ''} ${member.lname}`;
                                    return (
                                        <div
                                            key={member.id}
                                            className="p-2 hover:bg-gray-100 cursor-pointer"
                                            onClick={() => {
                                                setSelectedBail1({ id: member.id, name: fullName });
                                                setAddBorrowPayment(prev => ({ ...prev, bail_m_id: member.id }));
                                                setSearchTerm1("");
                                            }}
                                        >
                                            (ID: {member.id}) {fullName}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="relative">
                        <label className="block text-sm font-medium mb-1">
                            Select Bail Member - 2
                        </label>
                        <input
                            type="text"
                            placeholder="Search Member"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.bail_m_id2 ? 'border-red-500' : ''}`}
                            value={selectedBail2.name || searchTerm2}
                            onChange={(e) => {
                                setSearchTerm2(e.target.value);
                                setSelectedBail2({ id: "", name: "" });
                                setAddBorrowPayment(prev => ({ ...prev, bail_m_id2: "" }));

                            }}
                        />
                        {errors.bail_m_id2 && <p className="text-red-500 text-xs">{errors.bail_m_id2}</p>}

                        {searchTerm2 && filteredMembers2.length > 0 && (
                            <div className="absolute z-10 bg-white border rounded-md mt-1 w-full max-h-60 overflow-auto">
                                {filteredMembers2.map(member => {
                                    const fullName = `${member.fname} ${member.mname || ''} ${member.lname}`;
                                    return (
                                        <div
                                            key={member.id}
                                            className="p-2 hover:bg-gray-100 cursor-pointer"
                                            onClick={() => {
                                                setSelectedBail2({ id: member.id, name: fullName });
                                                setAddBorrowPayment(prev => ({ ...prev, bail_m_id2: member.id }));
                                                setSearchTerm2("");
                                            }}
                                        >
                                            (ID: {member.id}) {fullName}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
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

export default AddBorrowPayment;
