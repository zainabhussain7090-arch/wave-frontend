import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Box,
    Grid,
    Paper,
    Typography,
    Stack,
    CircularProgress,
} from "@mui/material";

import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import {
    getArtistAnalytics,
    getArtistPlayHistory,
} from "../../services/analyticsService";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

function Analytics() {

    const [loading, setLoading] = useState(true);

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
const navigate = useNavigate();
    const [chartData, setChartData] = useState([]);
useEffect(() => {
    fetchDashboard();
}, []);
const fetchDashboard = async () => {
    try {
        setLoading(true);

        const analyticsResponse = await getArtistAnalytics();
        setStats(analyticsResponse.data);

        const historyResponse = await getArtistPlayHistory();
        setChartData(historyResponse.data);

    } catch (error) {
        console.error(error);
    } finally {
        setLoading(false);
    }
};
const dashboardCard = {
    p: 3,
    minHeight: 130,
    borderRadius: 5,
background: "background.paper",
    border: "1px solid rgba(255,255,255,.08)",
    transition: "all .3s ease",

    "&:hover": {
transform: "translateY(-6px) scale(1.01)",
        boxShadow: "0 18px 35px rgba(0,0,0,.35)",
borderColor: "primary.main",
    },
};
if (loading) {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "70vh",
            }}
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
    variant="h3"
    fontWeight={700}
    color="text.primary"
    mb={0.5}
>
    Artist Analytics
</Typography>
        <Typography
            sx={{
                color: "#94A3B8",
                mb: 4,
            }}
        >
Track plays, likes, albums and song performance.
        </Typography>

        <Grid container spacing={3}>

            {/* ================= Row 1 ================= */}

            <Grid item xs={12} sm={6} md={3}>
                <Paper sx={dashboardCard}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Box>
                            <Typography
                                color="#94A3B8"
                                fontSize={12}
                            >
                                TOTAL SONGS
                            </Typography>

                            <Typography
                                variant="h3"
color="text.primary"
                                fontWeight={700}
                            >
                                {stats.totalSongs}
                            </Typography>
                        </Box>

                        <MusicNoteRoundedIcon
                            sx={{
                                fontSize: 42,
                                color: "#3B82F6",
                            }}
                        />
                    </Stack>
                </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Paper sx={dashboardCard}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Box>
                            <Typography
