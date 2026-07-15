import api from "./api";

// ==========================
// Record Play
// ==========================
export const recordPlay = async (songId) => {

    const response = await api.post("/plays", {
        song_id: songId,
    });

    return response.data;

};

// ==========================
// Recently Played
// ==========================
export const getRecentlyPlayed = async () => {

    const response = await api.get("/plays/recent");

    return response.data;

};