import React, { useEffect, useState } from 'react';
import { useFund } from '../../../context/FundProvider';
import { useBorrow } from '../../../context/BorrowProvider';
import { useParams } from 'react-router-dom';
import axios from "axios";
import Pagination from '../../layout/Pagination';
import PrintPage from '../../../pages/memberDashboard/dashboard/PrintPage';

const API = process.env.REACT_APP_URL;

const Dashboard = () => {
    const { id } = useParams();
    const { fundAmount, reFundAmount, updateFundAmount, updateReFundAmount, getFilteredMemberFundAmount, getFilteredMemberRefundAmount } = useFund();
    const { borrowAmount, depositedAmount, updateBorrowAmount, updateDepositedAmount } = useBorrow();
    const remainingFundAmount = fundAmount - reFundAmount;
    const remainingBorrowAmount = borrowAmount - depositedAmount;

    const [dashboardData, setDashboardData] = useState([]);
    const [filteredDashboardData, setFilteredDashboardData] = useState([]);

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [selectedPaymentType, setSelectedPaymentType] = useState('All'); // Updated options

    const [categories, setCategories] = useState([]);
    const [showCategories, setShowCategories] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [showAllCategories, setShowAllCategories] = useState(true); // Renamed from showAllData
    const [selectedCategory, setSelectedCategory] = useState('ALL');

    const [filteredFundAmount, setFilteredFundAmount] = useState(fundAmount);
    const [filteredRefundAmount, setFilteredRefundAmount] = useState(reFundAmount);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(25);
    const [totalPages, setTotalPages] = useState(1);
    const [entriesOptions] = useState([25, 50, 75, 100]);

    useEffect(() => {
        fetchDashboardData(id);
        updateBorrowAmount(id);
        updateDepositedAmount(id);
        updateFundAmount(id);
        updateReFundAmount(id);
        fetchCategoryData();
    }, [id]);

    useEffect(() => {
        filterTransactions();
    }, [selectedPaymentType, selectedCategories, dashboardData, showAllCategories]);

    const fetchDashboardData = async () => {
        try {
            const response = await axios.get(`${API}/getTransactionData/${id}`);
            setDashboardData(response.data);
            setFilteredDashboardData(response.data);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    const fetchCategoryData = async () => {
        try {
            const res = await axios.get(`${API}/getCategoryData`);
            setCategories(res.data);
        } catch (error) {
            console.error("Error fetching categories:", error);
        }
    };

    const filterTransactions = () => {
        let filteredData = dashboardData.filter(item => {
            // Category condition
            const categoryCondition = showAllCategories ||
                selectedCategories.length === 0 ||
                selectedCategories.includes(item.c_id);

            // Payment type condition
            let paymentTypeCondition = false;
            if (selectedPaymentType === "All") {
                paymentTypeCondition = true;
            } else if (selectedPaymentType === "Fund") {
                paymentTypeCondition = item.table_name === "Fund Payment";
            } else if (selectedPaymentType === "Borrow") {
                paymentTypeCondition = item.table_name === "Borrow Payment" || item.table_name === "RePay Payment";
            }

            return categoryCondition && paymentTypeCondition;
        });
        setFilteredDashboardData(filteredData);
    };



    const handleCategoryToggle = (categoryId) => {
        setShowAllCategories(false); // Uncheck "All Categories" when selecting specific ones
        const updatedSelectedCategories = selectedCategories.includes(categoryId)
            ? selectedCategories.filter(id => id !== categoryId)
            : [...selectedCategories, categoryId];
        setSelectedCategories(updatedSelectedCategories);
    };

    const handleShowAllCategoriesChange = () => {
        setShowAllCategories(!showAllCategories);
        if (!showAllCategories) {
            setSelectedCategories([]); // Clear selected categories when "All Categories" is checked
        }
    };

    const handlePaymentTypeChange = (e) => {
        setSelectedPaymentType(e.target.value);
    };

    const handleCategoryChange = (e) => {
        setSelectedCategory(e.target.value);
    };

    useEffect(() => {
        if (selectedCategory === 'ALL') {
            setFilteredFundAmount(fundAmount);
            setFilteredRefundAmount(reFundAmount);
        } else {
            const selectedCategoryId = categories.find(cat => cat.category_name === selectedCategory)?.id;
            if (selectedCategoryId) {
                setFilteredFundAmount(getFilteredMemberFundAmount([selectedCategoryId]));
                setFilteredRefundAmount(getFilteredMemberRefundAmount([selectedCategoryId]));
            } else {
                setFilteredFundAmount(0);
                setFilteredRefundAmount(0);
            }
        }
    }, [selectedCategory, fundAmount, reFundAmount, categories, getFilteredMemberFundAmount, getFilteredMemberRefundAmount]);

    const formatAmount = (amount) => {
        const isNegative = amount < 0; // Fixed logic here
        return (
            <p className={`text-base sm:text-lg font-bold ${isNegative ? 'text-rose-600' : 'text-emerald-600'}`}>
                {isNegative ? '- ' : ''}{Math.abs(amount)}
            </p>
        );
    };

    const calculateRunningBalance = (transactions) => {
        let balance = 0;
        return transactions.map(item => {
            let credit = 0;
            let debit = 0;
            if (item.table_name === "Fund Payment" || item.table_name === "RePay Payment") {
                credit = item.amount;
            } else if (item.table_name === "Borrow Payment" || item.table_name === "Refund Payment") {
                debit = item.amount;
            }
            balance += (credit - debit);
            return { ...item, credit, debit, runningBalance: balance };
        });
    };

    const transactionsWithBalance = calculateRunningBalance(filteredDashboardData);
    const totals = transactionsWithBalance.reduce((acc, item) => ({
        totalCredit: acc.totalCredit + item.credit,
        totalDebit: acc.totalDebit + item.debit
    }), { totalCredit: 0, totalDebit: 0 });
    const netTotal = totals.totalCredit - totals.totalDebit;

    useEffect(() => {
        setTotalPages(Math.ceil(transactionsWithBalance.length / itemsPerPage));
    }, [transactionsWithBalance, itemsPerPage]);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCategories = transactionsWithBalance.slice(indexOfFirstItem, indexOfLastItem);

    const handleEntriesChange = (value) => {
        setItemsPerPage(value);
        setCurrentPage(1);
    };

    const handlePageChange = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    return (
        <div className="ml-0 md:ml-[200px] lg:ml-[288px] mt-[80px] sm:mt-[57px] bg-[#F8F9FD] p-3 sm:p-5 min-h-screen w-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <h1 className="text-base sm:text-lg font-medium">
                    <i className="fas fa-chart-line mr-2 text-[#4C5AE7]"></i>
                   Member Dashboard Overview
                </h1>
                <PrintPage transactionsWithBalance={transactionsWithBalance} totals={totals} netTotal={netTotal} />
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-lg">
                            <i className="fas fa-hand-holding-usd text-[#4C5AE7] text-xl"></i>
                        </div>
                        <div className='sm:w-auto text-xs sm:text-sm'>
                            <h3 className="text-gray-600 text-sm font-medium">Total Borrowed</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{borrowAmount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-green-100 p-3 rounded-lg">
                            <i className="fas fa-money-bill-wave text-green-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Total Deposited</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{depositedAmount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-red-100 p-3 rounded-lg">
                            <i className="fas fa-exclamation-circle text-red-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Borrowed Due</h3>
                            {formatAmount(remainingBorrowAmount)}
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all">
                    <div className="p-6 cursor-pointer" onClick={() => setShowCategories(!showCategories)}>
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
                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-indigo-100 p-3 rounded-lg">
                            <i className="fas fa-exchange-alt text-indigo-600 text-xl"></i>
                        </div>
                        <div>
                            <h3 className="text-gray-600 text-sm font-medium">Return Payment</h3>
                            <p className="text-base sm:text-lg font-bold text-gray-800">{filteredFundAmount - filteredRefundAmount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {showCategories && (
                <div className="mt-4 mb-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6 w-full sm:w-2/3 md:w-1/2 lg:w-1/3">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Filter by Category:</h4>
                    <select
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#515FED] focus:border-blue-500 text-gray-700"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                    >
                        <option value="ALL">ALL</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.category_name}>{category.category_name}</option>
                        ))}
                    </select>
                </div>
            )}

            {isFilterOpen && (
                <div className="mt-4 mb-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-6 w-full">
                    <div className="flex items-center space-x-3">
                        <h4 className="text-sm font-medium text-gray-700">Filter by Category:</h4>
                        <select
                            value={selectedPaymentType}
                            onChange={handlePaymentTypeChange}
                            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#515FED] focus:border-blue-500 text-gray-700"
                        >
                            <option value="All">All Payment</option>
                            <option value="Fund">Fund </option>
                            <option value="Borrow">Borrow </option>
                        </select>
                        <label className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                checked={showAllCategories}
                                onChange={handleShowAllCategoriesChange}
                                className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                            />
                            <span className="text-sm text-gray-700">All Categories</span>
                        </label>
                        <div className="flex flex-wrap gap-3">
                            {categories.map((category) => (
                                <label key={category.id} className="flex items-center space-x-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category.id)}
                                        onChange={() => handleCategoryToggle(category.id)}
                                        className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-700">{category.category_name}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-lg shadow-md p-3">
                <div className="flex justify-between items-center mb-3 space-x-4">
                    <h3 className="flex items-center text-sm sm:text-base font-medium">
                        <i className="fas fa-history mr-2 text-[#4C5AE7]"></i>
                        All Ledger
                    </h3>
                    <div className="flex items-center space-x-3">
                        <div className="entries-dropdown flex items-center space-x-2">
                            <label htmlFor="entries" className="text-xs sm:text-sm text-gray-700">Show entries:</label>
                            <select
                                id="entries"
                                className="px-2 py-1 border rounded-md text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#5463F1]"
                                value={itemsPerPage}
                                onChange={(e) => handleEntriesChange(Number(e.target.value))}
                            >
                                {entriesOptions.map((option) => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                        </div>
                        <i className="fas fa-sliders-h cursor-pointer text-[#4C5AE7]" onClick={() => setIsFilterOpen(!isFilterOpen)}></i>
                    </div>
                </div>

                <div className="sm:w-auto text-xs sm:text-sm overflow-x-auto">
                    <table className="w-full min-w-[500px]">
                        <thead>
                            <tr className="border-b">
                                <th className="py-3 px-0 text-left text-gray-600 font-medium">ID</th>
                                <th className="py-3 px-3 text-left text-gray-600 font-medium">Payment Type</th>
                                <th className="py-3 px-3 text-left text-gray-600 font-medium">Category</th>
                                <th className="py-3 px-1 text-left text-gray-600 font-medium">Collected By</th>
                                <th className="py-3 px-1 text-left text-gray-600 font-medium">Collected User</th>
                                <th className="py-3 px-6 text-left text-gray-600 font-medium">Date</th>
                                <th className="py-3 px-2 text-left text-gray-600 font-medium">Credit</th>
                                <th className="py-3 px-2 text-left text-gray-600 font-medium">Debit</th>
                                <th className="py-3 px-2 text-left text-gray-600 font-medium">Balance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentCategories.map((item) => (
                                <tr className="border-b hover:bg-gray-50" key={item.id}>
                                    <td className="py-3 px-0 text-gray-800">{item.id}</td>
                                    <td className="py-3 px-6 text-gray-600">{item.table_name}</td>
                                    <td className="py-3 px-6 text-gray-600">{item.cat_name}</td>
                                    <td className="py-3 px-1 text-gray-600">{item.collected_by}</td>
                                    <td className="py-3 px-1 text-gray-600">{item.collected_user}</td>
                                    <td className="py-3 px-6 text-gray-600">{item.date}</td>
                                    <td className="py-3 px-2 text-green-600 font-bold">{item.credit ? `${item.credit}` : "-"}</td>
                                    <td className="py-3 px-2 text-red-600 font-bold">{item.debit ? `${item.debit}` : "-"}</td>
                                    <td className={`py-3 px-2 font-bold ${item.runningBalance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {item.runningBalance >= 0 ? `${item.runningBalance}` : item.runningBalance}
                                    </td>
                                </tr>
                            ))}
                            <tr className="border-t-2 border-gray-200 bg-gray-50">
                                <td colSpan="6" className="py-3 px-6 text-right font-bold text-gray-800">Total Credit:</td>
                                <td className="py-3 px-6 text-green-600 font-bold">{totals.totalCredit}</td>
                                <td colSpan="2"></td>
                            </tr>
                            <tr className="bg-gray-50">
                                <td colSpan="6" className="py-3 px-6 text-right font-bold text-gray-800">Total Debit:</td>
                                <td colSpan="1"></td>
                                <td className="py-3 px-6 text-red-600 font-bold">{totals.totalDebit}</td>
                                <td></td>
                            </tr>
                            <tr className="border-t-2 border-gray-300 bg-gray-100">
                                <td colSpan="6" className="py-3 px-6 text-right font-bold text-gray-800">Total Net:</td>
                                <td colSpan="2"></td>
                                <td className={`py-3 px-6 font-bold ${netTotal >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {netTotal >= 0 ? `${netTotal}` : netTotal}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;