import { useEffect, useState } from "react";

import {
    Grid,
    Paper,
    Typography,
    Box,
    Stack,
    CircularProgress,
} from "@mui/material";

import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import EmojiEventsRoundedIcon from "@mui/icons-material/EmojiEventsRounded";

import { getArtistAnalytics } from "../../services/analyticsService";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from "recharts";

function Analytics() {

    const [stats, setStats] = useState({
        totalSongs: 0,
        totalAlbums: 0,
        totalPlays: 0,
        totalLikes: 0,
        publishedSongs: 0,
        mostPlayedSong: null,
        mostLikedSong: null,
        topSongs: [],
    });

    const [loading, setLoading] = useState(true);

    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {

        try {

            setLoading(true);

            const response = await getArtistAnalytics();

            setStats(response.data);

            setChartData(
                response.data.topSongs.map((song) => ({
                    name: song.title,
                    value: Number(song.plays),
                }))
            );

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const COLORS = [
        "#4caf50",
        "#ff9800",
        "#2196f3",
        "#9c27b0",
        "#ef4444",
    ];

    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="60vh"
            >

                <CircularProgress />

            </Box>

        );

    }
    return (

    <Box>

        <Typography
            variant="h4"
            fontWeight={700}
            mb={1}
        >
            Analytics Dashboard
        </Typography>

        <Typography
            color="text.secondary"
            mb={4}
        >
            Track the performance of your music on Wave.
        </Typography>

        <Grid
            container
            spacing={3}
        >

            {/* Total Songs */}

            <Grid
                item
                xs={12}
                sm={6}
                md={3}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Box>

                            <Typography color="text.secondary">
                                Total Songs
                            </Typography>

                            <Typography
                                variant="h4"
                                fontWeight={700}
                            >
                                {stats.totalSongs}
                            </Typography>

                        </Box>

                        <MusicNoteRoundedIcon
                            color="primary"
                            sx={{ fontSize: 42 }}
                        />

                    </Stack>

                </Paper>

            </Grid>

            {/* Albums */}

            <Grid
                item
                xs={12}
                sm={6}
                md={3}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Box>

                            <Typography color="text.secondary">
                                Albums
                            </Typography>

                            <Typography
                                variant="h4"
                                fontWeight={700}
                            >
                                {stats.totalAlbums}
                            </Typography>

                        </Box>

                        <AlbumRoundedIcon
                            color="success"
                            sx={{ fontSize: 42 }}
                        />

                    </Stack>

                </Paper>

            </Grid>

            {/* Plays */}

            <Grid
                item
                xs={12}
                sm={6}
                md={3}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Box>

                            <Typography color="text.secondary">
                                Total Plays
                            </Typography>

                            <Typography
                                variant="h4"
                                fontWeight={700}
                            >
                                {stats.totalPlays}
                            </Typography>

                        </Box>

                        <PlayCircleRoundedIcon
                            color="warning"
                            sx={{ fontSize: 42 }}
                        />

                    </Stack>

                </Paper>

            </Grid>

            {/* Likes */}

            <Grid
                item
                xs={12}
                sm={6}
                md={3}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                    }}
                >

                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >

                        <Box>

                            <Typography color="text.secondary">
                                Total Likes
                            </Typography>

                            <Typography
                                variant="h4"
                                fontWeight={700}
                            >
                                {stats.totalLikes}
                            </Typography>

                        </Box>

                        <FavoriteRoundedIcon
                            sx={{
                                fontSize: 42,
                                color: "#ef4444",
                            }}
                        />

                    </Stack>

                </Paper>

            </Grid>

            {/* Most Played */}

            <Grid
                item
                xs={12}
                md={6}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        height: "100%",
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <EmojiEventsRoundedIcon
                            sx={{
                                fontSize: 45,
                                color: "#facc15",
                            }}
                        />

                        <Box>

                            <Typography
                                color="text.secondary"
                            >
                                Most Played Song
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                {stats.mostPlayedSong?.title || "No Data"}
                            </Typography>

                            <Typography color="text.secondary">
                                ▶ {stats.mostPlayedSong?.plays || 0} Plays
                            </Typography>

                            <Typography color="text.secondary">
                                ❤ {stats.mostPlayedSong?.likes || 0} Likes
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>

            </Grid>

            {/* Most Liked */}

            <Grid
                item
                xs={12}
                md={6}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        height: "100%",
                    }}
                >

                    <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                    >

                        <FavoriteRoundedIcon
                            sx={{
                                fontSize: 45,
                                color: "#ef4444",
                            }}
                        />

                        <Box>

                            <Typography
                                color="text.secondary"
                            >
                                Most Liked Song
                            </Typography>

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                {stats.mostLikedSong?.title || "No Data"}
                            </Typography>

                            <Typography color="text.secondary">
                                ❤ {stats.mostLikedSong?.likes || 0} Likes
                            </Typography>

                            <Typography color="text.secondary">
                                ▶ {stats.mostLikedSong?.plays || 0} Plays
                            </Typography>

                        </Box>

                    </Stack>

                </Paper>

            </Grid>
                        {/* Top Performing Songs */}

            <Grid
                item
                xs={12}
            >

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 3,
                    }}
                >

                    <Typography
                        variant="h6"
                        fontWeight={700}
                        mb={1}
                    >
                        Top Performing Songs
                    </Typography>

                    <Typography
                        color="text.secondary"
                        mb={3}
                    >
                        Distribution of total plays across your most popular songs.
                    </Typography>

                    <ResponsiveContainer
                        width="100%"
                        height={400}
                    >

                        <PieChart>

                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={140}
                                label
                            >

                                {chartData.map((entry, index) => (

                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index % COLORS.length]}
                                    />

                                ))}

                            </Pie>

                            <Tooltip />

                            <Legend />

                        </PieChart>

                    </ResponsiveContainer>

                </Paper>

            </Grid>

        </Grid>

    </Box>

);

}

export default Analytics;