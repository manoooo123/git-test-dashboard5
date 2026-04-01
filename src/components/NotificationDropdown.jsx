import React from "react";

const notifications = [
  { id: 1, text: "New order received" },
  { id: 2, text: "Server rebooted" },
];

const NotificationDropdown = () => (
  <div>
    <button>🔔 Notifications</button>
    <ul>
      {notifications.map(n => <li key={n.id}>{n.text}</li>)}
    </ul>
  </div>
);

export default NotificationDropdown;