import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Container,
    Typography,
    Card,
    CardContent,
    CardMedia,
    TextField,
    Grid,
    Box,
    Divider,
    Chip,
    Button,
    Stack,
    InputAdornment,
    CircularProgress,
    IconButton,
    Tooltip,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    List,
    ListItemButton,
    ListItemText,
    Snackbar,
    Alert,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import FlagRoundedIcon from "@mui/icons-material/FlagRounded";
import PlayCircleFilledRoundedIcon from "@mui/icons-material/PlayCircleFilledRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";

import { getPublishedSongs } from "../../services/songService";
import { recordPlay } from "../../services/playService";

import {
    getFavorites,
    addFavorite,
    removeFavorite,
} from "../../services/favoriteService";

import {
    getPlaylists,
    addSongToPlaylist,
    createPlaylist,
} from "../../services/playlistService";
function DiscoverMusic() {
    const navigate = useNavigate();
const [songs, setSongs] = useState([]);

const [loading, setLoading] = useState(true);

const [search, setSearch] = useState("");

const [favorites, setFavorites] = useState([]);

const [playlistSongs, setPlaylistSongs] = useState([]);
const [playlistDialogOpen, setPlaylistDialogOpen] = useState(false);

const [selectedSong, setSelectedSong] = useState(null);

const [playlists, setPlaylists] = useState([]);

const [newPlaylistName, setNewPlaylistName] = useState("");

const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
});
useEffect(() => {
    loadData();
}, []);
const loadData = async () => {
    setLoading(true);

    try {
        await Promise.all([
            fetchSongs(),
            fetchFavoriteSongs(),
        ]);
    } finally {
        setLoading(false);
    }
};
const loadPlaylists = async () => {
    try {
        const response = await getPlaylists();
        setPlaylists(response.data);
    } catch (error) {
        console.error(error);
    }
};
const handleAddSongToPlaylist = async (playlistId) => {
    try {
        await addSongToPlaylist(
            playlistId,
            selectedSong.id
        );

        setSnackbar({
            open: true,
            severity: "success",
            message: `"${selectedSong.title}" added to playlist.`,
        });

        setPlaylistDialogOpen(false);
    } catch (error) {
        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                error.message,
        });
    }
};
const handlePlay = async (songId) => {

    try {

        await recordPlay(songId);

        setSongs((previousSongs) =>
            previousSongs.map((song) =>
                song.id === songId
                    ? {
                          ...song,
                          playCount:
                              (song.playCount || 0) + 1,
                      }
                    : song
            )
        );

    } catch (error) {

        console.error(error);

    }

};
const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    try {
        const response = await createPlaylist(
            newPlaylistName
        );

        setPlaylists((prev) => [
            response.data,
            ...prev,
        ]);

        setNewPlaylistName("");

        setSnackbar({
            open: true,
            severity: "success",
            message: "Playlist created successfully.",
        });

    } catch (error) {
        setSnackbar({
            open: true,
            severity: "error",
            message:
                error.response?.data?.message ||
                error.message,
        });
    }
};
    const fetchSongs = async () => {
        try {
            const response = await getPublishedSongs();
            setSongs(response.data);
        } catch (error) {
            console.error("Error fetching songs:", error);
        } finally {
            setLoading(false);
        }
    };
