import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Login from '../../pages/login/Login';

const LoginRoute = () => {
    return (
        <Routes>
            <Route path='/login' element={
                <>
                    <Login />
                </>
            } />
        </Routes>
    );
};

export default LoginRoute;