import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from '../../pages/layout/Navbar';
import Sidebar from '../../pages/layout/Sidebar';
import User from '../../pages/user/User';

const UserRoute = () => {
    return (
        <Routes>
            <Route path='/user' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <User />
                    </div>
                </>
            } />
        </Routes>
    );
};

export default UserRoute;