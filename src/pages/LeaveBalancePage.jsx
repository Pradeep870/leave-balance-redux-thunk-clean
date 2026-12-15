import React from "react";
import LeaveBalance from "../components/leave/LeaveBalance";
import LeaveApplicationForm from "../components/leave/LeaveApplicationForm";
import LeaveHistory from "../components/leave/LeaveHistory";

export default function LeaveBalancePage() {
  return (
    <main className="page-container">
      <header className="page-header">
        <p className="eyebrow">Employee Self Service</p>
        <h1>Leave Balance Dashboard</h1>
        <p>Practice project using React, Redux Toolkit, and Redux Thunk.</p>
      </header>

      <LeaveBalance />

      <div className="content-grid">
        <LeaveApplicationForm />
        <LeaveHistory />
      </div>
    </main>
  );
}
