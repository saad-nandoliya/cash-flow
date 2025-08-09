import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import cashflowLogo from '../../../assets/images/cashflow2.png';


const API = process.env.REACT_APP_URL;

const Navbar = ({ toggleSidebar, isOpen }) => {
    const { id } = useParams()
    const [member, setMember] = useState([]);

    useEffect(() => {
        if (id) {
            fetchMemberById(id);
        }
    }, [id]);

    const fetchMemberById = async (id) => {
        try {
            const res = await axios.get(`${API}/getMemberById/${id}`);
            setMember(res.data[0]);
        } catch (error) {
            console.log('Error fetching member:', error);
        }
    };

    const handleLogout = () => {
        try {
            window.location.href = '/';
        } catch (error) {
            console.log('Error during logout:', error);
        }
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            <div className="font-outfit flex flex-wrap gap-y-2 items-center px-3 sm:px-6 lg:px-8 py-2 sm:pt-3 border-b bg-white">
                {/* Logo Section */}
                <div className="flex items-center">
                    <button
                        onClick={toggleSidebar}
                        className="min-w-[40px] md:hidden text-gray-600 hover:text-[#5F6FFF] transition-colors"
                    >
                        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-lg`}></i>
                    </button>
                    <div className="flex items-center text-xs">
                        <i className="bx bxs-chart text-[#5869F8] text-2xl sm:text-3xl lg:text-4xl"></i>
                        <img
                            className="w-28 sm:w-36 lg:w-40 cursor-pointer"
                            src={cashflowLogo}
                            alt="Admin Logo"
                        />
                    </div>
                </div>

                {/* Name Section - Full width on mobile, auto on larger screens */}
                {member.fname && (
                    <div className="w-full md:flex-1 order-last md:order-none text-center px-4">
                        <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 truncate">
                            {`${member.fname || ''} ${member.mname || ''} ${member.lname || ''}`}
                        </h1>
                    </div>
                )}

                {/* Logout Button */}
                <div className="ml-auto md:ml-0">
                    <button
                        onClick={handleLogout}
                        className="bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white px-3 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm rounded-md hover:from-[#4a58e5] hover:to-[#5F6FFF] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;