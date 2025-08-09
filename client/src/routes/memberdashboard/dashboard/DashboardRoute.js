import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from '../../../pages/memberDashboard/dashboard/Dashboard'
import Navbar from '../../../pages/layout/memberDashboard/Navbar'
import Sidebar from '../../../pages/layout/memberDashboard/Sidebar'

const dashboardRoute = () => {
    return (
        <Routes>
            <Route path='/memberDashboard/:id' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <Dashboard />
                    </div>
                </>
            } />
        </Routes>
    )
}

export default dashboardRoute