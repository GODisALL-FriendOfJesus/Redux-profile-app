import { createSlice } from "@reduxjs/toolkit";

// 1. Define the default empty user values
const initialStateValue = { name: "", age: 0, email: "" };

// 2. Create the slice (combines state, reducers, and actions)
export const userSlice = createSlice({
  name: "user",
  initialState: { value: initialStateValue },
  reducers: {
    // Action 1: Overwrites state.value with the new user object passed in action.payload
    login: (state, action) => {
      state.value = action.payload;
    },
    // Action 2: Resets state.value back to the empty initial values
    logout: (state) => {
      state.value = initialStateValue;
    },
  },
});

// 3. Export the actions so components can dispatch them
export const { login, logout } = userSlice.actions;

// 4. Export the reducer so the store can register it
export default userSlice.reducer;