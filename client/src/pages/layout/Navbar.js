import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import cashflowLogo from '../../assets/images/cashflow2.png';
import { SearchContext } from '../../context/SearchProvider';

const Navbar = ({ isOpen, toggleSidebar }) => {
    const navigate = useNavigate();
    const [showMobileSearch, setShowMobileSearch] = useState(false);
    const { searchQuery, setSearchQuery } = useContext(SearchContext);

    useEffect(() => {
        const logout = localStorage.getItem("username");
        if (!logout) {
            navigate("/login")
        }
    }, [navigate]);

    const handleLogout = () => {
        const confirm = window.confirm("Are You Sure You Want To Logout?");
        if (confirm) {
            try {
                localStorage.removeItem("username");
                navigate("/login");
            } catch (error) {
                console.log(error);
            }
        }
    };

    const handleSearchInputChange = (event) => {
        const query = event.target.value;
        setSearchQuery(query);
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            {/* Main Navbar */}
            <div className="font-outfit flex justify-between items-center px-3 sm:px-6 lg:px-7 py-2 sm:pt-3 border-b bg-white h-auto min-h-[45px] sm:min-h-[57px]">
                {/* Left Section - Logo and Toggle */}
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

                {/* Desktop Search */}
                <div className="hidden md:block flex-grow mx-4 lg:mx-8 max-w-xl">
                    <div className="relative w-full">
                        <div className="flex">
                            <div className="relative flex-grow">
                                <input
                                    type="text"
                                    placeholder="Search category, member, user..."
                                    className="w-full py-2 pl-4 pr-10 text-sm border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#5F6FFF] focus:border-[#5F6FFF]"
                                    value={searchQuery}
                                    onChange={handleSearchInputChange}
                                />
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 pointer-events-none">
                                    <i className="fas fa-search"></i>
                                </div>
                            </div>
                            <button className="bg-[#5F6FFF] text-white px-4 rounded-r-md hover:bg-[#4a58e5] transition-colors">
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Search Icon */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setShowMobileSearch(!showMobileSearch)}
                        className="p-2 text-gray-600 hover:text-[#5F6FFF] mr-2 transition-colors"
                    >
                        <i className="fas fa-search text-lg"></i>
                    </button>
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white px-3 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm rounded-[6px] hover:from-[#4a58e5] hover:to-[#5F6FFF] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                    Logout
                </button>
            </div>

            {/* Mobile Search Panel */}
            <div className={`md:hidden bg-white border-b px-3 py-2 shadow-md transition-all duration-300 ${showMobileSearch ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="relative">
                    <div className="flex">
                        <div className="relative flex-grow">
                            <input
                                type="text"
                                placeholder="Search category, member, user..."
                                className="w-full py-2 pl-4 pr-10 text-sm border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-[#5F6FFF] focus:border-[#5F6FFF]"
                                value={searchQuery}
                                onChange={handleSearchInputChange}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 pointer-events-none">
                                <i className="fas fa-search"></i>
                            </div>
                        </div>
                        <button className="bg-[#5F6FFF] text-white px-4 py-2 rounded-r-md hover:bg-[#4a58e5] transition-colors text-sm font-medium">
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;