import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const API = process.env.REACT_APP_URL;
const BorrowContext = createContext();

export const BorrowProvider = ({ children }) => {
    const [borrowAmount, setBorrowAmount] = useState(localStorage.getItem('borrowAmount') || '0');
    const [depositedAmount, setDepositedAmount] = useState(localStorage.getItem('depositedAmount') || '0')
    const [memberBorrowAmount, setMemberBorrowAmount] = useState(0)
    const [memberDepositAmount, setMemberDepositAmount] = useState(0)

    useEffect(() => {
        localStorage.setItem('borrowAmount', borrowAmount);
        localStorage.setItem('depositedAmount', depositedAmount);
    }, [borrowAmount, depositedAmount]);

    const updateBorrowAmount = async (memberId) => {
        try {
            const res = await axios.get(`${API}/getBorrowPaymentByMemberId/${memberId}`);
            const totalBorrow = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setBorrowAmount(totalBorrow);
        } catch (error) {
            console.error('Error fetching borrow amount:', error);
        }
    };

    const updateDepositedAmount = async (memberId) => {
        try {
            const res = await axios.get(`${API}/getRepayBorrowPaymentByMemberId/${memberId}`);
            const totalDeposited = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setDepositedAmount(totalDeposited);
        } catch (error) {
            console.error('Error fetching deposited amount:', error);
        }
    };

    const updateMemberBorrowAmount = async () => {
        try {
            const res = await axios.get(`${API}/getBorrowPaymentData`);
            const totalMemberBorrow = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setMemberBorrowAmount(totalMemberBorrow);
        } catch (error) {
            console.error('Error fetching borrow amount:', error);
        }
    };

    const updateMemberDepositAmount = async () => {
        try {
            const res = await axios.get(`${API}/getRepayBorrowPaymentData`);
            const totalMemberDeposit = res.data.reduce((sum, item) => sum + Number(item.amount), 0);
            setMemberDepositAmount(totalMemberDeposit);
        } catch (error) {
            console.error('Error fetching borrow amount:', error);
        }
    };

    const value = {
        borrowAmount,
        depositedAmount,
        memberBorrowAmount,
        memberDepositAmount,
        updateBorrowAmount,
        updateDepositedAmount,
        updateMemberBorrowAmount,
        updateMemberDepositAmount
    };

    return (
        <BorrowContext.Provider value={value}>
            {children}
        </BorrowContext.Provider>
    );
};

export const useBorrow = () => {
    const context = useContext(BorrowContext);
    return context;
};