const fetchFavoriteSongs = async () => {
    try {
        const response = await getFavorites();

        const ids = response.data.map(
            (favorite) => favorite.song_id
        );

        setFavorites(ids);
    } catch (error) {
        console.error(
            "Error loading favorites:",
            error
        );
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
const toggleFavorite = async (songId) => {

    try {

        if (favorites.includes(songId)) {

            await removeFavorite(songId);

            setFavorites((previous) =>
                previous.filter(
                    (id) => id !== songId
                )
            );

            setSongs((previousSongs) =>
                previousSongs.map((song) =>
                    song.id === songId
                        ? {
                              ...song,
                              likeCount: Math.max(
                                  0,
                                  (song.likeCount || 1) - 1
                              ),
                          }
                        : song
                )
            );

        } else {

            await addFavorite(songId);

            setFavorites((previous) => [
                ...previous,
                songId,
            ]);

            setSongs((previousSongs) =>
                previousSongs.map((song) =>
                    song.id === songId
                        ? {
                              ...song,
                              likeCount:
                                  (song.likeCount || 0) + 1,
                          }
                        : song
                )
            );

        }

    } catch (error) {

        console.error(error);

    }

};
    const addToPlaylist = async (song) => {

    setSelectedSong(song);

    await loadPlaylists();

    setPlaylistDialogOpen(true);

};
const reportSong = (song) => {

    alert(`Report submitted for "${song.title}"`);

};
const filteredSongs = useMemo(() => {

    return songs.filter((song) => {

        const keyword = search.toLowerCase();

        return (

            song.title.toLowerCase().includes(keyword) ||

            song.album?.title
                ?.toLowerCase()
                .includes(keyword) ||

            song.artist?.stage_name
                ?.toLowerCase()
                .includes(keyword)

        );

    });

}, [songs, search]);
    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 5 }}>
                <Typography variant="h5">
                    Loading songs...
                </Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 5 }}>

            <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
            >
                Discover Music
            </Typography>

            <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 4 }}
            >
                Browse and listen to songs available on Wave.
            </Typography>

            <TextField
                fullWidth
                placeholder="Search songs, albums or artists..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
sx={{
    mb: 4,
    borderRadius: 3,
}}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon />
                        </InputAdornment>
                    ),
                }}
            />
            {filteredSongs.length === 0 ? (
                <Typography>No songs found.</Typography>
            ) : (
                <Grid container spacing={3}>

                    {filteredSongs.map((song) => (

                        <Grid
                            item
                            xs={12}
                            md={6}
                            lg={4}
                            key={song.id}
                        >

                            <Card
                                sx={{
borderRadius: 5,
boxShadow: 0,
border: "1px solid",
borderColor: "divider",
transition: ".25s",

"&:hover": {
    transform: "translateY(-6px)",
    borderColor: "primary.main",
    boxShadow: 8,
},
                                    height: "100%",
                                }}
                            >
<CardContent
    sx={{
        p: 0,
        "&:last-child": {
            pb: 0,
        },
    }}
>

    {/* Cover */}

{song.cover_image || song.album?.cover_image ? (

    <CardMedia
        component="img"
        image={
            song.cover_image
                ? `http://localhost:5000/${song.cover_image}`
                : `http://localhost:5000/${song.album.cover_image}`
        }
        alt={song.title}
        sx={{
            height: 260,
            objectFit: "cover",
        }}
    />
    ) : (

        <Box
            sx={{
                height: 260,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "#1f2937",
            }}
        >

            <Avatar
                sx={{
                    width: 90,
                    height: 90,
                    bgcolor: "primary.main",
                }}
            >
                <MusicNoteRoundedIcon
                    sx={{ fontSize: 50 }}
                />
            </Avatar>

        </Box>

    )}

    <Box p={2.5}>
<Typography
    variant="h6"
    fontWeight={700}
    noWrap
    sx={{
        mb: 0.5,
    }}
>
            {song.title}
        </Typography>
<Typography
    variant="body2"
    color="primary"
            fontWeight={600}
            sx={{
                cursor: "pointer",
                "&:hover": {
                    textDecoration: "underline",
                },
            }}
        >
            {song.artist?.stage_name}
        </Typography>

        <Stack
            direction="row"
            spacing={1}
            mt={1}
            mb={2}
            flexWrap="wrap"
        >

            <Chip
                icon={<AlbumRoundedIcon />}
                label={
                    song.album?.title ||
                    "Single"
                }
                size="small"
            />

            <Chip
                color="success"
                label={song.status}
                size="small"
            />

        </Stack>

        <Typography
            color="text.secondary"
            sx={{
                minHeight: 60,
                mb: 2,
            }}
        >
            {song.description ||
                "No description available."}
        </Typography>

        {/* Spotify Stats */}

<Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    mb={2}
>
            <Stack
                direction="row"
                spacing={1}
                alignItems="center"
            >

                <HeadphonesRoundedIcon
                    color="primary"
                    fontSize="small"
                />

                <Typography
                    variant="body2"
                >
                    {song.playCount}
                </Typography>

            </Stack>

            <Stack
                direction="row"
                spacing={1}
                alignItems="center"
            >

                <FavoriteRoundedIcon
                    sx={{
                        color: "#ef4444",
                        fontSize: 18,
                    }}
                />

                <Typography
                    variant="body2"
                >
                    {song.likeCount}
                </Typography>

            </Stack>

            <Typography
                variant="body2"
                color="text.secondary"
            >
                {formatDuration(song.duration)}
            </Typography>

        </Stack>

<Divider sx={{ my: 2 }} />
        <audio
            controls
            preload="none"
            onPlay={() =>
                handlePlay(song.id)
            }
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

<Stack
    direction="row"
    justifyContent="space-evenly"
    alignItems="center"
    mt={2}
>
<IconButton
    color={
        favorites.includes(song.id)
            ? "error"
            : "default"
    }
    onClick={() =>
        toggleFavorite(song.id)
    }
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
>
                    {favorites.includes(song.id) ? (
                        <FavoriteRoundedIcon />
                    ) : (
                        <FavoriteBorderRoundedIcon />
                    )}

                </IconButton>

            

            <Tooltip title="Add to Playlist">

<IconButton
    color="primary"
    onClick={() =>
        addToPlaylist(song)
    }
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
>
                    <PlaylistAddRoundedIcon />

                </IconButton>

            </Tooltip>

            <Tooltip title="Report Song">

<IconButton
    color="warning"
    onClick={() =>
        reportSong(song)
    }
    sx={{
        bgcolor: "background.default",

        "&:hover": {
            bgcolor: "action.hover",
        },
    }}
>
                    <FlagRoundedIcon />

                </IconButton>

            </Tooltip>

        </Stack>

    </Box>

</CardContent>
                            </Card>

                        </Grid>

                    ))}

                </Grid>
            )}
