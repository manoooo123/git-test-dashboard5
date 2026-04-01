import React from "react";
import RecentOrders from "./RecentOrders";
import MonthlyTarget from "./MonthlyTarget";
import NotificationDropdown from "./NotificationDropdown";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <NotificationDropdown />
      <RecentOrders />
      <MonthlyTarget />
    </div>
  );
}
