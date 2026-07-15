import api from "./api";

// ==========================
// Get Artist Analytics
// ==========================
export const getArtistAnalytics = async () => {

    const response = await api.get("/analytics");

    return response.data;

};