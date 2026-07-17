import api from "./api";

// ==========================
// Get Artist Analytics
// ==========================

export const getArtistAnalytics = async () => {

    const response = await api.get("/analytics");

    return response.data;

};

// ==========================
// Get Artist Play History
// ==========================

export const getArtistPlayHistory = async () => {

    const response = await api.get("/analytics/play-history");

    return response.data;

};