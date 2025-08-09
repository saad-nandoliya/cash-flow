import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Navbar from './Navbar';

const API = process.env.REACT_APP_URL;

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const handleBackup = () => {
        window.location.href = (`${API}/backup`)
    };

    return (
        <>
            {/* Navbar with Menu Toggle */}
            <Navbar isOpen={isOpen} toggleSidebar={toggleSidebar} />

            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <div className={`fixed top-[45px] sm:top-[57px] left-0 h-screen bg-white border-r transform transition-transform duration-300 ease-in-out z-40
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                w-64 md:w-auto flex flex-col
            `}>
                <ul className="text-[#515151] mt-5 flex-grow">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-chart-line text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Dashboard</span>
                    </NavLink>
                    <NavLink
                        to="/category"
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-layer-group text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Category</span>
                    </NavLink>
                    <NavLink
                        to="/Member"
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-users text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Member</span>
                    </NavLink>
                    <NavLink
                        to="/User"
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-user text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">User</span>
                    </NavLink>

                    {/* Backup Button */}
                    <div className="mt-[50px] border-t border-gray-200 p-4">
                        <button
                            onClick={handleBackup}
                            className="bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white w-full py-2.5 text-sm rounded-[6px] hover:from-[#4a58e5] hover:to-[#5F6FFF] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                        >
                            <i className="fas fa-database text-sm sm:text-base"></i>
                            <span onClick={handleBackup}>Backup</span>
                        </button>
                    </div>
                </ul>


            </div>
        </>
    );
};

export default Sidebar;