import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react';

const API = process.env.REACT_APP_URL;
const FundContext = createContext();

export const FundProvider = ({ children }) => {
    const [fundAmount, setFundAmount] = useState(localStorage.getItem('fundAmount') || "0");
    const [reFundAmount, setReFundAmount] = useState(localStorage.getItem('reFundAmount') || "0");
    const [memberFundAmount, setMemberFundAmount] = useState(0);
    const [memberReFundAmount, setMemberReFundAmount] = useState(0);
    const [fundData, setFundData] = useState([]);
    const [refundData, setRefundData] = useState([]);
    const [memberSpecificFundData, setMemberSpecificFundData] = useState([]);
    console.log(memberSpecificFundData)
    const [memberSpecificRefundData, setMemberSpecificRefundData] = useState([]);


    useEffect(() => {
        localStorage.setItem("fundAmount", fundAmount);
        localStorage.setItem("reFundAmount", reFundAmount);
    }, [fundAmount, reFundAmount]);

    const updateFundAmount = async (id) => {
        try {
            const res = await axios.get(`${API}/getFundPaymentByMemberId/${id}`);
            setMemberSpecificFundData(res.data)
            const totalFund = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setFundAmount(totalFund);
        } catch (error) {
            console.error('Error fetching Fund amount:', error);
        }
    };

    const updateReFundAmount = async (id) => {
        try {
            const res = await axios.get(`${API}/getReFundPaymentByMemberId/${id}`);
            setMemberSpecificRefundData(res.data)
            const totalReFund = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setReFundAmount(totalReFund);
        } catch (error) {
            console.error('Error fetching ReFund amount:', error);
        }
    };

    const updateMemberFundAmount = async () => {
        try {
            const res = await axios.get(`${API}/getFundPaymentData`);
            setFundData(res.data); // Store the entire data
            const totalMemberFund = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setMemberFundAmount(totalMemberFund);
        } catch (error) {
            console.error('Error fetching Fund amount:', error);
        }
    };

    const updateMemberReFundAmount = async () => {
        try {
            const res = await axios.get(`${API}/getREFundPaymentData`);
            setRefundData(res.data);
            const totalMemberReFund = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setMemberReFundAmount(totalMemberReFund);
        } catch (error) {
            console.error('Error fetching Fund amount:', error);
        }
    };

    const getFilteredFundAmount = (selectedCategories) => {
        return fundData.reduce((sum, item) => {
            if (selectedCategories.includes(item.c_id)) {
                return sum + Number(item.amount);
            }
            return sum;
        }, 0);
    };

    const getFilteredRefundAmount = (selectedCategories) => {
        return refundData.reduce((sum, item) => {
            if (selectedCategories.includes(item.c_id)) {
                return sum + Number(item.amount);
            }
            return sum;
        }, 0);
    };

    const getFilteredMemberFundAmount = (selectedCategories) => {
        return memberSpecificFundData.reduce((sum, item) => {
            if (selectedCategories.includes(item.c_id)) {
                return sum + Number(item.amount);
            }
            return sum;
        }, 0);
    };

    const getFilteredMemberRefundAmount = (selectedCategories) => {
        return memberSpecificRefundData.reduce((sum, item) => {
            if (selectedCategories.includes(item.c_id)) {
                return sum + Number(item.amount);
            }
            return sum;
        }, 0);
    };


    const value = {
        fundAmount,
        reFundAmount,
        memberFundAmount,
        memberReFundAmount,
        updateFundAmount,
        updateReFundAmount,
        updateMemberFundAmount,
        updateMemberReFundAmount,
        getFilteredFundAmount,
        getFilteredRefundAmount,
        getFilteredMemberFundAmount,
        getFilteredMemberRefundAmount,
        fundData,
        refundData,
        memberSpecificFundData,
        memberSpecificRefundData
    };

    return (
        <FundContext.Provider value={value}>
            {children}
        </FundContext.Provider>
    );
};

export const useFund = () => {
    const context = useContext(FundContext);
    return context;
};