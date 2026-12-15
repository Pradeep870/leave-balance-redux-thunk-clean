import React from "react";

import { useSelector } from "react-redux";

export default function LeaveHistory() {
  const applications = useSelector((state) => state.leave.applications);

  return (
    <section className="card">
      <h2>Leave History</h2>

      {applications.length === 0 ? (
        <p className="muted">No leave applications yet.</p>
      ) : (
        applications.map((application) => (
          <div className="history-row" key={application.id}>
            <div>
              <strong>{application.leaveType} leave</strong>
              <p>{application.days} day(s)</p>
            </div>
            <span className="status">Submitted</span>
          </div>
        ))
      )}
    </section>
  );
}