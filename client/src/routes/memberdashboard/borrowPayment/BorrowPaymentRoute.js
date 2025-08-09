import React from 'react'
import Navbar from '../../../pages/layout/memberDashboard/Navbar'
import Sidebar from '../../../pages/layout/memberDashboard/Sidebar'
import { Route, Routes } from 'react-router-dom'
import BorrowPayment from '../../../pages/memberDashboard/borrowPayment/BorrowPayment'
import AddBorrowPayment from '../../../pages/memberDashboard/borrowPayment/AddBorrowPayment'
import EditBorrowPayment from '../../../pages/memberDashboard/borrowPayment/EditBorrowPayment'

const BorrowPaymentRoute = () => {
    return (
        <Routes>
            <Route path='/memberDashboard/borrows/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <BorrowPayment />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/add-borrows/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <AddBorrowPayment />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/edit-borrows/:id/:itemId' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <EditBorrowPayment />
                    </div>
                </>
            } />
        </Routes>
    )
}

export default BorrowPaymentRoute