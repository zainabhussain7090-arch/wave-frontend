import api from "./api";

export const getAdmins = () => {
    return api.get("/admins");
};

export const createAdmin = (data) => {
    return api.post("/admins", data);
};

export const updateAdmin = (id, data) => {
    return api.put(`/admins/${id}`, data);
};

export const deleteAdmin = (id) => {
    return api.delete(`/admins/${id}`);
};