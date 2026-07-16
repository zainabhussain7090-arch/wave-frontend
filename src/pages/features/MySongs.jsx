import { useEffect, useMemo, useState } from "react";
import SongCard from "../../components/songs/SongCard";
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Button,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
    Chip,
    Stack,
    Avatar,
    InputAdornment,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import SearchIcon from "@mui/icons-material/Search";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { getAlbums } from "../../services/albumService";
import UploadSongDialog from "../../components/songs/UploadSongDialog";
import AlbumRoundedIcon from "@mui/icons-material/AlbumRounded";

import {
    getSongs,
    deleteSong,
    updateSong,
} from "../../services/songService";

function MySongs() {
        const [songs, setSongs] = useState([]);

    const [albums, setAlbums] = useState([]);

    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);

    const [selectedSong, setSelectedSong] = useState(null);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);
const [uploadOpen, setUploadOpen] = useState(false);
    const [formData, setFormData] = useState({

        title: "",

        description: "",

        release_date: "",

        album_id: "",

    });

    useEffect(() => {

        fetchSongs();

        fetchAlbums();

    }, []);
        const fetchSongs = async () => {

        try {

            setLoading(true);

            const response = await getSongs();

            setSongs(response.data || []);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    const fetchAlbums = async () => {

        try {

            const response = await getAlbums();

            setAlbums(response.data || []);

        } catch (error) {

            console.error(error);

        }

    };

    const handleEdit = (song) => {

        setSelectedSong(song);

        setFormData({

            title: song.title,

            description: song.description || "",

            release_date: song.release_date || "",

            album_id: song.album_id || "",

        });

        setOpen(true);

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this song?")) {

            return;

        }

        try {

            await deleteSong(id);

            fetchSongs();

        } catch (error) {

            console.error(error);

            alert("Unable to delete song.");

        }

    };

    const handleUpdate = async () => {

        try {

            const data = new FormData();

            data.append("title", formData.title);

            data.append("description", formData.description);

            data.append("release_date", formData.release_date);

            data.append("album_id", formData.album_id);

            await updateSong(selectedSong.id, data);

            setOpen(false);

            fetchSongs();

        } catch (error) {

            console.error(error);

            alert("Unable to update song.");

        }

    };

    const filteredSongs = useMemo(() => {

        return songs

            .filter((song) =>

                song.title

                    .toLowerCase()

                    .includes(search.toLowerCase())

            )

            .filter((song) =>

                statusFilter === "All"

                    ? true

                    : song.status === statusFilter

            );

    }, [songs, search, statusFilter]);

    const paginatedSongs = filteredSongs.slice(

        page * rowsPerPage,

        page * rowsPerPage + rowsPerPage

    );

    const statusColor = (status) => {

        switch (status) {

            case "Published":
                return "success";

            case "Draft":
                return "warning";

            case "Archived":
                return "default";

            default:
                return "default";

        }

    };
        return (

        <Paper
            elevation={3}
            sx={{
                p: 3,
                borderRadius: 3,
            }}
        >
<Box
    display="flex"
    justifyContent="space-between"
    alignItems="center"
    mb={3}
>

    <Box>

        <Typography
            variant="h4"
            fontWeight={700}
        >
            My Songs
        </Typography>

        <Typography
            color="text.secondary"
        >
            Manage your uploaded songs and track their performance.
        </Typography>

    </Box>

    <Stack
        direction="row"
        spacing={2}
        alignItems="center"
    >

        <Chip
            color="primary"
            label={`${filteredSongs.length} Songs`}
        />

        <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => setUploadOpen(true)}
        >
            Upload Song
        </Button>

    </Stack>

</Box>
            <Stack
                direction={{
                    xs: "column",
                    md: "row",
                }}
                spacing={2}
                mb={3}
            >

                <TextField
                    fullWidth
                    placeholder="Search songs..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                />

                <TextField
                    select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                    sx={{
                        minWidth: 180,
                    }}
                >

                    <MenuItem value="All">
                        All
                    </MenuItem>

                    <MenuItem value="Published">
                        Published
                    </MenuItem>

                    <MenuItem value="Draft">
                        Draft
                    </MenuItem>

                    <MenuItem value="Archived">
                        Archived
                    </MenuItem>

                </TextField>

            </Stack>

<Box>

    {loading ? (

        <Paper sx={{ p: 5, textAlign: "center" }}>
            <Typography>Loading songs...</Typography>
        </Paper>

    ) : paginatedSongs.length === 0 ? (

        <Paper sx={{ p: 5, textAlign: "center" }}>
            <Typography>No songs found.</Typography>
        </Paper>

    ) : (

        paginatedSongs.map((song) => (

            <SongCard
                key={song.id}
                song={song}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

        ))

    )}

</Box>
            <Box
                mt={3}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
            >

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Total Songs: {songs.length}
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                >

                    <Chip
                        color="success"
                        label={`Published ${
                            songs.filter(
                                (song) =>
                                    song.status ===
                                    "Published"
                            ).length
                        }`}
                    />

                    <Chip
                        color="warning"
                        label={`Draft ${
                            songs.filter(
                                (song) =>
                                    song.status ===
                                    "Draft"
                            ).length
                        }`}
                    />

                    <Chip
                        color="default"
                        label={`Archived ${
                            songs.filter(
                                (song) =>
                                    song.status ===
                                    "Archived"
                            ).length
                        }`}
                    />

                </Stack>

            </Box>            <Dialog
                open={open}
                onClose={() => setOpen(false)}
                fullWidth
                maxWidth="sm"
            >

                <DialogTitle>

                    Edit Song

                </DialogTitle>

                <DialogContent>

                    <TextField
                        fullWidth
                        label="Song Title"
                        margin="normal"
                        value={formData.title}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                title: e.target.value,
                            })
                        }
                    />

                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Description"
                        margin="normal"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value,
                            })
                        }
                    />

                    <TextField
                        fullWidth
                        type="date"
                        label="Release Date"
                        margin="normal"
                        InputLabelProps={{
                            shrink: true,
                        }}
                        value={formData.release_date}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                release_date: e.target.value,
                            })
                        }
                    />

                    <TextField
                        fullWidth
                        select
                        label="Album"
                        margin="normal"
                        value={formData.album_id}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                album_id: e.target.value,
                            })
                        }
                    >

                        <MenuItem value="">
                            None
                        </MenuItem>

                        {albums.map((album) => (

                            <MenuItem
                                key={album.id}
                                value={album.id}
                            >

                                {album.title}

                            </MenuItem>

                        ))}

                    </TextField>

                </DialogContent>

                <DialogActions
                    sx={{
                        px: 3,
                        pb: 3,
                    }}
                >

                    <Button
                        onClick={() =>
                            setOpen(false)
                        }
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleUpdate}
                    >
                        Save Changes
                    </Button>

                </DialogActions>

            </Dialog>
            <UploadSongDialog
    open={uploadOpen}
    onClose={() => setUploadOpen(false)}
    onSuccess={() => {
        fetchSongs();
    }}
/>
                                     </Paper>

    );

}

export default MySongs;