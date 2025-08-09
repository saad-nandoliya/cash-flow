import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Pagination from "../layout/Pagination";
import DeleteModal from "../layout/DeleteModal";
import { SearchContext } from '../../context/SearchProvider';

const API = process.env.REACT_APP_URL;

const User = () => {
    const [users, setUsers] = useState([]);
    // add or edit state
    const [userForm, setUserForm] = useState({
        id: null,
        name: "",
        number: "",
        email: "",
        username: "",
        password: "",
        is_admin: "0",
    });

    const [userNameExist, setUserNameExist] = useState(false);
    const [errors, setErrors] = useState({});

    // Access search query from context
    const { searchQuery, setSearchQuery } = useContext(SearchContext);

    useEffect(() => {
        return () => {
            setSearchQuery(""); // Component unmount hone pe search query reset
        };
    }, [setSearchQuery]);

    // Filter users based on search query
    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        fetchUserData();
    }, []);

    // fetch user data
    const fetchUserData = async () => {
        try {
            const res = await axios.get(`${API}/getUserData`);
            setUsers(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    // Check if username exists, excluding the current user during edit
    const checkUserExist = (username) => {
        return users.some(
            (u) => u.username.toLowerCase() === username.toLowerCase() &&
                u.id !== userForm.id
        );
    };

    // add or edit handleChange
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserForm((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (name === "username") {
            setUserNameExist(checkUserExist(value));
        }

        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
        }));
    };

    // validation
    const handleValidation = () => {
        let formErrors = {};
        if (!userForm.name.trim()) formErrors.name = "Name is required!";
        else if (!userForm.username.trim()) formErrors.username = "Username is required!";
        else if (userNameExist) formErrors.username = "Username already exists";
        else if (!userForm.password.trim()) formErrors.password = "Password is required!";
        else if (!userForm.is_admin.trim()) formErrors.is_admin = "Role is required!";
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // add or edit data
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return;

        try {
            if (userForm.id) {
                await axios.put(`${API}/updateUserData/${userForm.id}`, userForm);
                toast.success("User updated successfully!");
            } else {
                await axios.post(`${API}/addUserData`, userForm);
                toast.success("User added successfully!");
            }

            setUserForm({
                id: null,
                name: "",
                number: "",
                email: "",
                username: "",
                password: "",
                is_admin: "0",
            });

            fetchUserData();
        } catch (error) {
            console.error(error);
            toast.error("Failed to add/update user!");
        }
    };

    // delete data
    const deleteUserData = async (id) => {
        try {
            await axios.delete(`${API}/deleteUserData/${id}`);
            toast.success("User deleted successfully!");
            fetchUserData();
        } catch (err) {
            toast.error("Failed to delete user!");
        }
    };

    const handleEdit = (user) => {
        setUserForm({
            id: user.id,
            name: user.name,
            number: user.number,
            email: user.email,
            username: user.username,
            password: user.password,
            is_admin: String(user.is_admin)
        });
    };

    const handleCancelEdit = () => {
        setUserForm({
            id: null,
            name: "",
            number: "",
            email: "",
            username: "",
            password: "",
            is_admin: "0",
        });
    };

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(4);
    const [totalPages, setTotalPages] = useState(1);

    // Update total pages
    useEffect(() => {
        const newTotalPages = Math.ceil(filteredUsers.length / itemsPerPage);
        setTotalPages(newTotalPages);
        if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(1);
        }
    }, [users, searchQuery, itemsPerPage, currentPage]);

    // Get current users for display
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

    // Change page
    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    // Empty state for when no users match the search
    const EmptyState = () => (
        <div className="py-8 text-center">
            <div className="flex justify-center mb-3">
                <i className="fas fa-users text-gray-300 text-4xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-600">No users found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search or add a new user</p>
        </div>
    );

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[60px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="flex justify-between items-center mb-3">
                <p className="text-lg font-medium flex items-center gap-2 ">
                    <i className="fas fa-user text-sm sm:text-base text-[#4C5AE7]"></i> User List
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                {/* Table Container */}
                <div className="lg:w-2/3 w-full bg-white border rounded text-sm overflow-x-auto">
                    <div className="flex py-3 px-4 sm:px-6 border-b font-semibold ">
                        <div className="w-1/3">Name</div>
                        <div className="w-1/3">Number</div>
                        <div className="w-1/3">Role</div>
                        <div className="w-20 ">Action</div>
                    </div>
                    {currentUsers.length > 0 ? (
                        currentUsers.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex py-3 px-4 sm:px-6 border-b items-center hover:bg-gray-50 transition"
                            >
                                <div className="w-1/3 font-medium">{item.name}</div>
                                <div className="w-1/3">{item.number}</div>
                                <div className="w-1/3">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${item.is_admin === 1 ?
                                        'bg-blue-100 text-blue-700' :
                                        'bg-green-100 text-green-700'
                                        }`}>
                                        {item.is_admin === 1 ? 'Admin' : 'User'}
                                    </span>
                                </div>
                                <div className="w-20 flex gap-2">
                                    <button
                                        className="text-[#4C5AE7] hover:text-blue-700"
                                        onClick={() => handleEdit(item)}
                                    >
                                        <i className="fas fa-edit"></i>
                                    </button>
                                    {item.id !== 1 && (
                                        <DeleteModal onDelete={() => deleteUserData(item.id)} />
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <EmptyState />
                    )}

                    {/* Pagination Component */}
                    {currentUsers.length > 0 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    )}
                </div>

                {/* Add/Edit User Form */}
                <div className="lg:w-1/3 w-full bg-white border rounded p-4 sm:p-6">
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2 ">
                        <i className="fas fa-user-pen text-[#4C5AE7]"></i> {userForm.id ? "Edit User" : "Add User"}
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Name <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="text"
                                name="name"
                                value={userForm.name}
                                onChange={handleChange}
                                placeholder="Enter user name"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.name ? 'border-red-500' : ''}`}
                            />
                            {errors.name && (
                                <p className="text-red-500 text-xs">{errors.name}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Number</label>
                            <input
                                type="text"
                                name="number"
                                value={userForm.number}
                                onChange={handleChange}
                                placeholder="Enter user number"
                                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] "
                            />
                        </div>

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={userForm.email}
                                onChange={handleChange}
                                placeholder="Enter user email"
                                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] "
                            />
                        </div>

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Username <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="text"
                                name="username"
                                value={userForm.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.username ? 'border-red-500' : ''}`}
                            />
                            {errors.username && (
                                <p className="text-red-500 text-xs">{errors.username}</p>
                            )}
                        </div>

                        {userForm.username && (
                            <div className="mt-[-3px] mb-4">
                                <p className={`px-3 py-2 text-sm rounded-md text-white ${userNameExist ? "bg-red-500" : "bg-green-500"}`}>
                                    <i className={`fas ${userNameExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                                    <strong>{userForm.username}</strong> {userNameExist ? "is already exists" : "not exists"}
                                </p>
                            </div>
                        )}

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Password <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="password"
                                name="password"
                                value={userForm.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.password ? 'border-red-500' : ''}`}
                            />
                            {errors.password && (
                                <p className="text-red-500 text-xs">{errors.password}</p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Role <span className="text-red-500 text-xs">*</span></label>
                            <div className="flex gap-4 mt-2">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="is_admin"
                                        value="1"
                                        checked={userForm.is_admin === "1"}
                                        onChange={handleChange}
                                    />
                                    Admin
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name="is_admin"
                                        value="0"
                                        checked={userForm.is_admin === "0"}
                                        onChange={handleChange}
                                    />
                                    User
                                </label>
                            </div>
                            {errors.is_admin && (
                                <p className="text-red-500 text-xs">{errors.is_admin}</p>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="w-full mt-4 py-3 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md flex items-center justify-center gap-2 hover:from-[#4a58e5] hover:to-[#5F6FFF] shadow-md hover:shadow-xl"
                            >
                                <i className="fas fa-plus"></i>
                                {userForm.id ? "Update" : "Add User"}
                            </button>
                            {userForm.id && (
                                <button
                                    type="button"
                                    onClick={handleCancelEdit}
                                    className="w-full mt-4 py-3 bg-blue-100 text-blue-600 hover:bg-blue-200 rounded-md flex items-center justify-center gap-2 shadow-md hover:shadow-xl"
                                >
                                    <i className="fas fa-times"></i> Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default User;