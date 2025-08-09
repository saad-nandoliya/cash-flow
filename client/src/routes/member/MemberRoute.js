import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from '../../pages/layout/Navbar';
import Sidebar from '../../pages/layout/Sidebar';
import Member from '../../pages/member/Member';
import AddMember from '../../pages/member/AddMember';
import EditMember from '../../pages/member/EditMember';

const MemberRoute = () => {

    return (
        <Routes>
            <Route
                path="/member"
                element={
                    <>
                        <Navbar />
                        <div className="flex font-outfit">
                            <Sidebar />
                            <Member />
                        </div>
                    </>
                }
            />
            <Route
                path="/add-member"
                element={
                    <>
                        <Navbar />
                        <div className="flex font-outfit">
                            <Sidebar />
                            <AddMember />
                        </div>
                    </>
                }
            />
            <Route
                path="/edit-member/:id"
                element={
                    <>
                        <Navbar />
                        <div className="flex font-outfit">
                            <Sidebar />
                            <EditMember />
                        </div>
                    </>
                }
            />
        </Routes>
    );
};

export default MemberRoute;