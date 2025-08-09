import React from 'react'
import Navbar from '../../../pages/layout/memberDashboard/Navbar'
import Sidebar from '../../../pages/layout/memberDashboard/Sidebar'
import Fund from '../../../pages/memberDashboard/fund/Fund'
import AddFund from '../../../pages/memberDashboard/fund/AddFund'
import EditFund from '../../../pages/memberDashboard/fund/EditFund'
import { Route, Routes } from 'react-router-dom'

const FundRoute = () => {
    return (
        <Routes>
            <Route path='/memberDashboard/fund/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <Fund />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/add-fund/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <AddFund />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/edit-fund/:id/:itemId' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <EditFund />
                    </div>
                </>
            } />
        </Routes>)
}

export default FundRoute