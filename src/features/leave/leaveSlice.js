import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Simulated API call. Replace this with fetch/axios in a real project.
export const fetchLeaveBalance = createAsyncThunk(
  "leave/fetchLeaveBalance",
  async () => {
    await new Promise((resolve) => setTimeout(resolve, 700));

    return {
      casual: 12,
      sick: 10,
      earned: 15,
    };
  }
);

export const submitLeave = createAsyncThunk(
  "leave/submitLeave",
  async ({ leaveType, days, reason }, { getState, rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const available = getState().leave.balances[leaveType];

    if (days < 1 || !Number.isInteger(days)) {
      return rejectWithValue("Please enter a valid number of days.");
    }

    if (available < days) {
      return rejectWithValue("Insufficient leave balance.");
    }

    return {
      id: Date.now(),
      leaveType,
      days,
      reason,
      status: "Submitted",
    };
  }
);

const leaveSlice = createSlice({
  name: "leave",
  initialState: {
    balances: { casual: 0, sick: 0, earned: 0 },
    applications: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaveBalance.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchLeaveBalance.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.balances = action.payload;
      })
      .addCase(fetchLeaveBalance.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(submitLeave.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(submitLeave.fulfilled, (state, action) => {
        state.status = "succeeded";
        const { leaveType, days } = action.payload;
        state.balances[leaveType] -= days;
        state.applications.push(action.payload);
      })
      .addCase(submitLeave.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default leaveSlice.reducer;