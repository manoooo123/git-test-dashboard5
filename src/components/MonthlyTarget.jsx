import React from "react";

const completed = 40;
const total = 50;

// Safe calculation
const percentage = total > 0 ? (completed / total) * 100 : 0;

export default function MonthlyTarget() {
  return <p>Monthly Target: {percentage}%</p>;
}
