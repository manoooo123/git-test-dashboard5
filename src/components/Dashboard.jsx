import React from "react";
import RecentOrders from "./RecentOrders";
import MonthlyTarget from "./MonthlyTarget";
import NotificationDropdown from "./NotificationDropdown";



const Dashboard = () => (
  <div>
    <h2>Dashboard</h2>
    <NotificationDropdown />
    <RecentOrders />
    <MonthlyTarget />
  </div>
);

export default Dashboard;
