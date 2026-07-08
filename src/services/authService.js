import api from "./api";

// ======================
// REGISTER
// ======================
export const register = async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
};

// ======================
// LOGIN
// ======================
export const login = async (loginData) => {

    const response = await api.post("/auth/login", loginData);

    // Save JWT Token
    localStorage.setItem("token", response.data.token);

    // Save User Role
    localStorage.setItem("role", response.data.role);

    return response.data;
};

// ======================
// LOGOUT
// ======================
export const logout = async (email) => {

    const response = await api.post("/auth/logout", {
        email,
    });

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    return response.data;
};

// ======================
// FORGOT PASSWORD
// ======================
export const forgotPassword = async (email) => {

    const response = await api.post("/auth/forgot-password", {
        email,
    });

    return response.data;
};

// ======================
// RESET PASSWORD
// ======================
export const resetPassword = async (token, newPassword) => {

    const response = await api.post("/auth/reset-password", {
        token,
        newPassword,
    });

    return response.data;
};

// ======================
// CHANGE PASSWORD
// ======================
export const changePassword = async (data) => {

    const response = await api.post("/auth/change-password", data);

    return response.data;
};