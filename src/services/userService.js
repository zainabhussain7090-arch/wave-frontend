import api from "./api";

// ==============================
// Profile
// ==============================

export const getProfile = () => {
    return api.get("/users/profile");
};

export const updateProfile = (data) => {
    return api.put("/users/profile/update", data);
};

// ==============================
// Users
// ==============================

export const getUsers = () => {
    return api.get("/users");
};

export const getUserById = (id) => {
    return api.get(`/users/${id}`);
};

export const updateUser = (id, data) => {
    return api.put(`/users/${id}`, data);
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`);
};

// ==============================
// Dashboard
// ==============================

export const getDashboardStats = () => {
    return api.get("/users/dashboard/stats");
};

export const getRoleStatistics = (role) => {
    return api.get(`/users/role-stats/${role}`);
};

export const getUsersByRole = (role) => {
    return api.get(`/users/role-users/${role}`);
};

// ==============================
// Bulk Actions
// ==============================

export const bulkDeleteUsers = (ids) => {
    return api.patch("/users/bulk-delete", { ids });
};

export const deactivateAccount = () => {
    return api.patch("/users/deactivate");
};

// ==============================
// Update User Status
// ==============================

export const updateUserStatus = async (userId, status) => {

    const response = await api.patch(
        `/users/${userId}/status`,
        { status }
    );

    return response.data;

};