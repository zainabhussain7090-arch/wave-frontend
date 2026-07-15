import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    Box,
    Typography,
    Card,
    CardContent,
    CardMedia,
    Grid,
    Button,
    Avatar,
    CircularProgress,
} from "@mui/material";

import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";

import {
    getPlaylist,
    removeSongFromPlaylist,
} from "../../services/playlistService";

function PlaylistDetails() {

    const { id } = useParams();

    const [playlist, setPlaylist] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchPlaylist();

    }, [id]);

    const fetchPlaylist = async () => {

        try {

            const response = await getPlaylist(id);

            setPlaylist(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const removeSong = async (songId) => {

        try {

            await removeSongFromPlaylist(
                id,
                songId
            );

            setPlaylist((prev) => ({
                ...prev,
                playlistSongs:
                    prev.playlistSongs.filter(
                        (item) =>
                            item.song.id !== songId
                    ),
            }));

        } catch (error) {

            console.error(error);

        }

    };

    const formatDuration = (seconds) => {

        if (!seconds) return "0:00";

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds =
            seconds % 60;

        return `${minutes}:${remainingSeconds
            .toString()
            .padStart(2, "0")}`;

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
                {playlist.name}
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
            >
                {playlist.playlistSongs.length} Songs
            </Typography>

            {playlist.playlistSongs.length === 0 ? (

                <Box
                    textAlign="center"
                    py={10}
                >

                    <Typography
                        variant="h6"
                    >
                        This playlist is empty.
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Add songs from Discover Music.
                    </Typography>

                </Box>

            ) : (

                <Grid
                    container
                    spacing={3}
                >

                    {playlist.playlistSongs.map(
                        (item) => {

                            const song =
                                item.song;

                            return (

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                    lg={4}
                                    key={song.id}
                                >

                                    <Card
                                        sx={{
                                            borderRadius: 3,
                                            height: "100%",
                                        }}
                                    >

                                        {song.cover_image ? (

                                            <CardMedia
                                                component="img"
                                                height="220"
                                                image={`http://localhost:5000/${song.cover_image}`}
                                                alt={
                                                    song.title
                                                }
                                            />

                                        ) : (

                                            <Box
                                                display="flex"
                                                justifyContent="center"
                                                alignItems="center"
                                                height={
                                                    220
                                                }
                                            >

                                                <Avatar
                                                    sx={{
                                                        width: 80,
                                                        height: 80,
                                                    }}
                                                >

                                                    <MusicNoteRoundedIcon />

                                                </Avatar>

                                            </Box>

                                        )}

                                        <CardContent>

                                            <Typography
                                                variant="h6"
                                                fontWeight={
                                                    700
                                                }
                                            >
                                                {
                                                    song.title
                                                }
                                            </Typography>

                                            <Typography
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
                                                sx={{
                                                    mt: 1,
                                                }}
                                            >
                                                Album:{" "}
                                                {song
                                                    .album
                                                    ?.title ||
                                                    "Single"}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    mt: 1,
                                                    mb: 2,
                                                }}
                                            >
                                                Duration:{" "}
                                                {formatDuration(
                                                    song.duration
                                                )}
                                            </Typography>

                                            <audio
                                                controls
                                                preload="none"
                                                style={{
                                                    width: "100%",
                                                }}
                                            >
                                                <source
                                                    src={`http://localhost:5000/${song.audio_path}`}
                                                    type="audio/mpeg"
                                                />
                                            </audio>

                                            <Button
                                                fullWidth
                                                color="error"
                                                variant="outlined"
                                                sx={{
                                                    mt: 2,
                                                }}
                                                startIcon={
                                                    <DeleteRoundedIcon />
                                                }
                                                onClick={() =>
                                                    removeSong(
                                                        song.id
                                                    )
                                                }
                                            >
                                                Remove Song
                                            </Button>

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

export default PlaylistDetails;