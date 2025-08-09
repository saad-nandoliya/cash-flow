import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import MemberName from "../../../pages/layout/memberDashboard/MemberName";
import { toast } from "react-toastify";

const API = process.env.REACT_APP_URL;

const EditBorrowPayment = () => {
    const given_By_name = localStorage.getItem("username");

    // edit state 
    const [editBorrowPayment, setEditBorrowPayment] = useState({
        amount: "",
        date: "",
        note: "",
        m_id: "",
        bail_m_id: "",
        bail_m_id2: "",
        given_by: "",
        given_user: given_By_name,
    });

    const { id, itemId } = useParams();
    const navigate = useNavigate();
    const [allMember, setAllMember] = useState([]);
    const [searchTerm1, setSearchTerm1] = useState("");
    const [searchTerm2, setSearchTerm2] = useState("");
    const [selectedBail1, setSelectedBail1] = useState({ id: "", name: "" });
    const [selectedBail2, setSelectedBail2] = useState({ id: "", name: "" });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const loadData = async () => {
            const members = await fetchMember();
            await fetchBorrowPaymentById(itemId, members);
        };
        loadData();
    }, [itemId]);

    // member data
    const fetchMember = async () => {
        try {
            const res = await axios.get(`${API}/getMemberData`);
            setAllMember(res.data);
            return res.data;
        } catch (error) {
            console.log(error);
            return [];
        }
    };

    // member by id 
    const fetchBorrowPaymentById = async (itemId, members) => {
        try {
            const res = await axios.get(`${API}/getBorrowPaymentById/${itemId}`);
            const BorrowData = res.data[0];

            const parsedDate = new Date(BorrowData.date);
            const localDateString = parsedDate.toLocaleDateString('en-CA');


            setEditBorrowPayment({
                amount: BorrowData.amount || "",
                m_id: BorrowData.m_id || "",
                given_by: BorrowData.given_by || "",
                given_user: given_By_name,
                date: localDateString,
                note: BorrowData.note || "",
                bail_m_id: BorrowData.bail_m_id || "",
                bail_m_id2: BorrowData.bail_m_id2 || "",
            });

            // Set selected bail members
            if (BorrowData.bail_m_id) {
                const bail1Member = members.find(m => m.id === BorrowData.bail_m_id);
                if (bail1Member) {
                    const fullName = `${bail1Member.fname} ${bail1Member.mname || ''} ${bail1Member.lname}`;
                    setSelectedBail1({ id: bail1Member.id, name: fullName });
                }
            }
            if (BorrowData.bail_m_id2) {
                const bail2Member = members.find(m => m.id === BorrowData.bail_m_id2);
                if (bail2Member) {
                    const fullName = `${bail2Member.fname} ${bail2Member.mname || ''} ${bail2Member.lname}`;
                    setSelectedBail2({ id: bail2Member.id, name: fullName });
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    // handle input change 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditBorrowPayment((prevData) => ({
            ...prevData,
            m_id: id,
            [name]: value,
        }));
    };

    // validation 
    const handleValidation = () => {
        let formErrors = {};
        if (!editBorrowPayment.amount) formErrors.amount = "Amount is required!";
        else if (isNaN(editBorrowPayment.amount)) formErrors.amount = "Amount must be a number!";
        else if (Number(editBorrowPayment.amount) <= 0) formErrors.amount = "Amount must be greater than 0!";
        else if (!editBorrowPayment.date) formErrors.date = "Date is required!";
        else if (!selectedBail1.id) formErrors.bail_m_id = "Bail Member 1 is required!";
        else if (editBorrowPayment.bail_m_id === editBorrowPayment.m_id) formErrors.bail_m_id = "Member cannot be own bail!";
        else if (editBorrowPayment.bail_m_id2 === editBorrowPayment.m_id) formErrors.bail_m_id2 = "Member cannot be own bail!";

        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // edit borrow payment 
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!handleValidation()) {
            toast.error("Please fill in all required fields.");
            return;
        }

        try {
            await axios.put(`${API}/updateBorrowPaymentData/${itemId}`, editBorrowPayment);
            toast.success("Payment updated successfully!");
            navigate(`/memberDashboard/borrows/${id}`);
        } catch (error) {
            console.error("Error updating payment:", error);
            toast.error("Failed to update payment. Please try again.");
        }
    };

    // bail m1 input filter member 
    const filteredMembers1 = allMember.filter(member =>
        `${member.fname} ${member.mname || ''} ${member.lname}`
            .toLowerCase().includes(searchTerm1.toLowerCase()) && member.id !== selectedBail2.id
    );

    // bail m2 input filter member 
    const filteredMembers2 = allMember.filter(member =>
        `${member.fname} ${member.mname || ''} ${member.lname}`
            .toLowerCase().includes(searchTerm2.toLowerCase()) && member.id !== selectedBail1.id
    );

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="bg-white border rounded-md p-6 max-w-5xl mx-auto">
                <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2 ">
                    <i className="fas fa-credit-card text-[#4C5AE7]"></i> Edit Borrow Payment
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
                            value={editBorrowPayment.amount}
                            onChange={handleChange}
                        />
                        {errors.amount && <p className="text-red-500 text-xs">{errors.amount}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Collected By <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.given_by ? 'border-red-500' : ''}`}
                            name="given_by"
                            value={editBorrowPayment.given_by}
                            onChange={handleChange}
                        />
                        {errors.given_by && <p className="text-red-500 text-xs">{errors.given_by}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium mb-1">Date <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="date"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.date ? 'border-red-500' : ''}`}
                            name="date"
                            value={editBorrowPayment.date}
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
                            value={editBorrowPayment.note}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="relative">
                        <label className="block text-sm font-medium mb-1">Select Bail Member - 1 <span className="text-red-500 text-xs">*</span></label>
                        <input
                            type="text"
                            placeholder="Search Member"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.bail_m_id ? 'border-red-500' : ''}`}
                            value={selectedBail1.name || searchTerm1}
                            onChange={(e) => {
                                setSearchTerm1(e.target.value);
                                setSelectedBail1({ id: "", name: "" });
                                setEditBorrowPayment(prev => ({ ...prev, bail_m_id: "" }));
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
                                                setEditBorrowPayment(prev => ({ ...prev, bail_m_id: member.id }));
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
                        <label className="block text-sm font-medium mb-1">Select Bail Member - 2</label>
                        <input
                            type="text"
                            placeholder="Search Member"
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.bail_m_id2 ? 'border-red-500' : ''}`}
                            value={selectedBail2.name || searchTerm2}
                            onChange={(e) => {
                                setSearchTerm2(e.target.value);
                                setSelectedBail2({ id: "", name: "" });
                                setEditBorrowPayment(prev => ({ ...prev, bail_m_id2: "" }));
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
                                                setEditBorrowPayment(prev => ({ ...prev, bail_m_id2: member.id }));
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

                <button
                    type="submit"
                    onClick={handleSubmit}
                    className="bg-[#5F6FFF] text-white px-6 py-2 rounded-md hover:bg-[#4a5af0] transition"
                >
                    Submit
                </button>
            </div>
        </div >
    );
};

export default EditBorrowPayment;
