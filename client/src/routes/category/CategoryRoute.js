import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from '../../pages/layout/Navbar';
import Sidebar from '../../pages/layout/Sidebar';
import Category from '../../pages/category/Category';

const CategoryRoute = () => {
    return (
        <Routes>
            <Route path='/category' element={
                <>
                    <Navbar />
                    <div className="flex font-outfit">
                        <Sidebar />
                        <Category />
                    </div>
                </>
            } />
        </Routes>
    );
};

export default CategoryRoute;