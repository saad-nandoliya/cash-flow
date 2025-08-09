import React from 'react'
import Dashboard from '../../pages/dashboard/Dashboard'
import { Route, Routes } from 'react-router-dom'
import Navbar from '../../pages/layout/Navbar'
import Sidebar from '../../pages/layout/Sidebar'

const DashboardRoute = () => {
    return (
        <Routes>
            <Route path='/' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <Dashboard />
                    </div>
                </>
            } />
        </Routes>)
}

export default DashboardRoute