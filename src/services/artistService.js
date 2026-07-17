import api from "./api";

export const getPublicArtists = () => {
    return api.get("/public/artists");
};

export const getPublicArtistById = (id) => {
    return api.get(`/public/artists/${id}`);
};

// Admin APIs
export const getArtists = () => {
    return api.get("/artist-profiles");
};

export const getArtistById = (id) => {
    return api.get(`/artist-profiles/${id}`);
};