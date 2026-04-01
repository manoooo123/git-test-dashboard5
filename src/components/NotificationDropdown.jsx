import React, { useState } from "react";

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>Toggle Notifications</button>
      {open && <div>Notifications List</div>}
    </div>
  );
}
