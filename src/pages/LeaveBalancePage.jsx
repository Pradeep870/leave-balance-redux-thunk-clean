import React from "react";
import LeaveBalance from "../components/leave/LeaveBalance";
import LeaveApplicationForm from "../components/leave/LeaveApplicationForm";
import LeaveHistory from "../components/leave/LeaveHistory";

export default function LeaveBalancePage() {
  return (
    <main className="page-container">
      <header className="page-header">
        <p className="eyebrow">Employee Self Service</p>
        <h1>Leave Balance Portal</h1>
<<<<<<< HEAD
       <p>Employee Leave Balance and Application Portal.</p>
=======
        <p>Track your remaining leaves and submit requests online.</p>
>>>>>>> 9322135d63d4f088941cd229aa6654d72edd1406
      </header>

      <LeaveBalance />

      <div className="content-grid">
        <LeaveApplicationForm />
        <LeaveHistory />
      </div>
    </main>
  );
}
