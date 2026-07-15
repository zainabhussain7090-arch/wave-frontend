import api from "./api";

// ==============================
// Get Favorites
// ==============================
export const getFavorites = async () => {
    const response = await api.get("/favorites");
    return response.data;
};

// ==============================
// Add Favorite
// ==============================
export const addFavorite = async (songId) => {
    const response = await api.post("/favorites", {
        song_id: songId,
    });

    return response.data;
};

// ==============================
// Remove Favorite
// ==============================
export const removeFavorite = async (songId) => {
    const response = await api.delete(`/favorites/${songId}`);
    return response.data;
};