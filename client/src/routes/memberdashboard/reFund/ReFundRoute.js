import React from 'react'
import Navbar from '../../../pages/layout/memberDashboard/Navbar'
import Sidebar from '../../../pages/layout/memberDashboard/Sidebar'
import { Route, Routes } from 'react-router-dom'
import ReFund from '../../../pages/memberDashboard/reFund/ReFund'
import AddReFund from '../../../pages/memberDashboard/reFund/AddReFund'
import EditReFund from '../../../pages/memberDashboard/reFund/EditReFund'

const ReFundRoute = () => {
    return (
        <Routes>
            <Route path='/memberDashboard/refund/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <ReFund />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/add-refund/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <AddReFund />
                    </div>
                </>
            } />

            <Route path='/memberDashboard/edit-refund/:id/:itemId' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <EditReFund />
                    </div>
                </>
            } />
        </Routes>
    )

}

export default ReFundRoute