import React from "react";
import CategoryRoute from "./category/CategoryRoute";
import DashboardRoute from "./dashboard/DashboardRoute";
import MemberRoute from "./member/MemberRoute";
import UserRoute from "./user/UserRoute";
import LoginRoute from "./login/LoginRoute";

const Index = () => {
    return (
        <div>
            <DashboardRoute />
            <CategoryRoute />
            <MemberRoute />
            <UserRoute />
            <LoginRoute />
        </div>
    );
};

export default Index;
