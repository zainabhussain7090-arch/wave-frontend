import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Card,
    CardContent,
    Typography,
    Grid,
    Button,
    Stack,
    Avatar,
    CircularProgress,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import PlaylistPlayRoundedIcon from "@mui/icons-material/PlaylistPlayRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

import { getFavorites } from "../../services/favoriteService";
import { getPlaylists } from "../../services/playlistService";
import { getRecentlyPlayed } from "../../services/playService";

function Library() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [favorites, setFavorites] = useState([]);

    const [playlists, setPlaylists] = useState([]);

    const [recentlyPlayed, setRecentlyPlayed] = useState([]);

    useEffect(() => {

        loadLibrary();

    }, []);

const loadLibrary = async () => {

    try {

        const favoriteResponse = await getFavorites();
        console.log("Favorites:", favoriteResponse);

        const playlistResponse = await getPlaylists();
        console.log("Playlists:", playlistResponse);

        const recentResponse = await getRecentlyPlayed();
        console.log("Recent:", recentResponse);

        setFavorites(favoriteResponse.data);
        setPlaylists(playlistResponse.data);
        setRecentlyPlayed(recentResponse.data);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};
    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                py={10}
            >

                <CircularProgress />

            </Box>

        );

    }
        return (

        <Box sx={{ p: 3 }}>

            <Typography
                variant="h4"
                fontWeight={700}
                gutterBottom
            >
                Your Library
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
            >
                Manage your music, playlists and listening history.
            </Typography>

            <Grid
                container
                spacing={3}
                mb={4}
            >

                <Grid item xs={12} md={4}>

                    <Card
                        sx={{
                            borderRadius: 3,
                            cursor: "pointer",
                            height: "100%",
                        }}
                        onClick={() =>
                            navigate("/favorites")
                        }
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <Avatar
                                    sx={{
                                        bgcolor: "error.main",
                                    }}
                                >
                                    <FavoriteRoundedIcon />
                                </Avatar>

                                <Box>

                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        Favorite Songs
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        {
                                            favorites.length
                                        }{" "}
                                        Songs
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid item xs={12} md={4}>

                    <Card
                        sx={{
                            borderRadius: 3,
                            cursor: "pointer",
                            height: "100%",
                        }}
                        onClick={() =>
                            navigate("/playlists")
                        }
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <Avatar
                                    sx={{
                                        bgcolor: "primary.main",
                                    }}
                                >
                                    <PlaylistPlayRoundedIcon />
                                </Avatar>

                                <Box>

                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        My Playlists
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        {
                                            playlists.length
                                        }{" "}
                                        Playlists
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

                <Grid item xs={12} md={4}>

                    <Card
                        sx={{
                            borderRadius: 3,
                            cursor: "pointer",
                            height: "100%",
                        }}
                    >

                        <CardContent>

                            <Stack
                                direction="row"
                                spacing={2}
                                alignItems="center"
                            >

                                <Avatar
                                    sx={{
                                        bgcolor: "success.main",
                                    }}
                                >
                                    <HistoryRoundedIcon />
                                </Avatar>

                                <Box>

                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                    >
                                        Recently Played
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        {
                                            recentlyPlayed.length
                                        }{" "}
                                        Songs
                                    </Typography>

                                </Box>

                            </Stack>

                        </CardContent>

                    </Card>

                </Grid>

            </Grid>

            <Typography
                variant="h5"
                fontWeight={700}
                mb={3}
            >
                Recently Played
            </Typography>

            {recentlyPlayed.length === 0 ? (

                <Typography
                    color="text.secondary"
                >
                    No songs played yet.
                </Typography>

            ) : (

                <Grid
                    container
                    spacing={3}
                >

                    {recentlyPlayed.map(
                        (play) => {

                            const song =
                                play.song;

                            return (

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                    lg={4}
                                    key={play.id}
                                >

                                    <Card
                                        sx={{
                                            borderRadius: 3,
                                        }}
                                    >

                                        <CardContent>

                                            <Stack
                                                direction="row"
                                                spacing={2}
                                                alignItems="center"
                                            >

                                                <Avatar>

                                                    <MusicNoteRoundedIcon />

                                                </Avatar>

                                                <Box
                                                    flex={1}
                                                >

                                                    <Typography
                                                        fontWeight={
                                                            700
                                                        }
                                                    >
                                                        {
                                                            song.title
                                                        }
                                                    </Typography>

                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                    >
                                                        {song
                                                            .artist
                                                            ?.stage_name ||
                                                            "Unknown Artist"}
                                                    </Typography>

                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        {new Date(
                                                            play.played_at
                                                        ).toLocaleString()}
                                                    </Typography>

                                                </Box>

                                            </Stack>

                                        </CardContent>

                                    </Card>

                                </Grid>

                            );

                        }
                    )}

                </Grid>

            )}

        </Box>

    );

}

export default Library;