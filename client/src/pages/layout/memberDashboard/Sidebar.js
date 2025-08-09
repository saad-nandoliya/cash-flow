import React, { useState } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';

const Sidebar = () => {
    const { id } = useParams();
    const [isOpen, setIsOpen] = useState(false);
    const toggleSidebar = () => setIsOpen(!isOpen);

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
            <div className={`fixed top-[60px] sm:top-[57px] left-0 h-screen bg-white border-r transform transition-transform duration-300 ease-in-out z-40
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                w-64 md:w-auto
            `}>
                <ul className="text-[#515151] mt-5">
                    <NavLink
                        to={`/memberDashboard/${id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-chart-line text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Dashboard</span>
                    </NavLink>
                    <NavLink
                        to={`/memberDashboard/borrows/${id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-credit-card text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Borrow Payment</span>
                    </NavLink>
                    <NavLink
                        to={`/memberDashboard/borrowPayment/${id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-wallet text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Repay Borrow</span>
                    </NavLink>
                    <NavLink
                        to={`/memberDashboard/fund/${id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-money-bill-wave text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Fund</span>
                    </NavLink>

                    <NavLink
                        to={`/memberDashboard/refund/${id}`}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-undo text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Refund</span>
                    </NavLink>



                    <NavLink
                        to={'/member'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 py-2.5 sm:py-3.5 px-6 md:px-9 w-full md:min-w-[200px] lg:min-w-72 mt-10 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-[#5F6FFF]' : ''}`
                        }
                        onClick={() => setIsOpen(false)}
                    >
                        <i className="fas fa-chevron-left text-sm sm:text-base"></i>
                        <span className="text-sm sm:text-base">Back to Members</span>
                    </NavLink>
                </ul>
            </div>
        </>
    );
};

export default Sidebar;