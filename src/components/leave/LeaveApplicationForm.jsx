import React from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { submitLeave } from "../../features/leave/leaveSlice";

export default function LeaveApplicationForm() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.leave);

  const [leaveType, setLeaveType] = useState("casual");
  const [days, setDays] = useState("1");
  const [reason, setReason] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(
      submitLeave({
        leaveType,
        days: Number(days),
        reason,
      })
    );

    setReason("");
  };

  return (
    <section className="card">
      <h2>Apply for Leave</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Leave type
          <select
            value={leaveType}
            onChange={(event) => setLeaveType(event.target.value)}
          >
            <option value="casual">Casual Leave</option>
            <option value="sick">Sick Leave</option>
            <option value="earned">Earned Leave</option>
          </select>
        </label>

        <label>
          Number of days
          <input
            type="number"
            min="1"
            value={days}
            onChange={(event) => setDays(event.target.value)}
          />
        </label>

        <label>
          Reason
          <input
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Optional reason"
          />
        </label>

        <button disabled={status === "loading"} type="submit">
          {status === "loading" ? "Submitting..." : "Submit Leave"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
    </section>
  );
}