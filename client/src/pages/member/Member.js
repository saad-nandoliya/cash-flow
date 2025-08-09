import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { toast } from "react-toastify";
import Pagination from "../layout/Pagination";
import DeleteModal from "../layout/DeleteModal";
import { SearchContext } from '../../context/SearchProvider';

const API = process.env.REACT_APP_URL;

const Member = () => {
    const [member, setMember] = useState([]);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        let timeOut;
        if (errors.delete_error) {
            timeOut = setTimeout(() => {
                setErrors("");
            }, 5000);
        }
        return () => clearTimeout(timeOut);
    }, [errors]);

    useEffect(() => {
        fetchMemberData();
    }, []);

    // all member data
    const fetchMemberData = async () => {
        try {
            const res = await axios.get(`${API}/getMemberData`);
            setMember(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // delete data
    const deleteMemberData = async (id) => {
        try {
            await axios.delete(`${API}/deleteMemberData/${id}`);
            toast.success("Member deleted successfully!");
            fetchMemberData();
        } catch (error) {
            console.log(error);
            setErrors({ delete_error: error.response?.data?.message });
        }
    };

    const { searchQuery, setSearchQuery } = useContext(SearchContext);

    useEffect(() => {
        return () => {
            setSearchQuery("");
        };
    }, [setSearchQuery]);

    // Filter members based on searchQuery
    const filteredMembers = member.filter((item) => {
        const fullName = `${item.fname} ${item.mname} ${item.lname}`.toLowerCase();
        const searchLower = searchQuery.toLowerCase();
        return (
            fullName.includes(searchLower)
        );
    });


    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(100);
    const [totalPages, setTotalPages] = useState(1);

    // Update total pages based on filtered members
    useEffect(() => {
        const newTotalPages = Math.ceil(filteredMembers.length / itemsPerPage);
        setTotalPages(newTotalPages);
        if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(1); // Reset to page 1 if current page exceeds total pages
        }
    }, [filteredMembers, itemsPerPage, currentPage]);

    // Get current members for pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentMembers = filteredMembers.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    // member not found 
    const EmptyState = () => (
        <div className="py-8 text-center">
            <div className="flex justify-center mb-3">
                <i className="fas fa-users text-gray-300 text-4xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-600">No member found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search or add a new user</p>
        </div>
    );

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[60px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Heading & Add Member Button */}
            <div className="flex justify-between items-center mb-3">
                <p className="text-base sm:text-lg font-medium">
                    <i className="fas fa-users mr-2" style={{ color: '#4C5AE7' }}></i>
                    Member List
                </p>
                <NavLink to={"/add-member"}>
                    <button className="w-full sm:w-auto text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-xl">
                        <i className="fas fa-plus"></i> Add Member
                    </button>
                </NavLink>
            </div>

            {/* Table Container */}
            <div className="bg-white border rounded sm:w-auto text-xs sm:text-sm overflow-x-auto">
                <table className="w-full">
                    {/* Table Header */}
                    <thead>
                        <tr className="border-b">
                            <th className="py-3 px-6 text-left min-w-[180px]">Name</th>
                            <th className="py-3 px-6 text-left min-w-[100px]">Address</th>
                            <th className="py-3 px-6 text-left min-w-[100px]">Number</th>
                            <th className="py-3 px-6 text-left min-w-[170px]">Email</th>
                            <th className="py-3 px-6 text-center min-w-[100px]">Action</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    <tbody>
                        {currentMembers.length > 0 ? (
                            currentMembers.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="py-3 px-6">
                                        <NavLink
                                            to={`/memberDashboard/${item.id}`}
                                            className="font-medium"
                                            style={{ color: '#4C5AE7' }}
                                        >
                                            {`${item.fname} ${item.mname} ${item.lname}`}
                                        </NavLink>
                                    </td>
                                    <td className="py-3 px-6">{item.address}</td>
                                    <td className="py-3 px-6">{item.mobile_no}</td>
                                    <td className="py-3 px-6">{item.email}</td>
                                    <td className="py-3 px-6 flex justify-center gap-2">
                                        <NavLink
                                            to={`/edit-member/${item.id}`}
                                            className="text-[#505EEC] hover:text-blue-700"
                                        >
                                            <i className="fas fa-edit"></i>
                                        </NavLink>
                                        <DeleteModal onDelete={() => deleteMemberData(item.id)} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="py-8 text-center">
                                    <EmptyState />
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
                {/* Error Display */}
                {errors.delete_error && (
                    <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 mt-4">
                        <p>{errors.delete_error}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Member;