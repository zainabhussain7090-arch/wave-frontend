import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    accessToken: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
          console.log("Login Success Action Payload:", action.payload);
            state.user = action.payload.user;
            state.accessToken = action.payload.accessToken;
            state.isAuthenticated = true;
        },

        logoutSuccess: (state) => {
            state.user = null;
            state.accessToken = null;
            state.isAuthenticated = false;
        },

        updateUser: (state, action) => {
            state.user = {
                ...state.user,
                ...action.payload,
            };
        },
    },
});

export const {
    loginSuccess,
    logoutSuccess,
    updateUser,
} = authSlice.actions;

export default authSlice.reducer;