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

<Box
    sx={{
        p: {
            xs: 2,
            md: 3,
        },
    }}
>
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
        borderRadius: 5,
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

                                        <Box
                                            display="flex"
                                            alignItems="center"
                                            gap={2}
                                            mb={2}
                                        >

                                            {song.cover_image ? (

                                                <Avatar
src={
    song.cover_image
        ? `http://localhost:5000/${song.cover_image}`
        : `http://localhost:5000/${song.album?.cover_image}`
}
                                                sx={{
                                                        width: 70,
                                                        height: 70,
                                                    }}
                                                />

                                            ) : (

<Avatar
    sx={{
        width: 80,
        height: 80,
        bgcolor: "primary.main",
    }}
>
                                                    <MusicNoteRoundedIcon />

                                                </Avatar>

                                            )}

                                            <Box flex={1}>
<Typography
    variant="h6"
    fontWeight={700}
    noWrap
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
    height: 38,
}}
>
                                            <source
                                                src={`http://localhost:5000/${song.audio_path}`}
                                                type="audio/mpeg"
                                            />
                                        </audio>

                                        <Typography
variant="body2"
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