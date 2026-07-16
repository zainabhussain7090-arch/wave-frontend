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

        const playlistResponse = await getPlaylists();

        const recentResponse = await getRecentlyPlayed();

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
borderRadius: 5,
cursor: "pointer",
height: "100%",
border: "1px solid",
borderColor: "divider",
boxShadow: 0,
transition: ".25s",

"&:hover": {
    transform: "translateY(-6px)",
    borderColor: "primary.main",
    boxShadow: 8,
},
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
                                        width: 56,
height: 56,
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
borderRadius: 5,
cursor: "pointer",
height: "100%",
border: "1px solid",
borderColor: "divider",
boxShadow: 0,
transition: ".25s",

"&:hover": {
    transform: "translateY(-6px)",
    borderColor: "primary.main",
    boxShadow: 8,
},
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
                                        width: 56,
height: 56,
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
        borderRadius: 5,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: 0,

        "&:hover": {
            boxShadow: 8,
            transform: "translateY(-4px)",
        },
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
                                        width: 56,
height: 56,
                                    }}
                                >
                                    <HistoryRoundedIcon />
                                </Avatar>

                                <Box>

                                    <Typography
                                        variant="h6"
fontWeight={700}
noWrap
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
                variant="h4"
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
borderRadius: 5,
cursor: "pointer",
height: "100%",
border: "1px solid",
borderColor: "divider",
boxShadow: 0,
transition: ".25s",

"&:hover": {
    transform: "translateY(-6px)",
    borderColor: "primary.main",
    boxShadow: 8,
},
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
        bgcolor: "primary.main",
        width: 56,
        height: 56,
    }}
>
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
variant="body2"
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