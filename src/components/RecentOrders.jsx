import React from "react";

const orders = [
  { id: 1, name: "Ali", amount: 200 },
  { id: 2, name: "Sara", amount: 150 },
];

const RecentOrders = () => (
  <table>
    <thead>
      <tr>
        <th>ID</th><th>Name</th><th>Amount</th>
      </tr>
    </thead>
    <tbody>
      {orders.map(o => (
        <tr key={o.id}>
          <td>{o.id}</td>
          <td>{o.name}</td>
          <td>{o.amount}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default RecentOrders;