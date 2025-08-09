import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Pagination from "../layout/Pagination";
import DeleteModal from "../layout/DeleteModal";
import { SearchContext } from '../../context/SearchProvider';

const API = process.env.REACT_APP_URL;

const CategoryTable = () => {
    const [categories, setCategories] = useState([]);
    const [categoryForm, setCategoryForm] = useState({
        id: null,
        name: "",
        sub_category: 0,
    });
    const [categoryNameExist, setCategoryNameExist] = useState(false);
    const [errors, setErrors] = useState({});


    useEffect(() => {
        fetchCategoryData();
    }, []);

    useEffect(() => {
        let timeOut;
        if (errors.delete_error) {
            timeOut = setTimeout(() => {
                setErrors("");
            }, 5000);
        }
        return () => clearTimeout(timeOut);
    }, [errors]);

    // context category
    const { searchQuery, setSearchQuery } = useContext(SearchContext);

    useEffect(() => {
        return () => {
            setSearchQuery("");
        };
    }, [setSearchQuery]);

    // Filter categories based on searchQuery
    const filteredCategories = categories.filter((category) =>
        category.category_name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Fetch Category Data
    const fetchCategoryData = async () => {
        try {
            const res = await axios.get(`${API}/getCategoryData`);
            setCategories(res.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    // Check if category already exists
    const checkCategoryExist = (name) => {
        return categories.some(
            (category) =>
                category.category_name.toLowerCase() === name.toLowerCase() &&
                category.id !== categoryForm.id
        );
    };

    const handleAddChange = (e) => {
        const { name, value } = e.target;
        setCategoryForm((prevData) => ({
            ...prevData,
            [name]: value,
        }));

        if (name === "name") {
            setCategoryNameExist(checkCategoryExist(value));
        }
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: "",
        }));
    };

    // Validation
    const handleValidation = () => {
        let formErrors = {};
        if (!categoryForm.name.trim()) formErrors.category_name = "Category name is required!";
        else if (categoryNameExist) formErrors.category_name = "Category name already exists";
        setErrors(formErrors);
        return Object.keys(formErrors).length === 0;
    };

    // Add or edit data
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!handleValidation()) return;

        try {
            if (categoryForm.id) {
                await axios.put(`${API}/updateCategoryData/${categoryForm.id}`, categoryForm);
                toast.success("Category updated successfully!");
            } else {
                await axios.post(`${API}/addCategoryData`, categoryForm);
                toast.success("Category added successfully!");
            }
            setCategoryForm({ id: null, name: "", sub_category: 0 });
            fetchCategoryData();
        } catch (error) {
            console.error("Error submitting category:", error);
            toast.error("Failed to submit category.");
        }
    };

    // Delete data
    const deleteCategoryData = async (id) => {
        try {
            await axios.delete(`${API}/deleteCategoryData/${id}`);
            fetchCategoryData(); // Refresh data after deletion
            toast.success("Category deleted successfully!");
        } catch (error) {
            setErrors({ delete_error: error.response?.data?.message });
        }
    };

    const handleEdit = (category) => {
        setCategoryForm({
            id: category.id,
            name: category.category_name,
            sub_category: category.sub_category || 0,
        });
    };

    const handleCancelEdit = () => {
        setCategoryForm({ id: null, name: "", sub_category: 0 });
    };

    // edit category not show 
    const filterCategory = categories.filter(
        (category) => category.id !== categoryForm.id
    );

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(4);
    const [totalPages, setTotalPages] = useState(1);

    // Update total pages and reset currentPage if necessary
    useEffect(() => {
        const newTotalPages = Math.ceil(filteredCategories.length / itemsPerPage);
        setTotalPages(newTotalPages);
        if (currentPage > newTotalPages && newTotalPages > 0) {
            setCurrentPage(1);
        }
    }, [filteredCategories, itemsPerPage, currentPage]);

    // Get current categories for pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCategories = filteredCategories.slice(indexOfFirstItem, indexOfLastItem);

    // Change page
    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    const EmptyState = () => (
        <div className="py-8 text-center">
            <div className="flex justify-center mb-3">
                <i className="fas fa-users text-gray-300 text-4xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-600">No category found</h3>
            <p className="text-gray-500 mt-1">Try adjusting your search or add a new user</p>
        </div>
    );

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[60px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            <div className="flex justify-between items-center mb-3">
                <p className="text-lg font-medium flex items-center gap-2">
                    <i className="fas fa-layer-group text-sm sm:text-base text-[#4C5AE7]"></i> Category List
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Category Table */}
                <div className="lg:w-2/3 w-full bg-white border rounded text-sm overflow-x-auto">
                    <div className="flex py-3 px-6 border-b font-semibold ">
                        <div className="w-10 text-center">#</div>
                        <div className="w-1/3">Name</div>
                        <div className="w-1/3">Sub Category</div>
                        <div className="w-20 text-center">Action</div>
                    </div>
                    {currentCategories.length > 0 ? (
                        currentCategories.map((item, index) => (
                            <div
                                key={item.id}
                                className="flex py-3 px-6 border-b items-center hover:bg-gray-50 transition"
                            >
                                <div className="w-10 text-center">{indexOfFirstItem + index + 1}</div>
                                <div className="w-1/3 font-medium">{item.category_name}</div>
                                <div className="w-1/3">{item.sub_category_name || "Null"}</div>
                                <div className="w-20 flex justify-center gap-2">
                                    <button
                                        className="text-[#4C5AE7] hover:text-blue-700"
                                        onClick={() => handleEdit(item)}
                                    >
                                        <i className="fas fa-edit"></i>
                                    </button>
                                    <DeleteModal onDelete={() => deleteCategoryData(item.id)} />
                                </div>
                            </div>
                        ))
                    ) : (
                        <EmptyState />
                    )}

                    {/* Pagination Component */}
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

                {/* Add/Edit Category Form */}
                <div className="lg:w-1/3 w-full bg-white border rounded p-6">
                    <h2 className="text-lg font-medium mb-4 flex items-center gap-2 ">
                        <i className="fas fa-user-pen text-[#4C5AE7]"></i> {categoryForm.id ? "Edit Category" : "Add Category"}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Category Name <span className="text-red-500 text-xs">*</span></label>
                            <input
                                type="text"
                                name="name"
                                value={categoryForm.name}
                                onChange={handleAddChange}
                                placeholder="Enter category name"
                                className={`w-full px-3 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] ${errors.category_name ? 'border-red-500' : ''}`}
                            />
                            {errors.category_name && (
                                <p className="text-red-500 text-xs">{errors.category_name}</p>
                            )}
                        </div>

                        {categoryForm.name && (
                            <div className="mt-[-3px] mb-4">
                                <p className={`px-3 py-2 text-sm rounded-md text-white ${categoryNameExist ? "bg-red-500" : "bg-green-500"}`}>
                                    <i className={`fas ${categoryNameExist ? "fa-times-circle" : "fa-check-circle"} mr-2`}></i>
                                    <strong>{categoryForm.name}</strong> {categoryNameExist ? "is already exists" : "not exists"}
                                </p>
                            </div>
                        )}

                        <div className="mb-4">
                            <label className="text-gray-700 font-medium">Parent Category</label>
                            <select
                                name="sub_category"
                                value={categoryForm.sub_category}
                                onChange={handleAddChange}
                                className="w-full px-3 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#5F6FFF] "
                            >
                                <option value={0}>Null</option>
                                {filterCategory.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.category_name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="w-full mt-4 py-3 bg-gradient-to-r from-[#5F6FFF] to-[#4a58e5] text-white rounded-md hover:from-[#4a58e5] hover:to-[#5F6FFF] flex items-center justify-center gap-2 shadow-md hover:shadow-xl"
                            >
                                <i className="fas fa-plus"></i> {categoryForm.id ? "Update" : "Add Category"}
                            </button>
                            {categoryForm.id && (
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

export default CategoryTable;