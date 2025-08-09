import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import cashflowLogo from '../../assets/images/cashflow2.png';
import axios from "axios";

const API = process.env.REACT_APP_URL;

const Login = () => {
    const navigate = useNavigate();
    const [login, setLogin] = useState({
        username: "",
        password: ""
    });
    const [showPassword, setShowPassword] = useState(false);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLogin((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle login submission
    const handleSubmit = async () => {
        if (!login.username) {
            toast.error("Please Enter A Username");
            return;
        }

        if (!login.password) {
            toast.error("Please Enter A Password");
            return;
        }
        try {
            const res = await axios.get(`${API}/getUserData`);
            const loginData = res.data;

            // Validate user credentials
            const userData = loginData.find((user) => user.username === login.username && user.password === login.password);

            if (userData) {
                localStorage.setItem("username", userData.username);
                navigate("/");
                toast.success(`${userData.username} login successfully`);
            }
            else {
                toast.error("Please Check A UserName and Password");
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="bg-[#F8F9FD] min-h-screen font-outfit flex items-center justify-center p-4">
            <div className="bg-white p-6 md:p-8 rounded-md w-full max-w-sm border">
                {/* Logo */}
                <div className="flex justify-start items-center mb-3">
                    <div className="flex items-center">
                        <i className="bx bxs-chart text-[#5869F8] text-2xl mr-2"></i>
                        <img className="h-8" src={cashflowLogo} alt="CashFlow Logo" />
                    </div>
                </div>

                <h2 className="text-2xl font-medium text-start mb-1">Login</h2>
                <p className="text-sm text-start text-gray-600 mb-6">Please login to continue</p>

                {/* Username input */}
                <div className="mb-5">
                    <label className="block text-sm font-medium mb-1.5 text-gray-700">Username</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <i className="fas fa-user text-gray-400"></i>
                        </div>
                        <input
                            type="text"
                            placeholder="Enter Username"
                            name="username"
                            value={login.username}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-3 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] focus:border-[#5F6FFF] text-sm text-gray-700"
                        />
                    </div>
                </div>

                {/* Password input */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-1.5 text-gray-700">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <i className="fas fa-lock text-gray-400"></i>
                        </div>
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter Password"
                            name="password"
                            value={login.password}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-10 py-2.5 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] focus:border-[#5F6FFF] text-sm text-gray-700"
                        />
                        {/* Toggle password visibility */}
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-gray-400 hover:text-[#5F6FFF]`}></i>
                        </div>
                    </div>
                </div>

                {/* Login button */}
                <button
                    onClick={handleSubmit}
                    className="w-full py-2.5 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-lg transition duration-300"
                >
                    Login
                </button>

                <p className="text-sm text-center mt-5 text-gray-600">
                    Don't have an account?{" "}
                    <NavLink to="/register" className="text-[#505EEC] font-medium hover:underline">
                        Register
                    </NavLink>
                </p>
            </div>
        </div>
    );
};

export default Login;
