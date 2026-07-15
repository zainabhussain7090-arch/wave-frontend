import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },

    addUser: (state, action) => {
      state.users.push(action.payload);
    },

    updateUserState: (state, action) => {
      const index = state.users.findIndex(
        (user) => user.id === action.payload.id
      );

      if (index !== -1) {
        state.users[index] = action.payload;
      }
    },

    deleteUserState: (state, action) => {
      state.users = state.users.filter(
        (user) => user.id !== action.payload
      );
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    clearUsers: (state) => {
      state.users = [];
    },
  },
});

export const {
  setUsers,
  addUser,
  updateUserState,
  deleteUserState,
  setLoading,
  setError,
  clearUsers,
} = adminSlice.actions;

export default adminSlice.reducer;