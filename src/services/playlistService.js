import api from "./api";

// ==========================
// Get My Playlists
// ==========================
export const getPlaylists = async () => {
    const response = await api.get("/playlists");
    return response.data;
};

// ==========================
// Create Playlist
// ==========================
export const createPlaylist = async (name) => {
    const response = await api.post("/playlists", {
        name,
    });

    return response.data;
};

// ==========================
// Get Playlist Details
// ==========================
export const getPlaylist = async (playlistId) => {
    const response = await api.get(
        `/playlists/${playlistId}`
    );

    return response.data;
};

// ==========================
// Add Song To Playlist
// ==========================
export const addSongToPlaylist = async (
    playlistId,
    songId
) => {
    const response = await api.post(
        `/playlists/${playlistId}/songs`,
        {
            song_id: songId,
        }
    );

    return response.data;
};

// ==========================
// Remove Song
// ==========================
export const removeSongFromPlaylist = async (
    playlistId,
    songId
) => {
    const response = await api.delete(
        `/playlists/${playlistId}/songs/${songId}`
    );

    return response.data;
};

// ==========================
// Delete Playlist
// ==========================
export const deletePlaylist = async (
    playlistId
) => {
    const response = await api.delete(
        `/playlists/${playlistId}`
    );

    return response.data;
};