color="text.secondary"
fontSize={12}
                            >
                                TOTAL ALBUMS
                            </Typography>

                            <Typography
                                variant="h3"
                                color="white"
                                fontWeight={700}
                            >
                                {stats.totalAlbums}
                            </Typography>
                        </Box>

                        <AlbumRoundedIcon
                            sx={{
                                fontSize: 42,
                                color: "#22C55E",
                            }}
                        />
                    </Stack>
                </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Paper sx={dashboardCard}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Box>
                            <Typography
                                color="#94A3B8"
                                fontSize={12}
                            >
                                TOTAL PLAYS
                            </Typography>

                            <Typography
                                variant="h3"
                                color="white"
                                fontWeight={700}
                            >
                                {stats.totalPlays}
                            </Typography>
                        </Box>

                        <PlayCircleRoundedIcon
                            sx={{
                                fontSize: 42,
                                color: "#F59E0B",
                            }}
                        />
                    </Stack>
                </Paper>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <Paper sx={dashboardCard}>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                    >
                        <Box>
                            <Typography
                                color="#94A3B8"
                                fontSize={12}
                            >
                                TOTAL LIKES
                            </Typography>

                            <Typography
                                variant="h3"
                                color="white"
                                fontWeight={700}
                            >
                                {stats.totalLikes}
                            </Typography>
                        </Box>

                        <FavoriteRoundedIcon
                            sx={{
                                fontSize: 42,
                                color: "#EF4444",
                            }}
                        />
                    </Stack>
                </Paper>
            </Grid>
                        {/* ================= Row 2 ================= */}

            {/* Performance Overview */}

            <Grid item xs={12} lg={8}>

                <Paper
                    sx={{
                        ...dashboardCard,
                        minHeight: 430,
                    }}
                >

                    <Typography
                        variant="h6"
                        fontWeight={700}
                        color="white"
                        mb={3}
                    >
                        Performance Overview
                    </Typography>

                    <Box
                        sx={{
                            width: "100%",
                            height: 320,
                        }}
                    >

                        <ResponsiveContainer
                            width="100%"
                            height="100%"
                        >

                            <AreaChart data={chartData}>

                                <defs>

                                    <linearGradient
                                        id="playsGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >

                                        <stop
                                            offset="5%"
                                            stopColor="#6366F1"
                                            stopOpacity={0.8}
                                        />

                                        <stop
                                            offset="95%"
                                            stopColor="#6366F1"
                                            stopOpacity={0}
                                        />

                                    </linearGradient>

                                </defs>

                                <CartesianGrid
                                    stroke="#334155"
                                    strokeDasharray="3 3"
                                />

                                <XAxis
                                    dataKey="date"
                                    stroke="#94A3B8"
                                />

                                <YAxis
                                    stroke="#94A3B8"
                                />

                                <Tooltip
                                    contentStyle={{
background: "background.paper",
                                        border: "1px solid #334155",
                                        borderRadius: 10,
                                        color: "#fff",
                                    }}
                                />

                                <Area
                                    type="monotone"
                                    dataKey="plays"
                                    stroke="#6366F1"
                                    strokeWidth={3}
                                    fill="url(#playsGradient)"
                                />

                            </AreaChart>

                        </ResponsiveContainer>

                    </Box>

                </Paper>

            </Grid>

            {/* Top Performing Songs */}

            <Grid item xs={12} lg={4}>

                <Paper
                    sx={{
                        ...dashboardCard,
                        minHeight: 430,
                        p: 0,
                        overflow: "hidden",
                    }}
                >

                    <Box
                        sx={{
                            p: 3,
                            borderBottom: "1px solid rgba(255,255,255,.08)",
                        }}
                    >

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            color="white"
                        >
                            Top Performing Songs
                        </Typography>

                    </Box>

                    {

                        stats.topSongs.length === 0 ?

                            (

                                <Typography
                                    sx={{
                                        color: "#94A3B8",
                                        textAlign: "center",
                                        py: 6,
                                    }}
                                >
                                    No songs available
                                </Typography>

                            )

                            :

                            stats.topSongs.map((song, index) => (

                                <Box

                                    key={song.id}

                                    sx={{

                                        display: "flex",

                                        justifyContent: "space-between",

                                        alignItems: "center",

                                        px: 3,

                                        py: 2,

                                        borderBottom:
                                            "1px solid rgba(255,255,255,.06)",

                                        "&:hover": {

                                            bgcolor: "rgba(99,102,241,.08)",

                                            cursor: "pointer",

                                        },

                                    }}

                                >

                                    <Box>

                                        <Typography
                                            color="white"
                                            fontWeight={600}
                                        >
                                            #{index + 1} {song.title}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "#94A3B8",
                                                fontSize: 13,
                                            }}
                                        >
                                            {song.plays} Plays
                                        </Typography>

                                    </Box>

                                    <Typography
                                        sx={{
                                            color: "#22C55E",
                                            fontWeight: 700,
                                        }}
                                    >
                                        {song.likes} ❤
                                    </Typography>

                                </Box>

                            ))

                    }

                </Paper>

            </Grid>            {/* ================= Row 3 ================= */}

            {/* Most Played Song */}

            <Grid item xs={12} md={4}>

                <Paper
                    sx={{
                        ...dashboardCard,
                        minHeight: 260,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                    }}
                >

                    <PlayCircleRoundedIcon
                        sx={{
                            fontSize: 60,
                            color: "#6366F1",
                            mb: 2,
                        }}
                    />

                    <Typography
                        variant="overline"
                        sx={{
                            color: "#94A3B8",
                            letterSpacing: 2,
                        }}
                    >
                        MOST PLAYED SONG
                    </Typography>

                    <Typography
                        variant="h6"
                        color="white"
                        fontWeight={700}
                        mt={1}
                    >
                        {stats.mostPlayedSong?.title || "No Data"}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                            mt: 2,
                        }}
                    >
                        {stats.mostPlayedSong?.plays || 0} Plays
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                        }}
                    >
                        {stats.mostPlayedSong?.likes || 0} Likes
                    </Typography>

                </Paper>

            </Grid>

            {/* Most Liked Song */}

            <Grid item xs={12} md={4}>

                <Paper
                    sx={{
                        ...dashboardCard,
                        minHeight: 260,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        textAlign: "center",
                    }}
                >

                    <FavoriteRoundedIcon
                        sx={{
                            fontSize: 60,
                            color: "#EF4444",
                            mb: 2,
                        }}
                    />

                    <Typography
                        variant="overline"
                        sx={{
                            color: "#94A3B8",
                            letterSpacing: 2,
                        }}
                    >
                        MOST LIKED SONG
                    </Typography>

                    <Typography
                        variant="h6"
                        color="white"
                        fontWeight={700}
                        mt={1}
                    >
                        {stats.mostLikedSong?.title || "No Data"}
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                            mt: 2,
                        }}
                    >
                        {stats.mostLikedSong?.likes || 0} Likes
                    </Typography>

                    <Typography
                        sx={{
                            color: "#94A3B8",
                        }}
                    >
                        {stats.mostLikedSong?.plays || 0} Plays
                    </Typography>

                </Paper>

            </Grid>

            {/* Recent Activity */}

            <Grid item xs={12} md={4}>

                <Paper
                    sx={{
                        ...dashboardCard,
                        minHeight: 260,
                    }}
                >

                    <Typography
                        variant="h6"
                        color="white"
                        fontWeight={700}
                        mb={3}
                    >
                        Recent Activity
                    </Typography>

                    <Stack spacing={2}>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Typography color="#94A3B8">
                                Songs
                            </Typography>

                            <Typography color="white">
                                {stats.totalSongs}
                            </Typography>
                        </Stack>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Typography color="#94A3B8">
                                Albums
                            </Typography>

                            <Typography color="white">
                                {stats.totalAlbums}
                            </Typography>
                        </Stack>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Typography color="#94A3B8">
                                Plays
                            </Typography>

                            <Typography color="white">
                                {stats.totalPlays}
                            </Typography>
                        </Stack>

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Typography color="#94A3B8">
                                Likes
                            </Typography>

                            <Typography color="white">
                                {stats.totalLikes}
                            </Typography>
                        </Stack>

                    </Stack>

                </Paper>

            </Grid>

        </Grid>

    </Box>

);

}

export default Analytics;