import api from "./api";
// Get Logged In User Profile
export const getProfile = () => {
    return api.get("/users/profile");
};

export const deleteUser = async (id) => {

    return api.delete(`/users/${id}`);

};
// Update Profile
export const updateProfile = (data) => {
    return api.put("/users/profile", data);
};
// Get All Users
export const getUsers = () => {
    return api.get("/users");
};

// Get User By Id
export const getUserById = (id) => {
    return api.get(`/users/${id}`);
};

// Update User
export const updateUser = (id, data) => {
    return api.put(`/users/${id}`, data);
};

// Update User Status
export const updateUserStatus = (id, status) => {
    return api.patch(`/users/${id}/status`, { status });
};
export const getDashboardStats = () => {
    return api.get("/users/dashboard/stats");
};
// Delete User
export const getRoleStatistics = (role) => {
    return api.get(`/users/role-stats/${role}`);
};
export const getUsersByRole = (role) => {

    return api.get(`/users/role-users/${role}`);

};
export const bulkDeleteUsers = (ids) => {
    return api.patch("/users/bulk-delete", { ids });
};
export const deactivateAccount = () => {
    return api.patch("/users/deactivate");
};