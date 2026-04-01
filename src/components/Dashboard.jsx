import React from "react";
import RecentOrders from "./RecentOrders";
import MonthlyTarget from "./MonthlyTarget";
import NotificationDropdown from "./NotificationDropdown";

const Dashboard = () => (
  <div>
    <header>
      <h1>Dashboard</h1>
      <NotificationDropdown />
    </header>

    <div className="cards">
      <MonthlyTarget />
    </div>

    <div className="orders">
      <RecentOrders />
    </div>
  </div>
);

export default Dashboard;