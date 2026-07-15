import { useEffect, useMemo, useState } from "react";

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
                                Album
                            </TableCell>

                            <TableCell align="center">
                                Plays
                            </TableCell>

                            <TableCell align="center">
                                Likes
                            </TableCell>

                            <TableCell>
                                Preview
                            </TableCell>

                            <TableCell>
                                Status
                            </TableCell>

                            <TableCell>
                                Release Date
                            </TableCell>

                            <TableCell>
                                Uploaded
                            </TableCell>

                            <TableCell align="center">
                                Actions
                            </TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>                        {loading ? (

                            <TableRow>

                                <TableCell
                                    colSpan={10}
                                    align="center"
                                >

                                    <Typography py={4}>
                                        Loading songs...
                                    </Typography>

                                </TableCell>

                            </TableRow>

                        ) : paginatedSongs.length === 0 ? (

                            <TableRow>

                                <TableCell
                                    colSpan={10}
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

                                    {/* Cover */}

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

                                    {/* Song */}

                                    <TableCell>

                                        <Typography
                                            fontWeight={700}
                                        >
                                            {song.title}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {song.artist?.stage_name || "-"}
                                        </Typography>

                                    </TableCell>

                                    {/* Album */}

                                    <TableCell>

                                        {song.album?.title || "Single"}

                                    </TableCell>

                                    {/* Plays */}

                                    <TableCell align="center">

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            justifyContent="center"
                                            alignItems="center"
                                        >

                                            <HeadphonesRoundedIcon
                                                color="primary"
                                                fontSize="small"
                                            />

                                            <Typography
                                                fontWeight={600}
                                            >
                                                {song.playCount || 0}
                                            </Typography>

                                        </Stack>

                                    </TableCell>

                                    {/* Likes */}

                                    <TableCell align="center">

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            justifyContent="center"
                                            alignItems="center"
                                        >

                                            <FavoriteRoundedIcon
                                                sx={{
                                                    color: "#ef4444",
                                                    fontSize: 18,
                                                }}
                                            />

                                            <Typography
                                                fontWeight={600}
                                            >
                                                {song.likeCount || 0}
                                            </Typography>

                                        </Stack>

                                    </TableCell>                                    {/* Preview */}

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

                                                Your browser does not support the audio element.

                                            </audio>

                                        ) : (

                                            "-"

                                        )}

                                    </TableCell>

                                    {/* Status */}

                                    <TableCell>

                                        <Chip
                                            label={song.status}
                                            color={statusColor(song.status)}
                                            size="small"
                                        />

                                    </TableCell>

                                    {/* Release Date */}

                                    <TableCell>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                        >

                                            <CalendarMonthRoundedIcon
                                                fontSize="small"
                                                color="action"
                                            />

                                            <Typography
                                                variant="body2"
                                            >

                                                {song.release_date
                                                    ? new Date(
                                                          song.release_date
                                                      ).toLocaleDateString()
                                                    : "-"}

                                            </Typography>

                                        </Stack>

                                    </TableCell>

                                    {/* Uploaded */}

                                    <TableCell>

                                        <Typography
                                            variant="body2"
                                        >

                                            {song.createdAt
                                                ? new Date(
                                                      song.createdAt
                                                  ).toLocaleDateString()
                                                : "-"}

                                        </Typography>

                                    </TableCell>

                                    {/* Actions */}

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
                                                startIcon={
                                                    <EditRoundedIcon />
                                                }
                                                onClick={() =>
                                                    handleEdit(song)
                                                }
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                size="small"
                                                color="error"
                                                variant="contained"
                                                startIcon={
                                                    <DeleteRoundedIcon />
                                                }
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

            </TableContainer>            <TablePagination
                component="div"
                count={filteredSongs.length}
                page={page}
                onPageChange={(event, newPage) =>
                    setPage(newPage)
                }
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(event) => {

                    setRowsPerPage(
                        parseInt(
                            event.target.value,
                            10
                        )
                    );

                    setPage(0);

                }}
                rowsPerPageOptions={[
                    5,
                    10,
                    15,
                    20,
                ]}
            />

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