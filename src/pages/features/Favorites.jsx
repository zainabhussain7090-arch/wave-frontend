import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import {
    Box,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Button,
    TextField,
    InputAdornment,
    Stack,
    Chip,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import {
    getFavorites,
    removeFavorite,
} from "../../services/favoriteService";

import {
    reportSong,
} from "../../services/reportService";
function Favorites() {

    const [search, setSearch] = useState("");
const [favorites, setFavorites] = useState([]);
const [loading, setLoading] = useState(true);
const [reportOpen, setReportOpen] = useState(false);

const [selectedSong, setSelectedSong] = useState(null);

const [reason, setReason] = useState("Spam");

const [description, setDescription] = useState("");
useEffect(() => {
    fetchFavorites();
}, []);

const fetchFavorites = async () => {
    try {
        const response = await getFavorites();
        setFavorites(response.data);
    } catch (error) {
        console.error("Error fetching favorites:", error);
    } finally {
        setLoading(false);
    }
};

const formatDuration = (seconds) => {
    if (!seconds) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
};

const handleRemoveFavorite = async (songId) => {

    try {

        await removeFavorite(songId);

        setFavorites((prev) =>
            prev.filter(
                (favorite) =>
                    favorite.song_id !== songId
            )
        );

        toast.success("Removed from favorites.");

    } catch (error) {

        toast.error(
            error.response?.data?.message ||
            "Failed to remove favorite."
        );

    }

};
const openReportDialog = (song) => {

    setSelectedSong(song);

    setReason("Spam");

    setDescription("");

    setReportOpen(true);

};
const submitReport = async () => {

    try {

        await reportSong({

            song_id: selectedSong.id,

            reason,

            description,

        });

        toast.success("Song reported successfully.");

        setReportOpen(false);

    } catch (error) {

        toast.error(
            error.response?.data?.message ||
            "Failed to report song."
        );

    }

};
const filteredSongs = useMemo(() => {
    return favorites.filter((favorite) => {
        const keyword = search.toLowerCase();

        return (
            favorite.song.title
                .toLowerCase()
                .includes(keyword) ||
            favorite.song.artist?.stage_name
                ?.toLowerCase()
                .includes(keyword) ||
            favorite.song.album?.title
                ?.toLowerCase()
                .includes(keyword)
        );
    });
}, [favorites, search]);


    return (

        <Box sx={{ p: 3 }}>

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
                flexWrap="wrap"
                gap={2}
            >

                <Box>

                    <Typography
                        variant="h4"
                        fontWeight={700}
                    >
                        Favorite Songs
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Listen to the songs you love.
                    </Typography>

                </Box>

                <Chip
                    icon={<FavoriteRoundedIcon />}
                    color="error"
                    label={`${favorites.length} Favorites`}
                />

            </Stack>

            <TextField
                fullWidth
                placeholder="Search favorite songs..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
                sx={{ mb: 3 }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
            />

<Grid container spacing={3}>
    {filteredSongs.length === 0 ? (
        <Grid item xs={12}>
            <Box py={8} textAlign="center">
                <Typography variant="h6">
                    No favorite songs found.
                </Typography>

                <Typography color="text.secondary">
                    Add songs to your favorites to see them here.
                </Typography>
            </Box>
        </Grid>
    ) : (
        filteredSongs.map((favorite) => {
            const song = favorite.song;

            return (
                <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    lg={3}
                    key={favorite.id}
                >
                    <Card
                        sx={{
                            height: "100%",
                            borderRadius: 3,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {song.cover_image ? (
                            <CardMedia
                                component="img"
                                height="220"
                                image={`http://localhost:5000/${song.cover_image}`}
                                alt={song.title}
                            />
                        ) : (
                            <Box
                                display="flex"
                                justifyContent="center"
                                alignItems="center"
                                height={220}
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

                        <CardContent
                            sx={{
                                flexGrow: 1,
                            }}
                        >
                            <Typography
                                variant="h6"
                                fontWeight={700}
                                noWrap
                            >
                                {song.title}
                            </Typography>

                            <Typography color="text.secondary">
                                {song.artist?.stage_name ||
                                    "Unknown Artist"}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                mt={1}
                            >
                                Album:{" "}
                                {song.album?.title ||
                                    "Single"}
                            </Typography>

                            <Typography
                                variant="body2"
                                mt={1}
                            >
                                Duration:{" "}
                                {formatDuration(
                                    song.duration
                                )}
                            </Typography>

                            <Box mt={2}>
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

                                    Your browser does not support the audio element.
                                </audio>
                            </Box>
                        </CardContent>
<CardActions
    sx={{
        p: 2,
        pt: 0,
        display: "flex",
        gap: 1,
    }}
>

    <Button
        fullWidth
        variant="contained"
        color="warning"
        onClick={() =>
            openReportDialog(song)
        }
    >
        Report
    </Button>
                            <Button
                                fullWidth
                                variant="outlined"
                                color="error"
                                startIcon={
                                    <DeleteRoundedIcon />
                                }
                                onClick={() =>
                                    handleRemoveFavorite(
                                        song.id
                                    )
                                }
                            >
                                Remove
                            </Button>
                        </CardActions>
                    </Card>
                </Grid>
            );
        })
    )}
</Grid>
<Dialog
    open={reportOpen}
    onClose={() => setReportOpen(false)}
    fullWidth
    maxWidth="sm"
>
    <DialogTitle>
        Report Song
    </DialogTitle>

    <DialogContent>

        <TextField
            select
            fullWidth
            label="Reason"
            value={reason}
            onChange={(e) =>
                setReason(e.target.value)
            }
            margin="normal"
        >
            <MenuItem value="Spam">
                Spam
            </MenuItem>

            <MenuItem value="Wrong Metadata">
                Wrong Metadata
            </MenuItem>

            <MenuItem value="Copyright">
                Copyright
            </MenuItem>

            <MenuItem value="Offensive">
                Offensive
            </MenuItem>

            <MenuItem value="Other">
                Other
            </MenuItem>

        </TextField>

        <TextField
            fullWidth
            multiline
            rows={4}
            margin="normal"
            label="Description"
            value={description}
            onChange={(e) =>
                setDescription(e.target.value)
            }
        />

    </DialogContent>

    <DialogActions>

        <Button
            onClick={() =>
                setReportOpen(false)
            }
        >
            Cancel
        </Button>

        <Button
            variant="contained"
            color="warning"
            onClick={submitReport}
        >
            Submit Report
        </Button>

    </DialogActions>

</Dialog>
</Box>
);
}

export default Favorites;