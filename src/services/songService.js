import api from "./api";

// Get All Songs
export const getSongs = async () => {
    const response = await api.get("/songs");
    return response.data;
};

// Get Song By ID
export const getSongById = async (id) => {
    const response = await api.get(`/songs/${id}`);
    return response.data;
};

// Upload Song
export const uploadSong = async (formData) => {
    const response = await api.post("/songs", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Update Song
export const updateSong = async (id, formData) => {
    const response = await api.put(`/songs/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

// Delete Song
export const deleteSong = async (id) => {
    const response = await api.delete(`/songs/${id}`);
    return response.data;
};
// Get My Songs
export const getMySongs = async () => {
    const response = await api.get("/songs/my");
    return response.data;
};
export const getPublishedSongs = async () => {
    const response = await api.get("/songs/published");
    return response.data;
};
// Update Song Status
export const updateSongStatus = async (id, status) => {
    const response = await api.patch(`/songs/${id}/status`, {
        status,
    });

    return response.data;
};