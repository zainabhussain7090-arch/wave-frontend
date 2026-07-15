import api from "./api";

// ==============================
// Report Song
// ==============================
export const reportSong = async (data) => {

    const response = await api.post("/reports", data);

    return response.data;

};

// ==============================
// My Reports
// ==============================
export const getMyReports = async () => {

    const response = await api.get("/reports/my");

    return response.data;

};

// ==============================
// Moderator Pending Reports
// ==============================
export const getPendingReports = async () => {

    const response = await api.get("/reports/moderator");

    return response.data;

};

// ==============================
// Get All Reports
// ==============================
export const getReports = async () => {

    const response = await api.get("/reports");

    return response.data;

};

// ==============================
// Review Report
// ==============================
export const reviewReport = async (
    reportId,
    status
) => {

    const response = await api.put(
        `/reports/moderator/${reportId}`,
        {
            status,
        }
    );

    return response.data;

};