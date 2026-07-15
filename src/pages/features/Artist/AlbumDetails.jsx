import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
    Box,
    Typography,
    Card,
    CardMedia,
    Grid,
    Paper,
    TextField,
    Chip,
    CircularProgress,
    Divider,
    InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AlbumIcon from "@mui/icons-material/Album";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import PersonIcon from "@mui/icons-material/Person";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { getAlbumById } from "../../../services/albumService";

function AlbumDetails() {

    const { id } = useParams();

    const [album, setAlbum] = useState(null);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchAlbum();
    }, [id]);

    const fetchAlbum = async () => {
        try {
            setLoading(true);

            const response = await getAlbumById(id);

            setAlbum(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const formatDuration = (seconds) => {

        if (!seconds) return "--";

        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;

        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const totalDuration = useMemo(() => {

        if (!album?.songs) return 0;

        return album.songs.reduce(
            (sum, song) => sum + (song.duration || 0),
            0
        );

    }, [album]);

    const filteredSongs = useMemo(() => {

        if (!album?.songs) return [];

        return album.songs.filter((song) =>
            song.title.toLowerCase().includes(search.toLowerCase())
        );

    }, [album, search]);

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
            >
                <CircularProgress />
            </Box>
        );
    }

    if (!album) {
        return (
            <Typography variant="h5">
                Album not found.
            </Typography>
        );
    }

    return (

        <Box p={3}>

            <Paper
                elevation={4}
                sx={{
                    p: 4,
                    borderRadius: 4,
                    mb: 4,
                    background:
                        "linear-gradient(135deg,#222,#111)",
                    color: "white",
                }}
            >

                <Grid
                    container
                    spacing={4}
                    alignItems="center"
                >

                    <Grid item xs={12} md={4} lg={3}>

                        <Card
                            sx={{
                                borderRadius: 4,
                                overflow: "hidden",
                            }}
                        >

                            <CardMedia
                                component="img"
                                image={
                                    album.cover_image
                                        ? `http://localhost:5000/${album.cover_image}`
                                        : "/default-cover.png"
                                }
                                height="320"
                            />

                        </Card>

                    </Grid>

                    <Grid item xs={12} md={8} lg={9}>

                        <Chip
                            icon={<AlbumIcon />}
                            label="Album"
                            sx={{
                                mb: 2,
                                bgcolor: "#1DB954",
                                color: "white",
                            }}
                        />

                        <Typography
                            variant="h3"
                            fontWeight={700}
                            gutterBottom
                        >
                            {album.title}
                        </Typography>

                        <Typography
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={1}
                        >
                            <PersonIcon fontSize="small" />
                            {album.artist?.stage_name}
                        </Typography>

                        <Divider
                            sx={{
                                my: 3,
                                bgcolor: "rgba(255,255,255,.2)",
                            }}
                        />

                        <Grid container spacing={3}>

                            <Grid item xs={6} md={3}>

                                <Paper
                                    sx={{
                                        p: 2,
                                        textAlign: "center",
                                        borderRadius: 3,
                                    }}
                                >

                                    <MusicNoteIcon
                                        color="primary"
                                        sx={{ fontSize: 35 }}
                                    />

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {album.songs?.length || 0}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        Songs
                                    </Typography>

                                </Paper>

                            </Grid>

                            <Grid item xs={6} md={3}>

                                <Paper
                                    sx={{
                                        p: 2,
                                        textAlign: "center",
                                        borderRadius: 3,
                                    }}
                                >

                                    <AccessTimeIcon
                                        color="primary"
                                        sx={{ fontSize: 35 }}
                                    />

                                    <Typography
                                        variant="h5"
                                        fontWeight={700}
                                    >
                                        {formatDuration(totalDuration)}
                                    </Typography>

                                    <Typography
                                        color="text.secondary"
                                    >
                                        Total Duration
                                    </Typography>

                                </Paper>

                            </Grid>

                        </Grid>

                    </Grid>

                </Grid>

            </Paper>

            <TextField
                fullWidth
                placeholder="Search songs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                sx={{ mb: 3 }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
            />
                        <Paper
                elevation={2}
                sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                }}
            >

                <Box
                    display="grid"
                    gridTemplateColumns="70px 1.8fr 120px 160px 120px"
                    gap={2}
                    px={3}
                    py={2}
                    bgcolor="#f5f5f5"
                    fontWeight={700}
                >
                    <Typography>#</Typography>
                    <Typography>Song</Typography>
                    <Typography>Duration</Typography>
                    <Typography>Status</Typography>
                    <Typography>Preview</Typography>
                </Box>

                <Divider />

                {filteredSongs.length === 0 ? (

                    <Box
                        py={8}
                        textAlign="center"
                    >
                        <MusicNoteIcon
                            sx={{
                                fontSize: 70,
                                color: "text.secondary",
                                mb: 2,
                            }}
                        />

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            No songs found
                        </Typography>

                        <Typography
                            color="text.secondary"
                        >
                            This album doesn't contain any matching songs.
                        </Typography>

                    </Box>

                ) : (

                    filteredSongs.map((song, index) => (

                        <Box
                            key={song.id}
                            display="grid"
                            gridTemplateColumns="70px 1.8fr 120px 160px 120px"
                            gap={2}
                            alignItems="center"
                            px={3}
                            py={2}
                            sx={{
                                transition: ".2s",
                                "&:hover": {
                                    bgcolor: "#fafafa",
                                },
                            }}
                        >

                            <Typography
                                fontWeight={600}
                            >
                                {index + 1}
                            </Typography>

                            <Box>

                                <Typography
                                    fontWeight={600}
                                >
                                    {song.title}
                                </Typography>

                                {song.description && (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        noWrap
                                    >
                                        {song.description}
                                    </Typography>
                                )}

                            </Box>

                            <Typography>
                                {formatDuration(song.duration)}
                            </Typography>

                            <Chip
                                label={song.status}
                                color={
                                    song.status === "Published"
                                        ? "success"
                                        : song.status === "Draft"
                                        ? "warning"
                                        : "default"
                                }
                                size="small"
                            />

                            <audio
                                controls
                                preload="none"
                                style={{
                                    width: "100%",
                                    maxWidth: 140,
                                }}
                            >
                                <source
                                    src={`http://localhost:5000/${song.audio_path}`}
                                />
                            </audio>

                        </Box>

                    ))

                )}

            </Paper>

        </Box>

    );
}

export default AlbumDetails;