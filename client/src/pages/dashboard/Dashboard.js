import React, { useEffect, useState } from 'react';
import { useFund } from '../../context/FundProvider';
import { useBorrow } from '../../context/BorrowProvider';
import PrintPage from './PrintPage';
import axios from 'axios';

const API = process.env.REACT_APP_URL;

const Dashboard = () => {
    const { memberFundAmount, memberReFundAmount, updateMemberFundAmount, updateMemberReFundAmount, getFilteredFundAmount, getFilteredRefundAmount, fundData, refundData
        , getFilteredMemberFundAmount,
        getFilteredMemberRefundAmount,
        memberSpecificFundData,
        memberSpecificRefundData
    } = useFund();
    console.log(memberSpecificFundData)
    const { memberBorrowAmount, memberDepositAmount, updateMemberBorrowAmount, updateMemberDepositAmount } = useBorrow();
    const [categories, setCategories] = useState([]);
    const [showCategories, setShowCategories] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState([]);

    useEffect(() => {
        updateMemberBorrowAmount();
        updateMemberDepositAmount();
        updateMemberFundAmount();
        updateMemberReFundAmount();
        fetchCategoryData();
    }, []);

    useEffect(() => {
    }, [selectedCategories, fundData, refundData]);

    const fetchCategoryData = async () => {
        try {
            const res = await axios.get(`${API}/getCategoryData`);
            const categoryData = res.data
            setCategories(categoryData);
            setSelectedCategories(categoryData.map(cat => cat.id));
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    const handleCategoryToggle = (categoryId) => {
        setSelectedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };
    const filteredFundAmount = getFilteredFundAmount(selectedCategories);
    const filteredRefundAmount = getFilteredRefundAmount(selectedCategories);

    const remainingMemberFundAmount = filteredFundAmount - filteredRefundAmount;
    const remainingMemberBorrowAmount = memberBorrowAmount - memberDepositAmount;


    const formatAmount = (amount, shouldBeNegative = false) => {
        const formattedAmount = shouldBeNegative ? -Math.abs(amount) : amount;
        const isNegative = formattedAmount < 0;

        return (
            <p className={`text-base sm:text-lg font-bold ${isNegative ? 'text-rose-600' : 'text-emerald-600'}`}>
                {isNegative ? '- ' : ''}{Math.abs(formattedAmount)}
            </p>
        );
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[45px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-base sm:text-lg font-medium">
                    <i className="fas fa-chart-line mr-2 text-[#4C5AE7]"></i>
                    Dashboard Overview
                </h1>
                <PrintPage
                    memberFundAmount={filteredFundAmount}
                    memberReFundAmount={filteredRefundAmount}
                    memberBorrowAmount={memberBorrowAmount}
                    memberDepositAmount={memberDepositAmount}
                />
            </div>

            {/* First Row Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Borrowed Card */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <i className="fas fa-hand-holding-usd text-[#4C5AE7] text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Total Borrowed</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{memberBorrowAmount}</p>
                        </div>
                    </div>
                </div>

                {/* Deposited Card */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-lg">
                            <i className="fas fa-money-bill-wave text-green-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Total Deposited</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{memberDepositAmount}</p>
                        </div>
                    </div>
                </div>

                {/* Borrowed Due Card */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-100 p-3 rounded-lg">
                            <i className="fas fa-exclamation-circle text-red-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Borrowed Due</h3>
                            {formatAmount(remainingMemberBorrowAmount)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Second Row Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Funds Card with Expandable Categories */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all">
                    <div
                        className="p-6 cursor-pointer"
                        onClick={() => setShowCategories(!showCategories)}
                    >
                        <div className="flex items-center gap-4">
                            <div className="bg-purple-100 p-3 rounded-lg">
                                <i className="fas fa-wallet text-purple-600 text-xl"></i>
                            </div>
                            <div className="flex-grow">
                                <h3 className="text-gray-600 text-sm font-medium">Total Funds</h3>
                                <p className="text-base sm:text-lg font-bold text-gray-800">{filteredFundAmount}</p>
                            </div>
                            <i className={`fas fa-chevron-${showCategories ? 'up' : 'down'} text-gray-400`}></i>

                        </div>
                    </div>


                </div>

                {/* Payable Refund Card */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-yellow-100 p-3 rounded-lg">
                            <i className="fas fa-undo-alt text-yellow-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Payable Refund</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{filteredRefundAmount}</p>
                        </div>
                    </div>
                </div>

                {/* Return Payment Card */}
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-indigo-100 p-3 rounded-lg">
                            <i className="fas fa-exchange-alt text-indigo-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Return Payment</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{remainingMemberFundAmount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Expandable Categories Section */}
            {showCategories && (
                <div className="mt-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6 w-full sm:w-2/3 md:w-1/2 lg:w-1/3">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Filter by Category:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {categories.map((category) => (
                            <div key={category.id} className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={selectedCategories.includes(category.id)}
                                    onChange={() => handleCategoryToggle(category.id)}
                                    className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                />
                                <span className="text-sm text-gray-700">{category.category_name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
};

export default Dashboard;