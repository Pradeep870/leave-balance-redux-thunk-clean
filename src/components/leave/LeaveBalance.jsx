import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaveBalance } from "../../features/leave/leaveSlice";

export default function LeaveBalance() {
  const dispatch = useDispatch();

  const { balances, status } = useSelector(
    (state) => state.leave
  );

  useEffect(() => {
    dispatch(fetchLeaveBalance());
  }, [dispatch]);

  return (
    <section className="card">
      <div className="section-heading">
        <h2>My Leave Balance</h2>
        {status === "loading" && <span>Loading...</span>}
      </div>

      <div className="balance-grid">
        {Object.entries(balances).map(([type, days]) => (
          <div className="balance-card" key={type}>
            <span>{type} leave</span>
            <strong>{days}</strong>
            <small>days available</small>
          </div>
        ))}
      </div>
    </section>
  );
}