import { useEffect, useState } from "react";

import {
    Box,
    Typography,
    Card,
    CardContent,
    Grid,
    Avatar,
    CircularProgress,
} from "@mui/material";

import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";

import { getRecentlyPlayed } from "../../services/playService";

function History() {

    const [loading, setLoading] = useState(true);

    const [history, setHistory] = useState([]);

    useEffect(() => {

        fetchHistory();

    }, []);

    const fetchHistory = async () => {

        try {

            const response =
                await getRecentlyPlayed();

            setHistory(response.data);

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
                Listening History
            </Typography>

            <Typography
                color="text.secondary"
                sx={{ mb: 4 }}
            >
                Review your recently played songs.
            </Typography>

            {history.length === 0 ? (

                <Typography
                    color="text.secondary"
                >
                    No listening history found.
                </Typography>

            ) : (

                <Grid
                    container
                    spacing={3}
                >

                    {history.map((play) => {

                        const song = play.song;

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
                                        height: "100%",
                                    }}
                                >

                                    <CardContent>

                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                            mb={2}
                                        >

                                            {song.cover_image ? (

                                                <Avatar
                                                    src={`http://localhost:5000/${song.cover_image}`}
                                                    sx={{
                                                        width: 70,
                                                        height: 70,
                                                    }}
                                                />

                                            ) : (

                                                <Avatar
                                                    sx={{
                                                        width: 70,
                                                        height: 70,
                                                    }}
                                                >

                                                    <MusicNoteRoundedIcon />

                                                </Avatar>

                                            )}

                                            <Box flex={1}>

                                                <Typography
                                                    variant="h6"
                                                    fontWeight={700}
                                                >
                                                    {song.title}
                                                </Typography>

                                                <Typography
                                                    color="text.secondary"
                                                >
                                                    {song.artist?.stage_name ||
                                                        "Unknown Artist"}
                                                </Typography>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {song.album?.title ||
                                                        "Single"}
                                                </Typography>

                                            </Box>

                                        </Box>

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

                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            display="block"
                                            mt={2}
                                        >
                                            Played on{" "}
                                            {new Date(
                                                play.played_at
                                            ).toLocaleString()}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>

                        );

                    })}

                </Grid>

            )}

        </Box>

    );

}

export default History;