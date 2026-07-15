import { useEffect, useMemo, useState } from "react";

import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Button,
    Chip,
    Stack,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    InputAdornment,
    CircularProgress,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNote";

import { getAlbums } from "../../services/albumService";

import {
    getSongs,
    deleteSong,
    updateSong,
} from "../../services/songService";

function MusicManagement() {

    const [songs, setSongs] = useState([]);
    const [albums, setAlbums] = useState([]);

    const [loading, setLoading] = useState(true);

    const [open, setOpen] = useState(false);

    const [selectedSong, setSelectedSong] = useState(null);

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("All");

    const [page, setPage] = useState(0);

    const [rowsPerPage, setRowsPerPage] = useState(5);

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

            title: song.title || "",

            description: song.description || "",

            release_date: song.release_date || "",

            album_id: song.album_id || "",

        });

        setOpen(true);

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this song?")) {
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

    const handleStatusChange = async (song, status) => {

        try {

            const data = new FormData();

            data.append("status", status);

            await updateSong(song.id, data);

            fetchSongs();

        } catch (error) {

            console.error(error);

            alert("Unable to update status.");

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

            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >

                <Typography
                    variant="h4"
                    fontWeight={700}
                >
                    Music Management
                </Typography>

                <Typography
                    color="text.secondary"
                >
                    {filteredSongs.length} Songs
                </Typography>

            </Stack>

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

            <TableContainer>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>
                                Cover
                            </TableCell>

                            <TableCell>
                                Song
                            </TableCell>

                            <TableCell>
                                Artist
                            </TableCell>

                            <TableCell>
                                Album
                            </TableCell>

                            <TableCell>
                                Preview
                            </TableCell>

                            <TableCell>
                                Status
                            </TableCell>

                            <TableCell>
                                Release
                            </TableCell>

                            <TableCell align="center">
                                Actions
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>                        {loading ? (

                            <TableRow>

                                <TableCell
                                    colSpan={8}
                                    align="center"
                                >

                                    <Box py={5}>

                                        <CircularProgress />

                                    </Box>

                                </TableCell>

                            </TableRow>

                        ) : paginatedSongs.length === 0 ? (

                            <TableRow>

                                <TableCell
                                    colSpan={8}
                                    align="center"
                                >

                                    <Typography py={4}>
                                        No songs found.
                                    </Typography>

                                </TableCell>

                            </TableRow>

                        ) : (

                            paginatedSongs.map((song) => (

                                <TableRow
                                    hover
                                    key={song.id}
                                >

                                    <TableCell>

                                        {song.cover_image ? (

                                            <Avatar
                                                src={`http://localhost:5000/${song.cover_image}`}
                                                variant="rounded"
                                                sx={{
                                                    width: 60,
                                                    height: 60,
                                                }}
                                            />

                                        ) : (

                                            <Avatar
                                                variant="rounded"
                                                sx={{
                                                    width: 60,
                                                    height: 60,
                                                }}
                                            >

                                                <MusicNoteRoundedIcon />

                                            </Avatar>

                                        )}

                                    </TableCell>

                                    <TableCell>

                                        <Typography
                                            fontWeight={600}
                                        >
                                            {song.title}
                                        </Typography>

                                    </TableCell>

                                    <TableCell>

                                        {song.artist?.stage_name || "-"}

                                    </TableCell>

                                    <TableCell>

                                        {song.album?.title || "-"}

                                    </TableCell>

                                    <TableCell>

                                        {song.audio_path ? (

                                            <audio
                                                controls
                                                preload="none"
                                                style={{
                                                    width: 180,
                                                }}
                                            >

                                                <source
                                                    src={`http://localhost:5000/${song.audio_path}`}
                                                    type="audio/mpeg"
                                                />

                                            </audio>

                                        ) : (

                                            "-"

                                        )}

                                    </TableCell>
<TableCell>

    <TextField
        select
        size="small"
        value={song.status}
        onChange={(e) =>
            handleStatusChange(
                song,
                e.target.value
            )
        }
        sx={{
            minWidth: 140,
        }}
    >

        <MenuItem value="Draft">
            Draft
        </MenuItem>

        <MenuItem value="Published">
            Published
        </MenuItem>

        <MenuItem value="Archived">
            Archived
        </MenuItem>

    </TextField>

</TableCell>

<TableCell>
                                        {song.release_date || "-"}

                                    </TableCell>

                                    <TableCell
                                        align="center"
                                    >

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            justifyContent="center"
                                        >

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<EditRoundedIcon />}
                                                onClick={() =>
                                                    handleEdit(song)
                                                }
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                size="small"
                                                variant="contained"
                                                color="error"
                                                startIcon={<DeleteRoundedIcon />}
                                                onClick={() =>
                                                    handleDelete(song.id)
                                                }
                                            >
                                                Delete
                                            </Button>

                                        </Stack>

                                    </TableCell>

                                </TableRow>

                            ))

                        )}

                    </TableBody>

                </Table>

            </TableContainer>

            <TablePagination
                component="div"
                count={filteredSongs.length}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={(event, newPage) =>
                    setPage(newPage)
                }
                onRowsPerPageChange={(event) => {

                    setRowsPerPage(
                        parseInt(event.target.value, 10)
                    );

                    setPage(0);

                }}
                rowsPerPageOptions={[5, 10, 15, 20]}
            />
            <Dialog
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

                <DialogActions>

                    <Button
                        onClick={() => setOpen(false)}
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

            </Dialog>            <Box
                mt={3}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
                gap={2}
            >
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mt={4}
                pt={3}
                borderTop="1px solid"
                borderColor="divider"
                flexWrap="wrap"
                gap={2}
            >

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Manage songs, update details, moderate content and maintain
                    your music catalogue.
                </Typography>

                <Stack
                    direction="row"
                    spacing={2}
                >

                    <Button
                        variant="outlined"
                        onClick={fetchSongs}
                    >
                        Refresh
                    </Button>

                    <Button
                        variant="contained"
                        disabled
                    >
                        Export
                    </Button>

                </Stack>

            </Stack>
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
                    useFlexGap
                >

                    <Chip
                        color="success"
                        label={`Published ${
                            songs.filter(
                                (song) =>
                                    song.status === "Published"
                            ).length
                        }`}
                    />

                    <Chip
                        color="warning"
                        label={`Draft ${
                            songs.filter(
                                (song) =>
                                    song.status === "Draft"
                            ).length
                        }`}
                    />

                    <Chip
                        color="default"
                        label={`Archived ${
                            songs.filter(
                                (song) =>
                                    song.status === "Archived"
                            ).length
                        }`}
                    />

                    <Chip
                        color="primary"
                        label={`Albums ${albums.length}`}
                    />

                </Stack>

            </Box>
                                                <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mt={4}
                pt={3}
                borderTop="1px solid"
                borderColor="divider"
                flexWrap="wrap"
                gap={2}
            >

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Manage songs, update details, moderate content and maintain
                    your music catalogue.
                </Typography>

                <Stack
                    direction="row"
                    spacing={2}
                >

                    <Button
                        variant="outlined"
                        onClick={fetchSongs}
                    >
                        Refresh
                    </Button>

                    <Button
                        variant="contained"
                        disabled
                    >
                        Export
                    </Button>

                </Stack>

            </Stack>
                    </Paper>

    );

}

export default MusicManagement;