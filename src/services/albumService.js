import api from "./api";

// Get All Albums
export const getAlbums = async () => {
    const response = await api.get("/albums");
    return response.data;
};

// Get Album By ID
export const getAlbumById = async (id) => {
    const response = await api.get(`/albums/${id}`);
    return response.data;
};

// Create Album
export const createAlbum = async (data) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("description", data.description || "");
    formData.append("release_date", data.release_date || "");
    formData.append("artist_id", data.artist_id);

    if (data.cover_image) {
        formData.append("cover_image", data.cover_image);
    }

    const response = await api.post(
        "/albums",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};
// Update Album
export const updateAlbum = async (id, data) => {
    const response = await api.put(`/albums/${id}`, data);
    return response.data;
};

// Delete Album
export const deleteAlbum = async (id) => {
    const response = await api.delete(`/albums/${id}`);
    return response.data;
};
export const publishAlbum = (id) =>
    api.patch(`/albums/${id}/publish`);

export const archiveAlbum = (id) =>
    api.patch(`/albums/${id}/archive`);