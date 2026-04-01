import React from "react";

const orders = [
  { customerName: "Ali", item: "Laptop" },
  { customerName: "Sara", item: "Phone" }
];

export default function RecentOrders() {
  return (
    <ul>
      {orders.map((order, index) => (
        <li key={index}>
          {order.customerName} - {order.item}
        </li>
      ))}
    </ul>
  );
}
