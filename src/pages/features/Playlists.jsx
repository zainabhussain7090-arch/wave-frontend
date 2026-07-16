import { useEffect, useMemo, useState } from "react";
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Stack,
    TextField,
    InputAdornment,
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from "@mui/material";
import {
    getPlaylists,
    createPlaylist,
    deletePlaylist,
} from "../../services/playlistService";
import SearchIcon from "@mui/icons-material/Search";
import PlaylistPlayRoundedIcon from "@mui/icons-material/PlaylistPlayRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { useNavigate } from "react-router-dom";

function Playlists() {
const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const [openCreate, setOpenCreate] = useState(false);

    const [playlistName, setPlaylistName] = useState("");

const [playlists, setPlaylists] = useState([]);
const [loading, setLoading] = useState(true);
    const filteredPlaylists = useMemo(() => {

        return playlists.filter((playlist) =>

            playlist.name
                .toLowerCase()
                .includes(search.toLowerCase())

        );

    }, [playlists, search]);
useEffect(() => {
    fetchPlaylists();
}, []);

const fetchPlaylists = async () => {
    try {
        const response = await getPlaylists();
        setPlaylists(response.data);
    } catch (error) {
        console.error(error);
    } finally {
        setLoading(false);
    }
};
const handleCreatePlaylist = async () => {
    if (!playlistName.trim()) return;

    try {
        const response =
            await createPlaylist(playlistName);

        setPlaylists((prev) => [
            response.data,
            ...prev,
        ]);

        setPlaylistName("");
        setOpenCreate(false);
    } catch (error) {
        console.error(error);
    }
};
const handleDeletePlaylist = async (
    playlistId
) => {
    try {
        await deletePlaylist(playlistId);

        setPlaylists((prev) =>
            prev.filter(
                (playlist) =>
                    playlist.id !== playlistId
            )
        );
    } catch (error) {
        console.error(error);
    }
};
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
                        Playlists
                    </Typography>

                    <Typography
                        color="text.secondary"
                    >
                        Create and manage your playlists.
                    </Typography>

                </Box>

                <Chip
                    icon={<PlaylistPlayRoundedIcon />}
                    color="primary"
                    label={`${playlists.length} Playlists`}
                />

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
                    sx={{
    borderRadius: 3,
}}
                    placeholder="Search playlists..."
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

                <Button
                    variant="contained"
                    startIcon={<AddRoundedIcon />}
                    onClick={() =>
                        setOpenCreate(true)
                    }
                    sx={{
                        minWidth: 180,
                    }}
                >
                    New Playlist
                </Button>

            </Stack>

            <Grid container spacing={3}>                {filteredPlaylists.length === 0 ? (

                    <Grid item xs={12}>

                        <Box
                            py={8}
                            textAlign="center"
                        >

                            <Typography
                                variant="h6"
                            >
                                No playlists found.
                            </Typography>

                            <Typography
                                color="text.secondary"
                            >
                                Create your first playlist to get started.
                            </Typography>

                        </Box>

                    </Grid>

                ) : (

                    filteredPlaylists.map((playlist) => (

                        <Grid
                            item
                            xs={12}
                            sm={6}
                            md={4}
                            lg={3}
                            key={playlist.id}
                        >

<Card
    onClick={() =>
        navigate(`/playlists/${playlist.id}`)
    }
sx={{
    cursor: "pointer",
    borderRadius: 5,
    height: "100%",
    display: "flex",
    flexDirection: "column",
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
                                <CardContent
                                    sx={{
                                        flexGrow: 1,
                                    }}
                                >
<Box
    display="flex"
    justifyContent="center"
    mb={2}
>
    <PlaylistPlayRoundedIcon
        color="primary"
        sx={{
            fontSize: 60,
        }}
    />
</Box>
                                    <Typography
                                        variant="h6"
                                        fontWeight={700}
                                        gutterBottom
                                    >
                                        {playlist.name}
                                    </Typography>

<Chip
    color="primary"
    variant="outlined"
    size="small"
    label={`${playlist.songs || 0} Songs`}
/>
                                </CardContent>

                                <CardActions
                                    sx={{
                                        px: 2,
                                        pb: 2,
                                        pt: 0,
                                        gap: 1.5,
                                        flexWrap: "wrap",
                                    }}
                                >

                                    <Button
                                        fullWidth
                                        variant="outlined"
                                        startIcon={
                                            <EditRoundedIcon />
                                        }
                                    >
                                        Edit
                                    </Button>

<Button
    fullWidth
    variant="outlined"
    color="error"
    startIcon={<DeleteRoundedIcon />}
    onClick={() =>
        handleDeletePlaylist(
            playlist.id
        )
    }
>
    Delete
</Button>
                                </CardActions>

                            </Card>

                        </Grid>

                    ))

                )}

            </Grid>

            <Dialog
                open={openCreate}
                onClose={() =>
                    setOpenCreate(false)
                }
                fullWidth
                maxWidth="sm"
                PaperProps={{
    sx: {
        borderRadius: 4,
    },
}}
            >

                <DialogTitle>

                    Create Playlist

                </DialogTitle>

                <DialogContent>

                    <TextField
                        autoFocus
                        fullWidth
                        sx={{
    borderRadius: 3,
}}
                        margin="normal"
                        label="Playlist Name"
                        value={playlistName}
                        onChange={(e) =>
                            setPlaylistName(
                                e.target.value
                            )
                        }
                    />

                </DialogContent>                <DialogActions>

                    <Button
                        onClick={() =>
                            setOpenCreate(false)
                        }
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
onClick={handleCreatePlaylist}
                        disabled={!playlistName.trim()}
                    >
                        Create
                    </Button>

                </DialogActions>

            </Dialog>

        </Box>

    );

}

export default Playlists;