<Dialog
    open={playlistDialogOpen}
    onClose={() => setPlaylistDialogOpen(false)}
    fullWidth
    maxWidth="sm"
>
    <DialogTitle>
        Add to Playlist
    </DialogTitle>

    <DialogContent>

        <TextField
            fullWidth
            label="New Playlist"
            value={newPlaylistName}
            onChange={(e) =>
                setNewPlaylistName(
                    e.target.value
                )
            }
            sx={{ mb: 2, mt: 1 }}
        />

        <Button
            fullWidth
            variant="contained"
            onClick={handleCreatePlaylist}
            disabled={!newPlaylistName.trim()}
            sx={{ mb: 3 }}
        >
            Create Playlist
        </Button>

        <List>

            {playlists.map((playlist) => (

                <ListItemButton
                    key={playlist.id}
                    onClick={() =>
                        handleAddSongToPlaylist(
                            playlist.id
                        )
                    }
                >

                    <ListItemText
                        primary={playlist.name}
                    />

                </ListItemButton>

            ))}

        </List>

    </DialogContent>

    <DialogActions>

        <Button
            onClick={() =>
                setPlaylistDialogOpen(false)
            }
        >
            Cancel
        </Button>

    </DialogActions>

</Dialog>

<Snackbar
    open={snackbar.open}
    autoHideDuration={3000}
    onClose={() =>
        setSnackbar((prev) => ({
            ...prev,
            open: false,
        }))
    }
>

    <Alert
        severity={snackbar.severity}
        variant="filled"
    >
        {snackbar.message}
    </Alert>

</Snackbar>
        </Container>
    );
}

export default DiscoverMusic;