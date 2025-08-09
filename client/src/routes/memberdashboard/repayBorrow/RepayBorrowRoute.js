import React from 'react'
import Navbar from '../../../pages/layout/memberDashboard/Navbar'
import Sidebar from '../../../pages/layout/memberDashboard/Sidebar'
import AddRepayBorrow from '../../../pages/memberDashboard/repayBorrow/AddRepayBorrow'
import RepayBorrow from '../../../pages/memberDashboard/repayBorrow/RepayBorrow'
import EditRepayBorrow from '../../../pages/memberDashboard/repayBorrow/EditRepayBorrow'
import { Route, Routes } from 'react-router-dom'

const RepayBorrowRoute = () => {
  return (
    <Routes>
      <Route path='/memberDashboard/borrowPayment/:id' element={
        <>
          <Navbar />
          <div className="flex font-outfit">
            <Sidebar />
            <RepayBorrow />
          </div>
        </>
      } />

      <Route path='/memberDashboard/add-borrowPayment/:id' element={
        <>
          <Navbar />
          <div className="flex font-outfit">
            <Sidebar />
            <AddRepayBorrow />
          </div>
        </>
      } />

      <Route path='/memberDashboard/edit-borrowPayment/:id/:itemId' element={
        <>
          <Navbar />
          <div className="flex font-outfit">
            <Sidebar />
            <EditRepayBorrow />
          </div>
        </>
      } />
    </Routes>
  )
}

export default RepayBorrowRoute